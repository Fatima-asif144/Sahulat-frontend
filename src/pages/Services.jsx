import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, BadgeCheck, Star, Wrench, ShieldCheck, ArrowRight, Wallet, MapPin, Radar, Home, HeartPulse, LayoutGrid, Sparkles } from "lucide-react";
import Timeline from "../components/Timeline";
import { serviceApi, providerApi } from "../services/api";
import { useLang } from "../context/LangContext";
import { pkr } from "../utils/i18n";
export default function Services() {
  const { t, lang } = useLang();
  const [items, setItems] = useState([]); const [providers, setProviders] = useState([]);
  const [q, setQ] = useState(""); const [category, setCategory] = useState(""); const [sort, setSort] = useState(""); const [error, setError] = useState("");
  useEffect(() => {
    const id = setTimeout(() => serviceApi.list({ q, category, sort }).then((r) => { setItems(r.data.services); setError(""); }).catch(() => setError("Could not load services. Is the backend running?")), 300);
    return () => clearTimeout(id);
  }, [q, category, sort]);
  useEffect(() => { providerApi.list({ category }).then((r) => setProviders(r.data.providers)).catch(() => {}); }, [category]);
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[2rem] bg-white/60 p-6 ring-1 ring-royal/10 sm:p-8 md:p-12">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink-200/50 blur-3xl" />
        <div className="relative grid items-center gap-8 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="chip mb-5"><Sparkles size={13} />Trusted help, on demand</span>
            <h1 className="text-4xl leading-[1.1] sm:text-5xl">Get it fixed, cared for and sorted <span className="text-gradient">in a few taps.</span></h1>
            <p className="mt-5 max-w-lg text-slate-600">Electricians, AC technicians, nurses, tutors and bill help from checked professionals near you. Follow the job live and pay securely from your wallet.</p>
            <div className="mt-7 flex flex-wrap gap-3"><a href="#services" className="btn-primary">Explore services <ArrowRight size={16} /></a><Link to="/signup" className="btn-ghost">Become a provider</Link></div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-600"><span className="flex items-center gap-1.5"><Radar size={16} className="text-royal" />Real-time tracking</span><span className="flex items-center gap-1.5"><Wallet size={16} className="text-royal" />Secure wallet</span><span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-royal" />Checked pros</span></div>
          </div>
          <svg viewBox="0 0 400 340" className="mx-auto w-full max-w-sm" aria-hidden="true">
            <g className="bob"><rect x="130" y="16" width="140" height="300" rx="30" fill="#2A1220" /><rect x="140" y="30" width="120" height="272" rx="22" fill="#FFF8F0" />
              <rect x="154" y="48" width="56" height="8" rx="4" fill="#7A1F4B" /><rect x="154" y="62" width="36" height="6" rx="3" fill="#EBD3DD" />
              <rect x="152" y="82" width="96" height="54" rx="14" fill="#F8EEF2" /><circle cx="172" cy="109" r="11" fill="#F0B03A" /><rect x="190" y="98" width="46" height="8" rx="4" fill="#4E112F" /><rect x="190" y="112" width="32" height="6" rx="3" fill="#D9B7C6" />
              <path d="M170 176h60" stroke="#EBD3DD" strokeWidth="4" strokeLinecap="round" /><path d="M170 176h30" stroke="#7A1F4B" strokeWidth="4" strokeLinecap="round" />
              <circle cx="170" cy="176" r="8" fill="#7A1F4B" /><circle cx="200" cy="176" r="8" fill="#7A1F4B" /><circle cx="230" cy="176" r="8" fill="#fff" stroke="#EBD3DD" strokeWidth="3" />
              <rect x="152" y="206" width="96" height="40" rx="12" fill="#F8EEF2" /><rect x="164" y="220" width="40" height="7" rx="3" fill="#D9B7C6" /><rect x="164" y="232" width="26" height="6" rx="3" fill="#EBD3DD" />
              <rect x="152" y="258" width="96" height="30" rx="15" fill="#7A1F4B" /></g>
            <g className="bob2"><rect x="14" y="70" width="112" height="42" rx="21" fill="#fff" /><path d="M42 82l3.5 7.2 7.9 1.1-5.7 5.6 1.4 7.9-7.1-3.7-7.1 3.7 1.4-7.9-5.7-5.6 7.9-1.1z" fill="#F0B03A" /><rect x="64" y="85" width="46" height="7" rx="3" fill="#4E112F" /><rect x="64" y="97" width="30" height="6" rx="3" fill="#D9B7C6" /></g>
            <g className="bob2"><circle cx="338" cy="92" r="28" fill="#F0B03A" /><path d="M328 104l16-16m-3-8a8 8 0 0 1 11 11l-4 1-8-8z" stroke="#2A1220" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
            <g className="bob"><circle cx="322" cy="238" r="24" fill="#7A1F4B" /><circle cx="322" cy="234" r="8" fill="#fff" /><path d="M322 266l-9-14h18z" fill="#7A1F4B" /></g>
            <circle cx="64" cy="250" r="8" fill="#F0B03A" /><circle cx="92" cy="282" r="5" fill="#A63D6F" />
          </svg>
        </div>
      </section>
      <div className="grid grid-cols-3 gap-3">
        {[["", "All services", LayoutGrid], ["home", "Home", Home], ["health", "Health", HeartPulse]].map(([v, l, I]) => (
          <button key={l} onClick={() => setCategory(v)} className={`card flex items-center justify-center gap-2 !p-3 text-sm font-bold sm:!p-4 ${category === v ? "!bg-royal !text-white shadow-glow" : "text-royal-dark"}`}><I size={18} />{l}</button>))}
      </div>
<div id="services" className="card flex scroll-mt-28 flex-wrap items-center gap-2 !p-2.5">
        <Search className="ms-2 text-royal" size={20} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} className="min-w-[140px] flex-1 bg-transparent px-2 py-2 outline-none" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl bg-lavender px-3 py-2 text-sm font-semibold text-royal-dark"><option value="">Name</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select>
      </div>
      {error && <p className="card text-rose-600">{error}</p>}
      {!error && items.length === 0 && <p className="text-center text-slate-500">No services match your search. Try another word.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => (
          <article key={s._id} className="card card-bar group flex flex-col hover:-translate-y-1">
            <div className="mb-3 flex items-center justify-between"><span className="tile bg-gradient-to-br from-royal-soft to-royal transition group-hover:-rotate-6"><Wrench size={20} /></span><span className="badge bg-lavender text-royal-dark">{s.category}</span></div>
            <h3 className="text-lg font-bold text-royal">{lang === "ur" && s.nameUr ? s.nameUr : s.name}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-500">{s.description}</p>
            <div className="mt-4 flex items-center justify-between"><strong className="text-royal">{pkr(s.basePrice)}</strong><Link to={`/book/${s._id}`} className="btn-coral !py-2">{t("book")}</Link></div>
          </article>
        ))}
      </div>
      {providers.length > 0 && (<section><h2 className="mb-3 text-xl font-extrabold text-royal">Verified providers</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{providers.map((p) => (
          <div key={p._id} className="card card-bar bar-gold"><p className="flex items-center gap-1 font-bold text-royal">{p.user?.name} <BadgeCheck size={18} className="text-emerald-600" /></p>
            <p className="text-sm text-slate-500">{p.category} · {p.experienceYears} yrs · {(p.areas || []).join(", ")}</p>
            <p className="mt-2 flex items-center gap-1 text-sm"><Star size={14} className="fill-coral text-coral" />{p.ratingAvg || "New"} ({p.ratingCount})</p></div>))}</div></section>)}
      <section className="space-y-6 pt-6">
        <div className="text-center"><h2 className="text-3xl md:text-4xl">From request to receipt, all in one place</h2><p className="mx-auto mt-2 max-w-lg text-slate-600">Every job moves through clear stages, so you are never left guessing.</p></div>
        <div className="grid gap-5 md:grid-cols-3">
          {[[ShieldCheck, "from-royal-soft to-royal", "Checked professionals", "Documents are reviewed by our admins before any provider can accept work."], [Wallet, "from-amber-300 to-coral", "One-tap wallet pay", "Add funds once and settle any booking instantly, no cash needed."], [MapPin, "from-pink-400 to-fuchsia-600", "Matched to your area", "Requests go only to verified providers who work in your neighbourhood."]].map(([I, c, h, d]) => (
            <div key={h} className="card text-center"><span className={`tile mx-auto mb-3 bg-gradient-to-br ${c}`}><I size={20} /></span><h3 className="font-bold">{h}</h3><p className="mt-1 text-sm text-slate-500">{d}</p></div>))}
        </div>
        <div className="card mx-auto max-w-2xl"><div className="mb-5 flex items-center justify-between gap-2"><div><h3 className="text-lg">Example booking SH-2026-0001</h3><p className="text-sm text-slate-500">AC servicing · DHA</p></div><span className="badge bg-fuchsia-100 text-fuchsia-800">Live</span></div>
          <Timeline current="in_progress" history={["requested", "accepted", "on_the_way", "in_progress"].map((status) => ({ status }))} /></div>
        <div className="hero flex flex-wrap items-center justify-between gap-4 p-8 text-white md:p-10"><div><h2 className="text-2xl md:text-3xl">Need a hand today?</h2><p className="mt-1 text-white/80">Create a free account and book your first service.</p></div><Link to="/signup" className="btn-coral">Create account <ArrowRight size={16} /></Link></div>
      </section>
    </div>
  );
}
