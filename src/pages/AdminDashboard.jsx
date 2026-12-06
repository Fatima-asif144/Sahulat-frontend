import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Download } from "lucide-react";
import { adminApi, download, errMsg } from "../services/api";
import { pkr, statusLabel, fmtDate } from "../utils/i18n";
const COLORS = ["#1F2E8A", "#FF6F59", "#9B8AE6", "#3B4CC0", "#F5B041", "#2ECC71"];
const toRows = (o = {}, key) => Object.entries(o).map(([k, count]) => ({ [key]: k, count }));
export default function AdminDashboard() {
  const [tab, setTab] = useState("overview");
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {["overview", "providers", "users", "payments"].map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${tab === t ? "bg-royal text-white" : "bg-lavender text-royal"}`}>{t}</button>)}
        <span className="flex-1" />
        <button onClick={() => download("/admin/export/bookings.csv", "sahulat-bookings.csv")} className="btn-ghost !py-2"><Download size={16} />CSV</button>
        <button onClick={() => download("/admin/export/report.pdf", "sahulat-report.pdf")} className="btn-ghost !py-2"><Download size={16} />PDF report</button>
      </div>
      {tab === "overview" && <Overview />}{tab === "providers" && <Providers />}{tab === "users" && <Users />}{tab === "payments" && <Payments />}
    </div>
  );
}
function Overview() {
  const [s, setS] = useState(null);
  useEffect(() => { adminApi.stats().then((r) => setS(r.data)); }, []);
  if (!s) return <p>Loading…</p>;
  const t = s.totals;
  const cards = [["Customers", t.customers], ["Providers", t.providers], ["Verified", t.verifiedProviders], ["Pending", t.pendingProviders], ["Revenue (simulated)", pkr(s.revenue.net)]];
  const byStatus = toRows(s.bookingsByStatus, "status").map((r) => ({ ...r, status: statusLabel(r.status) }));
  return (<div className="space-y-5">
    <div className="grid grid-cols-2 gap-4 md:grid-cols-5">{cards.map(([l, v]) => <div key={l} className="card"><p className="text-xs text-slate-500">{l}</p><p className="text-2xl font-extrabold text-royal">{v}</p></div>)}</div>
    <div className="grid gap-5 md:grid-cols-2">
      <div className="card h-72"><h2 className="mb-2 font-bold text-royal">Bookings by status</h2><ResponsiveContainer><PieChart><Pie data={byStatus} dataKey="count" nameKey="status" outerRadius={85} label>{byStatus.map((_, i) => <Cell key={i} fill={COLORS[i % 6]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
      <div className="card h-72"><h2 className="mb-2 font-bold text-royal">Bookings by category</h2><ResponsiveContainer><BarChart data={toRows(s.bookingsByCategory, "category")}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="category" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" fill="#1F2E8A" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div>
      <div className="card h-72"><h2 className="mb-2 font-bold text-royal">Bookings by area</h2><ResponsiveContainer><BarChart data={s.bookingsByArea}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="area" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" fill="#FF6F59" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div>
      <div className="card h-72"><h2 className="mb-2 font-bold text-royal">Last 14 days</h2><ResponsiveContainer><LineChart data={s.bookingsTrend}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis allowDecimals={false} /><Tooltip /><Line dataKey="count" stroke="#1F2E8A" strokeWidth={3} /></LineChart></ResponsiveContainer></div>
    </div>
    <p className="text-xs text-slate-500">{s.revenue.note}. Gross {pkr(s.revenue.gross)} · Platform commission {pkr(s.revenue.platformCommission)}</p></div>);
}
function Providers() {
  const [status, setStatus] = useState("pending"); const [list, setList] = useState([]); const [err, setErr] = useState("");
  const load = () => adminApi.providers(status || undefined).then((r) => setList(r.data.providers));
  useEffect(() => { load(); }, [status]);
  const act = async (id, action) => { const reason = action === "reject" ? prompt("Reason for rejection?") || undefined : undefined; try { await adminApi.review(id, action, reason); setErr(""); load(); } catch (e) { setErr(errMsg(e)); } };
  return (<div className="card"><div className="mb-3 flex items-center gap-3"><h2 className="font-bold text-royal">Provider applications</h2>
    <select value={status} onChange={(e) => setStatus(e.target.value)} className="input !w-auto !py-1"><option value="pending">Pending</option><option value="approved">Verified</option><option value="rejected">Rejected</option><option value="">All</option></select></div>
    {err && <p className="text-rose-600">{err}</p>}{list.length === 0 && <p className="text-sm text-slate-500">Nothing here.</p>}
    {list.map((p) => (<div key={p._id} className="flex flex-wrap items-center gap-3 border-b border-lavender py-3 last:border-0"><div className="flex-1"><p className="font-semibold">{p.user?.name}</p><p className="text-xs text-slate-500">{p.user?.email} · {p.category} · {p.status}</p></div>
      {(p.documents || []).map((d, i) => <a key={i} href={d.url} target="_blank" rel="noreferrer" className="text-sm text-royal underline">Document {i + 1}</a>)}
      {p.status !== "approved" && <button onClick={() => act(p._id, "approve")} className="btn-primary !py-1.5">Approve</button>}{p.status !== "rejected" && <button onClick={() => act(p._id, "reject")} className="btn-ghost !py-1.5">Reject</button>}</div>))}</div>);
}
function Users() {
  const [role, setRole] = useState(""); const [q, setQ] = useState(""); const [list, setList] = useState([]);
  const load = () => adminApi.users({ role: role || undefined, q: q || undefined }).then((r) => setList(r.data.users));
  useEffect(() => { const id = setTimeout(load, 300); return () => clearTimeout(id); }, [role, q]);
  const toggle = async (id) => { try { await adminApi.toggleUser(id); load(); } catch (e) { alert(errMsg(e)); } };
  return (<div className="card"><div className="mb-3 flex flex-wrap gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email" className="input !w-64" />
    <select value={role} onChange={(e) => setRole(e.target.value)} className="input !w-auto"><option value="">All roles</option><option value="customer">Customers</option><option value="provider">Providers</option><option value="admin">Admins</option></select></div>
    <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-start text-slate-500"><th className="p-2 text-start">Name</th><th className="text-start">Email</th><th className="text-start">Role</th><th className="text-start">Status</th><th /></tr></thead>
      <tbody>{list.map((u) => <tr key={u._id} className="border-t border-lavender"><td className="p-2">{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.isActive ? "Active" : "Disabled"}</td><td><button onClick={() => toggle(u._id)} className="btn-ghost !px-3 !py-1">{u.isActive ? "Disable" : "Enable"}</button></td></tr>)}</tbody></table></div></div>);
}
function Payments() {
  const [list, setList] = useState([]);
  useEffect(() => { adminApi.payments().then((r) => setList(r.data.payments)); }, []);
  return (<div className="card overflow-x-auto"><h2 className="mb-3 font-bold text-royal">Payment records (demo)</h2><table className="w-full text-sm"><thead><tr><th className="p-2 text-start">Transaction</th><th className="text-start">Booking</th><th className="text-start">Customer</th><th className="text-start">Amount</th><th className="text-start">Status</th><th className="text-start">Date</th></tr></thead>
    <tbody>{list.map((p) => <tr key={p._id} className="border-t border-lavender"><td className="p-2"><code>{p.transactionId}</code></td><td>{p.booking?.trackingNumber}</td><td>{p.customer?.name}</td><td>{pkr(p.amount)}</td><td>{p.status}</td><td>{fmtDate(p.createdAt)}</td></tr>)}</tbody></table>{list.length === 0 && <p className="text-sm text-slate-500">No payments yet.</p>}</div>);
}
