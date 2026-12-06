import { useEffect, useState } from "react";
import { walletApi, errMsg } from "../services/api";
import DemoNotice from "../components/DemoNotice";
import { pkr, fmtDate } from "../utils/i18n";
export default function Wallet() {
  const [data, setData] = useState({ balance: 0, transactions: [] }); const [amt, setAmt] = useState(1000); const [err, setErr] = useState("");
  const load = () => walletApi.get().then((r) => setData(r.data));
  useEffect(() => { load(); }, []);
  const topup = async () => { try { await walletApi.topup(Number(amt)); setErr(""); load(); } catch (e) { setErr(errMsg(e)); } };
  return (
    <div className="space-y-5">
      <div className="rounded-[2rem] bg-royal p-8 text-white"><p className="text-lavender">Sahulat Wallet balance</p><p className="text-4xl font-extrabold">{pkr(data.balance)}</p></div>
      <DemoNotice />
      <div className="card flex flex-wrap items-end gap-3">
        <label className="text-sm font-semibold">Add demo funds (PKR 100 – 50,000)<input type="number" min="100" max="50000" value={amt} onChange={(e) => setAmt(e.target.value)} className="input mt-1" /></label>
        <button onClick={topup} className="btn-coral">Add funds</button>{err && <p className="w-full text-sm text-rose-600">{err}</p>}
      </div>
      <div className="card"><h2 className="mb-3 font-bold text-royal">Transaction history</h2>
        {data.transactions.length === 0 && <p className="text-sm text-slate-500">No transactions yet.</p>}
        {data.transactions.map((t) => (<div key={t._id} className="flex justify-between border-b border-lavender py-2 text-sm last:border-0"><div><p className="font-semibold">{t.description || t.type}</p><p className="text-xs text-slate-500">{t.transactionId} · {fmtDate(t.createdAt)}</p></div>
          <strong className={t.direction === "credit" ? "text-emerald-600" : "text-rose-600"}>{t.direction === "credit" ? "+" : "−"}{pkr(t.amount)}</strong></div>))}
      </div>
    </div>
  );
}
