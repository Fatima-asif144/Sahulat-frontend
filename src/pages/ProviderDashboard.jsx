import { useEffect, useState } from "react";
import { bookingApi, providerApi, errMsg } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { NEXT_STATUS, statusColor, statusLabel, pkr } from "../utils/i18n";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export default function ProviderDashboard() {
  const { provider, socket, refresh } = useAuth();
  const [stats, setStats] = useState(null); const [jobs, setJobs] = useState([]); const [open, setOpen] = useState([]); const [err, setErr] = useState("");
  const approved = provider?.status === "approved";
  const load = () => {
    providerApi.dashboard().then((r) => setStats(r.data.stats));
    bookingApi.mine().then((r) => setJobs(r.data.bookings));
    if (approved) bookingApi.open().then((r) => setOpen(r.data.bookings));
  };
  useEffect(() => { load(); }, [approved]);
  useEffect(() => { if (!socket) return; socket.on("job:new", load); socket.on("booking:updated", load); socket.on("notification:new", refresh); socket.on("connect", load);
    return () => { socket.off("job:new", load); socket.off("booking:updated", load); socket.off("notification:new", refresh); socket.off("connect", load); }; }, [socket, approved]);
  const move = async (id, status) => { try { await bookingApi.setStatus(id, status); setErr(""); load(); } catch (e) { setErr(errMsg(e)); } };
  const Row = ({ j, isOpen }) => (
    <div className="card flex flex-wrap items-center gap-3">
      <div className="flex-1"><p className="text-xs text-slate-500">{j.trackingNumber}</p><h3 className="font-bold text-royal">{j.service?.name}</h3><p className="text-sm text-slate-500">{j.scheduledDate} · {j.timeSlot} · {j.address?.line}, {j.address?.area}</p></div>
      <span className={`badge ${statusColor[j.status]}`}>{statusLabel(j.status)}</span>
      {j.status === "requested" && <button onClick={() => move(j._id, "accepted")} className="btn-primary !py-2">Accept</button>}
      {j.status === "requested" && !isOpen && <button onClick={() => move(j._id, "cancelled")} className="btn-ghost !py-2">Reject</button>}
      {NEXT_STATUS[j.status] && <button onClick={() => move(j._id, NEXT_STATUS[j.status])} className="btn-primary !py-2">Mark {statusLabel(NEXT_STATUS[j.status])}</button>}
    </div>);
  return (
    <div className="space-y-5">
      {provider?.status === "rejected" && <p className="card border-rose-300 text-rose-700">Application rejected: {provider.rejectionReason}. Upload new documents below to apply again.</p>}
      {!approved && <><p className="card border-coral text-coral-dark">Your account is awaiting verification. You can accept bookings once an admin approves your documents.</p><Documents onDone={refresh} /></>}
      {stats && <div className="grid gap-4 sm:grid-cols-4">
        {[["Active jobs", stats.active], ["Completed", stats.completedJobs], ["Rating", `${stats.ratingAvg || "–"} (${stats.ratingCount})`], ["Simulated earnings", pkr(stats.earnings)]].map(([l, v]) => <div key={l} className="card"><p className="text-sm text-slate-500">{l}</p><p className="text-2xl font-extrabold text-royal">{v}</p></div>)}</div>}
      {err && <p className="card text-rose-600">{err}</p>}
      {approved && <section className="space-y-3"><h2 className="text-lg font-extrabold text-royal">New job requests</h2>{open.length === 0 && <p className="card text-center text-slate-500">No open requests right now. New ones appear instantly.</p>}{open.map((j) => <Row key={j._id} j={j} isOpen />)}</section>}
      <section className="space-y-3"><h2 className="text-lg font-extrabold text-royal">My jobs</h2>{jobs.length === 0 && <p className="card text-center text-slate-500">No jobs yet.</p>}{jobs.map((j) => <Row key={j._id} j={j} />)}</section>
      <Availability />
    </div>
  );
}
function Documents({ onDone }) {
  const [files, setFiles] = useState([]); const [msg, setMsg] = useState("");
  const upload = async (e) => { e.preventDefault(); const fd = new FormData(); files.forEach((f) => { fd.append("documents", f); fd.append("types", "cnic/certificate"); });
    try { await providerApi.uploadDocs(fd); setMsg("Uploaded. Waiting for admin review."); onDone(); } catch (e2) { setMsg(errMsg(e2)); } };
  return (<form onSubmit={upload} className="card space-y-3"><h2 className="font-bold text-royal">Verification documents</h2><p className="text-sm text-slate-500">Upload your CNIC and certificates (up to 4 files).</p>
    <input type="file" multiple accept="image/*,application/pdf" onChange={(e) => setFiles([...e.target.files].slice(0, 4))} /><button disabled={!files.length} className="btn-primary">Upload documents</button>{msg && <p className="text-sm">{msg}</p>}</form>);
}
function Availability() {
  const [weekly, setWeekly] = useState([]); const [daysOff, setDaysOff] = useState([]); const [newOff, setNewOff] = useState(""); const [msg, setMsg] = useState("");
  useEffect(() => { providerApi.getAvailability().then((r) => { setWeekly(r.data.availability.weekly); setDaysOff(r.data.availability.daysOff || []); }); }, []);
  const set = (i, k, v) => setWeekly((w) => w.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const save = async () => { try { await providerApi.saveAvailability({ weekly, daysOff }); setMsg("Saved"); } catch (e) { setMsg(errMsg(e)); } };
  const hours = Array.from({ length: 13 }, (_, i) => `${String(i + 8).padStart(2, "0")}:00`);
  return (<section className="card space-y-3"><h2 className="font-bold text-royal">My availability</h2>
    {weekly.map((w, i) => (<div key={w.dayOfWeek} className="flex flex-wrap items-center gap-2 text-sm"><label className="flex w-24 items-center gap-2"><input type="checkbox" checked={w.active} onChange={(e) => set(i, "active", e.target.checked)} />{DAYS[w.dayOfWeek]}</label>
      <select disabled={!w.active} value={w.startTime} onChange={(e) => set(i, "startTime", e.target.value)} className="input !w-auto !py-1">{hours.map((h) => <option key={h}>{h}</option>)}</select>to
      <select disabled={!w.active} value={w.endTime} onChange={(e) => set(i, "endTime", e.target.value)} className="input !w-auto !py-1">{hours.map((h) => <option key={h}>{h}</option>)}</select></div>))}
    <div className="flex flex-wrap items-center gap-2"><input type="date" value={newOff} onChange={(e) => setNewOff(e.target.value)} className="input !w-auto !py-1" /><button onClick={() => newOff && !daysOff.includes(newOff) && setDaysOff([...daysOff, newOff].sort())} className="btn-ghost !py-1">Add day off</button>
      {daysOff.map((d) => <button key={d} onClick={() => setDaysOff(daysOff.filter((x) => x !== d))} className="badge bg-lavender text-royal">{d} ✕</button>)}</div>
    <button onClick={save} className="btn-primary">Save availability</button>{msg && <span className="ms-3 text-sm">{msg}</span>}</section>);
}
