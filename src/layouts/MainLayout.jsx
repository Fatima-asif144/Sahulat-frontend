import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Languages, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import Bell from "../components/Bell";
import Assistant from "../components/Assistant";
export default function MainLayout() {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useLang();
  const nav = useNavigate();
  const link = ({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold ${isActive ? "bg-royal text-white" : "text-royal hover:bg-lavender"}`;
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-lavender bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3">
          <Link to="/" className="me-4 text-2xl font-extrabold text-royal">Sahulat<span className="text-coral">.</span></Link>
          <nav className="flex flex-1 flex-wrap gap-1">
            <NavLink to="/" end className={link}>{t("services")}</NavLink><NavLink to="/track" className={link}>Track</NavLink>
            {user?.role === "customer" && <><NavLink to="/bookings" className={link}>{t("bookings")}</NavLink><NavLink to="/wallet" className={link}>{t("wallet")}</NavLink></>}
            {user?.role === "provider" && <NavLink to="/provider" className={link}>{t("dashboard")}</NavLink>}
            {user?.role === "admin" && <NavLink to="/admin" className={link}>{t("dashboard")}</NavLink>}
          </nav>
          <button onClick={() => setLang(lang === "en" ? "ur" : "en")} className="btn-ghost !px-3 !py-2"><Languages size={16} />{lang === "en" ? "اردو" : "EN"}</button>
          {user ? (<><Bell /><button onClick={() => { logout(); nav("/"); }} className="btn-ghost !px-3 !py-2" aria-label={t("logout")}><LogOut size={16} /></button></>)
            : (<><Link to="/login" className="btn-ghost">{t("login")}</Link><Link to="/signup" className="btn-coral">{t("signup")}</Link></>)}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8"><Outlet /></main><Assistant />
    </div>
  );
}
