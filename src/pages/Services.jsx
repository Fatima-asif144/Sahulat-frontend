import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, BadgeCheck, Star, Wrench } from "lucide-react";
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
      <section className="rounded-[2rem] bg-royal p-8 text-white md:p-12">
        <h1 className="max-w-xl text-3xl font-extrabold leading-tight md:text-5xl">Ghar ki har zaroorat, ek booking door.</h1>
        <p className="mt-3 max-w-lg text-lavender">Verified home and health service providers across Pakistan.</p>
        <div className="mt-6 flex max-w-2xl flex-wrap items-center gap-2 rounded-2xl bg-white p-2 text-slate-800">
          <Search className="ms-2 text-royal" size={20} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} className="min-w-[140px] flex-1 bg-transparent px-2 py-2 outline-none" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-xl bg-lavender px-3 py-2 text-sm text-royal"><option value="">All</option><option value="home">Home</option><option value="health">Health</option></select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl bg-lavender px-3 py-2 text-sm text-royal"><option value="">Name</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select>
        </div>
      </section>
      {error && <p className="card text-rose-600">{error}</p>}
      {!error && items.length === 0 && <p className="text-center text-slate-500">No services match your search. Try another word.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => (
          <article key={s._id} className="card flex flex-col transition hover:-translate-y-1">
            <div className="mb-3 flex items-center justify-between"><span className="rounded-2xl bg-lavender p-2 text-royal"><Wrench size={20} /></span><span className="badge bg-lavender text-royal">{s.category}</span></div>
            <h3 className="text-lg font-bold text-royal">{lang === "ur" && s.nameUr ? s.nameUr : s.name}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-500">{s.description}</p>
            <div className="mt-4 flex items-center justify-between"><strong className="text-royal">{pkr(s.basePrice)}</strong><Link to={`/book/${s._id}`} className="btn-coral !py-2">{t("book")}</Link></div>
          </article>
        ))}
      </div>
      {providers.length > 0 && (<section><h2 className="mb-3 text-xl font-extrabold text-royal">Verified providers</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{providers.map((p) => (
          <div key={p._id} className="card"><p className="flex items-center gap-1 font-bold text-royal">{p.user?.name} <BadgeCheck size={18} className="text-emerald-600" /></p>
            <p className="text-sm text-slate-500">{p.category} · {p.experienceYears} yrs · {(p.areas || []).join(", ")}</p>
            <p className="mt-2 flex items-center gap-1 text-sm"><Star size={14} className="fill-coral text-coral" />{p.ratingAvg || "New"} ({p.ratingCount})</p></div>))}</div></section>)}
    </div>
  );
}
