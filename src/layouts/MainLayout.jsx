import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Languages, LogOut, List, Compass, Wallet as WalletIcon, LayoutDashboard, Search, HeartHandshake } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import Bell from "../components/Bell";
import Assistant from "../components/Assistant";
export default function MainLayout() {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useLang();
  const nav = useNavigate(); const loc = useLocation();
  const link = ({ isActive }) => `relative flex items-center gap-1.5 whitespace-nowrap px-3 py-2 text-sm font-semibold transition ${isActive ? "text-royal after:absolute after:inset-x-3 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-coral" : "text-slate-600 hover:text-royal"}`;
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 px-3 pt-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-white/80 px-4 py-2.5 shadow-soft ring-1 ring-royal/10 backdrop-blur-xl">
          <Link to="/" className="me-2 flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-royal-soft to-royal-dark text-white shadow-glow transition hover:-rotate-6"><HeartHandshake size={20} /></span>
            <span className="font-display text-xl font-bold text-ink">Sahulat<span className="text-coral">.</span></span>
          </Link>
          <nav className="no-scrollbar order-3 flex w-full gap-1 overflow-x-auto border-t border-royal/10 pt-1 md:order-none md:w-auto md:flex-1 md:border-0 md:pt-0">
            <NavLink to="/" end className={link}><Compass size={15} />{t("services")}</NavLink><NavLink to="/track" className={link}><Search size={15} />Track</NavLink>
            {user?.role === "customer" && <><NavLink to="/bookings" className={link}><List size={15} />{t("bookings")}</NavLink><NavLink to="/wallet" className={link}><WalletIcon size={15} />{t("wallet")}</NavLink></>}
            {user?.role === "provider" && <NavLink to="/provider" className={link}><LayoutDashboard size={15} />{t("dashboard")}</NavLink>}
            {user?.role === "admin" && <NavLink to="/admin" className={link}><LayoutDashboard size={15} />{t("dashboard")}</NavLink>}
          </nav>
          <div className="ms-auto flex items-center gap-2 md:ms-0">
            <button onClick={() => setLang(lang === "en" ? "ur" : "en")} className="btn-ghost !px-3 !py-2"><Languages size={16} />{lang === "en" ? "اردو" : "EN"}</button>
            {user ? (<><Bell />
              <div className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-coral to-amber-300 text-sm font-bold text-ink">{(user.name || "?").slice(0, 1).toUpperCase()}</span>
                <div className="hidden leading-tight sm:block"><p className="text-sm font-bold">{user.name}</p><p className="text-xs capitalize text-slate-500">{user.role}</p></div></div>
              <button onClick={() => { logout(); nav("/"); }} className="btn-ghost !px-3 !py-2" aria-label={t("logout")}><LogOut size={16} /></button></>)
              : (<><Link to="/login" className="btn-ghost">{t("login")}</Link><Link to="/signup" className="btn-primary">Get started</Link></>)}
          </div>
        </div>
      </header>
      <main key={loc.pathname} className="page-enter mx-auto w-full max-w-6xl flex-1 px-4 py-8"><Outlet /></main>
      <footer className="px-5 pb-8 text-center text-xs text-slate-500">© Sahulat · Verified home &amp; health services across Pakistan</footer>
      <Assistant />
    </div>
  );
}
