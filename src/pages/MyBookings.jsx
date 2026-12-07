import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Download, X } from "lucide-react";
import { bookingApi, walletApi, download, newKey, errMsg } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import Timeline from "../components/Timeline";
import DemoNotice from "../components/DemoNotice";
import { statusColor, statusLabel, pkr } from "../utils/i18n";
function Modal({ title, onClose, children }) {
  return (<div className="fixed inset-0 z-50 flex items-center justify-center bg-royal-dark/50 p-4"><div className="card w-full max-w-sm space-y-4">
    <div className="flex justify-between"><h2 className="text-xl font-extrabold text-royal">{title}</h2><button onClick={onClose} aria-label="Close"><X /></button></div>{children}</div></div>);
}
export default function MyBookings() {
  const { socket } = useAuth(); const { t } = useLang();
  const [list, setList] = useState([]); const [open, setOpen] = useState(null); const [modal, setModal] = useState(null); const [msg, setMsg] = useState("");
  const load = () => bookingApi.mine().then((r) => setList(r.data.bookings));
  useEffect(() => { load(); }, []);
  useEffect(() => { if (!socket) return; socket.on("booking:updated", load); socket.on("connect", load); return () => { socket.off("booking:updated", load); socket.off("connect", load); }; }, [socket]);
  const cancel = async (b) => { if (!confirm("Cancel this booking? Refund rules apply.")) return; try { await bookingApi.setStatus(b._id, "cancelled"); load(); } catch (e) { setMsg(errMsg(e)); } };
  const close = () => { setModal(null); load(); };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold text-royal">{t("bookings")}</h1>
      {msg && <p className="card text-rose-600">{msg}</p>}
      {list.length === 0 && <p className="card text-center text-slate-500">No bookings yet. Pick a service to get started.</p>}
      {list.map((b) => (
        <div key={b._id} className="card card-bar">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex-1"><p className="text-xs text-slate-500">{b.trackingNumber}</p><h3 className="font-bold text-royal">{b.service?.name}</h3>
              <p className="text-sm text-slate-500">{b.scheduledDate} · {b.timeSlot} · {b.address?.area}{b.providerUser ? ` · ${b.providerUser.name}` : " · waiting for a provider"}</p></div>
            <span className={`badge ${statusColor[b.status]}`}>{statusLabel(b.status)}</span>
            <Link to={`/bookings/${b._id}`} className="btn-ghost !py-1.5">Details</Link>
            <button onClick={() => setOpen(open === b._id ? null : b._id)} className="btn-ghost !py-1.5">{open === b._id ? "Hide" : "Timeline"}</button>
          </div>
          {open === b._id && <div className="mt-5"><Timeline history={b.statusHistory} current={b.status} /></div>}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <strong className="me-auto text-royal">{pkr(b.price)} <span className="text-xs font-normal text-slate-500">({b.paymentStatus})</span></strong>
            {b.paymentStatus === "unpaid" && b.status !== "cancelled" && <button onClick={() => setModal({ type: "pay", b })} className="btn-coral !py-2">{t("pay")}</button>}
            {b.paymentStatus !== "unpaid" && <button onClick={() => setModal({ type: "receipt", b })} className="btn-ghost !py-2">Receipt</button>}
            {b.status === "completed" && <button onClick={() => setModal({ type: "review", b })} className="btn-ghost !py-2">Review</button>}
            {["requested", "accepted"].includes(b.status) && <button onClick={() => cancel(b)} className="btn-ghost !py-2">{t("cancel")}</button>}
          </div>
        </div>
      ))}
      {modal?.type === "pay" && <PayModal b={modal.b} onClose={close} />}
      {modal?.type === "receipt" && <ReceiptModal b={modal.b} onClose={() => setModal(null)} />}
      {modal?.type === "review" && <ReviewModal b={modal.b} onClose={() => setModal(null)} />}
    </div>
  );
}
function PayModal({ b, onClose }) {
  const [key] = useState(newKey); // same key on retry = never charged twice
  const [res, setRes] = useState(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const pay = async () => { setBusy(true); setErr(""); try { const r = await walletApi.pay(b._id, key); setRes(r.data.payment); } catch (e) { setErr(errMsg(e)); } setBusy(false); };
  return (<Modal title="Confirm payment" onClose={onClose}><DemoNotice />
    {res ? <div className="space-y-1 text-sm"><p className="font-bold text-emerald-700">Payment successful</p><p>Transaction ID: <code>{res.transactionId}</code></p><p>Paid: {pkr(res.amount)}</p></div>
      : <><p>Pay <strong>{pkr(b.price)}</strong> for {b.service?.name} from your Sahulat Wallet.</p>{err && <p className="text-sm text-rose-600">{err}</p>}
        <button disabled={busy} onClick={pay} className="btn-primary w-full">{busy ? "Processing…" : "Pay now"}</button></>}</Modal>);
}
function ReceiptModal({ b, onClose }) {
  const [r, setR] = useState(null); const [err, setErr] = useState("");
  useEffect(() => { walletApi.receipt(b._id).then((x) => setR(x.data)).catch((e) => setErr(errMsg(e))); }, []);
  return (<Modal title="Receipt" onClose={onClose}>{err && <p className="text-rose-600">{err}</p>}{!r && !err && <p>Loading…</p>}
    {r && <div className="space-y-1 text-sm"><p>Tracking: <b>{r.booking.trackingNumber}</b></p><p>Transaction: <code>{r.payment.transactionId}</code></p><p>Service: {r.booking.service?.name}</p><p>Amount: {pkr(r.payment.amount)} ({r.payment.status})</p>
      <img src={r.qr} alt="QR code to public tracking page" className="mx-auto h-36 w-36" /><p className="text-xs font-semibold text-coral-dark">{r.notice}</p>
      <button onClick={() => download(`/payments/receipt/${b._id}/pdf`, `${r.booking.trackingNumber}-receipt.pdf`)} className="btn-primary w-full"><Download size={16} />Download PDF</button></div>}</Modal>);
}
function ReviewModal({ b, onClose }) {
  const [rating, setRating] = useState(5); const [comment, setComment] = useState(""); const [err, setErr] = useState(""); const [done, setDone] = useState(false);
  const send = async () => { try { await bookingApi.review({ bookingId: b._id, rating, comment }); setDone(true); } catch (e) { setErr(errMsg(e)); } };
  return (<Modal title="Rate this service" onClose={onClose}>{done ? <p className="font-bold text-emerald-700">Thanks for your review!</p> : <>
    <div className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <button key={n} onClick={() => setRating(n)} className={`text-3xl ${n <= rating ? "text-coral" : "text-lavender-deep"}`} aria-label={`${n} stars`}>★</button>)}</div>
    <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows="3" className="input" placeholder="How was the service?" />{err && <p className="text-sm text-rose-600">{err}</p>}
    <button onClick={send} className="btn-primary w-full">Submit review</button></>}</Modal>);
}
