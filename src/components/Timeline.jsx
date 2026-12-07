import { Check } from "lucide-react";
import { STATUSES, statusLabel, fmtDate } from "../utils/i18n";
// history = [{status, at, actorName}] — comes from the backend and is never edited here
export default function Timeline({ history = [], current }) {
  const done = Object.fromEntries(history.map((h) => [h.status, h]));
  const last = [...STATUSES].reverse().find((s) => done[s]) || current;
  return (
    <div>
      <ol className="grid grid-cols-5">
        {STATUSES.map((s, i) => {
          const isDone = !!done[s] && s !== last; const isNow = s === last;
          return (
            <li key={s} className="relative flex flex-col items-center text-center">
              {i < STATUSES.length - 1 && <span className={`absolute left-1/2 top-4 h-0.5 w-full ${done[STATUSES[i + 1]] ? "bg-royal" : "bg-black/10"}`} />}
              <span className={`relative z-10 grid h-8 w-8 place-items-center rounded-full text-xs font-bold transition ${isDone ? "bg-royal text-white" : isNow ? "bg-ink text-white ring-4 ring-ink/10" : "bg-white text-slate-400 ring-1 ring-black/15"}`}>{isDone ? <Check size={14} /> : i + 1}</span>
              <p className={`mt-2 px-0.5 text-[10px] leading-tight sm:text-xs ${isNow ? "font-bold text-ink" : done[s] ? "font-semibold text-royal" : "text-slate-400"}`}>{statusLabel(s)}</p>
              {done[s] && <p className="mt-0.5 hidden text-[10px] text-slate-500 sm:block">{fmtDate(done[s].at)}</p>}
            </li>
          );
        })}
      </ol>
      {current === "cancelled" && <p className="mt-4 text-sm font-semibold text-rose-600">Cancelled{done.cancelled ? ` · ${fmtDate(done.cancelled.at)}` : ""}</p>}
    </div>
  );
}
