import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { publicApi } from "../services/api";
import Timeline from "../components/Timeline";
import { statusLabel } from "../utils/i18n";
export default function Track() {
  const { no } = useParams(); const nav = useNavigate();
  const [input, setInput] = useState(no || ""); const [b, setB] = useState(null); const [err, setErr] = useState("");
  const search = async (value) => { setErr(""); setB(null); try { const r = await publicApi.track(value.trim()); setB(r.data); } catch { setErr("No booking found with this tracking number."); } };
  useEffect(() => { if (no) search(no); }, [no]);
  return (
    <div className="mx-auto max-w-lg space-y-4">
      <form onSubmit={(e) => { e.preventDefault(); nav(`/track/${input.trim().toUpperCase()}`); }} className="card flex gap-2"><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="SH-2026-0001" className="input" /><button className="btn-primary">Track</button></form>
      {err && <p className="text-rose-600">{err}</p>}
      {b && <div className="card"><p className="font-bold text-royal">{b.trackingNumber} · {b.service}</p><p className="mb-4 text-sm text-slate-500">{b.scheduledDate} {b.timeSlot} · {b.area} · {statusLabel(b.status)}</p>
        <Timeline history={b.timeline} current={b.status} /></div>}
    </div>
  );
}
