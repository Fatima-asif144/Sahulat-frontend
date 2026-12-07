import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Wrench, Wallet as WalletIcon, ArrowLeft } from "lucide-react";
import { bookingApi, walletApi, newKey, errMsg } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Timeline from "../components/Timeline";
import DemoNotice from "../components/DemoNotice";
import { statusColor, statusLabel, pkr } from "../utils/i18n";
export default function BookingDetail() {
  const { id } = useParams(); const { socket } = useAuth();
  const [b, setB] = useState(null); const [missing, setMissing] = useState(false); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false); const [key] = useState(newKey);
  const load = () => bookingApi.mine().then((r) => { const f = r.data.bookings.find((x) => x._id === id); f ? setB(f) : setMissing(true); }).catch((e) => setMsg(errMsg(e)));
  useEffect(() => { load(); }, [id]);
  useEffect(() => { if (!socket) return; socket.on("booking:updated", load); return () => socket.off("booking:updated", load); }, [socket, id]);
  const pay = async () => { setBusy(true); setMsg(""); try { await walletApi.pay(b._id, key); setMsg("Payment successful"); load(); } catch (e) { setMsg(errMsg(e)); } setBusy(false); };
  const cancel = async () => { if (!confirm("Cancel this booking? Refund rules apply.")) return; try { await bookingApi.setStatus(b._id, "cancelled"); load(); } catch (e) { setMsg(errMsg(e)); } };
  if (missing) return <p className="card text-center text-slate-500">Booking not found. <Link to="/bookings" className="font-semibold text-royal underline">Back to bookings</Link></p>;
  if (!b) return <p className="text-center text-slate-500">Loading…</p>;
  const unpaid = b.paymentStatus === "unpaid" && b.status !== "cancelled";
  return (
    <div className="space-y-5">
      <Link to="/bookings" className="inline-flex items-center gap-1 text-sm font-semibold text-royal"><ArrowLeft size={16} />My bookings</Link>
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="card !p-0 overflow-hidden">
          <div className="hero flex items-center gap-4 !rounded-none p-5 text-white"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20"><Wrench size={22} /></span>
            <div className="flex-1"><p className="text-sm text-white/80">{b.service?.name} · {b.address?.area}</p><h1 className="text-2xl">{b.trackingNumber}</h1></div><span className={`badge ${statusColor[b.status]}`}>{statusLabel(b.status)}</span></div>
          <div className="space-y-6 p-5"><Timeline history={b.statusHistory} current={b.status} />
            <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-lavender/60 p-4 text-sm">
              <div><dt className="text-slate-500">Amount</dt><dd className="text-lg font-bold">{pkr(b.price)}</dd></div><div><dt className="text-slate-500">Payment</dt><dd className="font-bold capitalize text-royal">{b.paymentStatus}</dd></div>
              <div><dt className="text-slate-500">When</dt><dd className="font-semibold">{b.scheduledDate} · {b.timeSlot}</dd></div><div><dt className="text-slate-500">Area</dt><dd className="font-semibold">{b.address?.area}</dd></div>
              <div className="col-span-2"><dt className="text-slate-500">Provider</dt><dd className="font-semibold">{b.providerUser?.name || "Waiting for a provider"}</dd></div></dl>
            {["requested", "accepted"].includes(b.status) && <button onClick={cancel} className="btn-ghost">Cancel booking</button>}</div>
        </div>
        <div className="space-y-4 self-start">
          {unpaid && <div className="card"><h2 className="text-lg">Pay for this booking</h2><p className="mb-3 text-sm text-slate-500">{pkr(b.price)} will be deducted from your Sahulat wallet.</p><DemoNotice />
            <button disabled={busy} onClick={pay} className="btn-coral mt-3 w-full"><WalletIcon size={16} />{busy ? "Processing…" : `Pay ${pkr(b.price)}`}</button>
            <Link to="/wallet" className="mt-3 block text-center text-sm font-semibold text-royal underline">Add money to wallet</Link></div>}
          {msg && <p className="card text-sm font-semibold text-royal">{msg}</p>}
        </div>
      </div>
    </div>
  );
}
