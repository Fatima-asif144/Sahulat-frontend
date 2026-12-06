import { Check } from "lucide-react";
import { STATUSES, statusLabel, fmtDate } from "../utils/i18n";
// history = [{status, at, actorName}] — comes from the backend and is never edited here
export default function Timeline({ history = [], current }) {
  const done = Object.fromEntries(history.map((h) => [h.status, h]));
  return (
    <ol className="relative space-y-5 border-s-2 border-lavender-deep ps-6">
      {STATUSES.map((s) => (
        <li key={s} className="relative">
          <span className={`absolute -start-[34px] flex h-6 w-6 items-center justify-center rounded-full ${done[s] ? "bg-royal text-white" : "bg-lavender"}`}>{done[s] && <Check size={14} />}</span>
          <p className={done[s] ? "font-semibold text-royal" : "text-slate-400"}>{statusLabel(s)}</p>
          {done[s] && <p className="text-xs text-slate-500">{fmtDate(done[s].at)}{done[s].actorName ? ` · ${done[s].actorName}` : ""}</p>}
        </li>
      ))}
      {current === "cancelled" && <li className="font-semibold text-rose-600">Cancelled{done.cancelled ? ` · ${fmtDate(done.cancelled.at)}` : ""}</li>}
    </ol>
  );
}
