import { useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { publicApi } from "../services/api";
export default function Assistant() {
  const [open, setOpen] = useState(false); const [q, setQ] = useState("");
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Hi! Ask me about booking, payments, cancellation or tracking." }]);
  const send = async (e) => { e.preventDefault(); if (!q.trim()) return; const question = q; setQ(""); setMsgs((m) => [...m, { from: "me", text: question }]);
    try { const r = await publicApi.ask(question); setMsgs((m) => [...m, { from: "bot", text: r.data.answer }]); } catch { setMsgs((m) => [...m, { from: "bot", text: "I could not reach the server. Try again." }]); } };
  return (
    <div className="fixed bottom-5 end-5 z-40">
      {open && (<div className="card mb-3 flex h-96 w-80 flex-col !p-3">
        <div className="mb-2 flex justify-between font-bold text-royal">Sahulat assistant<button onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button></div>
        <div className="flex-1 space-y-2 overflow-auto text-sm">{msgs.map((m, i) => <p key={i} className={`max-w-[85%] rounded-2xl px-3 py-2 ${m.from === "me" ? "ms-auto bg-royal text-white" : "bg-lavender"}`}>{m.text}</p>)}</div>
        <form onSubmit={send} className="mt-2 flex gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} className="input !py-2" placeholder="Type a question" /><button className="btn-coral !px-3" aria-label="Send"><Send size={16} /></button></form>
      </div>)}
      <button onClick={() => setOpen(!open)} className="rounded-full bg-royal p-4 text-white shadow-glow transition hover:scale-110" aria-label="Open assistant"><MessageCircle /></button>
    </div>
  );
}
