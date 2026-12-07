import { User, Briefcase } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { errMsg } from "../services/api";
const home = { customer: "/", provider: "/provider", admin: "/admin" };
function Shell({ title, children, footer }) { return <div className="mx-auto max-w-md card"><h1 className="mb-5 text-2xl font-extrabold text-royal">{title}</h1>{children}<p className="mt-4 text-center text-sm text-slate-500">{footer}</p></div>; }
const Field = ({ label, error, children }) => <label className="block text-sm font-semibold">{label}{children}{error && <span className="text-xs text-rose-600">{error}</span>}</label>;
export function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth(); const nav = useNavigate(); const [err, setErr] = useState("");
  const submit = async (d) => { try { const u = await login(d); nav(home[u.role]); } catch (e) { setErr(errMsg(e)); } };
  return (
    <Shell title="Welcome back" footer={<>New here? <Link className="font-semibold text-royal underline" to="/signup">Create an account</Link></>}>
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <Field label="Email" error={errors.email && "Enter a valid email"}><input className="input mt-1" type="email" {...register("email", { required: true })} /></Field>
        <Field label="Password" error={errors.password && "Password is required"}><input className="input mt-1" type="password" {...register("password", { required: true })} /></Field>
        {err && <p className="text-sm text-rose-600">{err}</p>}<button className="btn-primary w-full">Log in</button>
      </form>
    </Shell>
  );
}
export function Signup() {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({ defaultValues: { role: "customer", category: "home" } });
  const { signup } = useAuth(); const nav = useNavigate(); const [err, setErr] = useState("");
  const role = watch("role");
  const submit = async (d) => {
    const body = { ...d, areas: d.areas ? d.areas.split(",").map((s) => s.trim()).filter(Boolean) : [], skills: d.skills ? d.skills.split(",").map((s) => s.trim()).filter(Boolean) : [] };
    try { const u = await signup(body); nav(home[u.role]); } catch (e) { setErr(errMsg(e)); }
  };
  return (
    <Shell title="Create your account" footer={<>Have an account? <Link className="font-semibold text-royal underline" to="/login">Log in</Link></>}>
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <input type="hidden" {...register("role")} />
        <div className="grid grid-cols-2 gap-3">
          {[["customer", "I need services", "Book and track services", User], ["provider", "I provide services", "Take jobs and earn", Briefcase]].map(([v, h, d, I]) => (
            <button type="button" key={v} onClick={() => setValue("role", v)} className={`rounded-2xl p-3 text-start ring-1 transition ${role === v ? "bg-lavender ring-2 ring-royal" : "bg-white/70 ring-royal/15 hover:bg-lavender/60"}`}>
              <span className={`mb-2 grid h-9 w-9 place-items-center rounded-xl text-white ${v === "customer" ? "bg-gradient-to-br from-amber-300 to-coral !text-ink" : "bg-gradient-to-br from-royal-soft to-royal"}`}><I size={18} /></span>
              <b className="block text-sm">{h}</b><span className="text-xs text-slate-500">{d}</span></button>))}
        </div>
        <p className="text-xs text-slate-500">Admin? <button type="button" className="font-semibold text-royal underline" onClick={() => setValue("role", "admin")}>Use an invite code</button></p>
        <Field label="Full name" error={errors.name && "Name is required"}><input className="input mt-1" {...register("name", { required: true, minLength: 2 })} /></Field>
        <Field label="Email" error={errors.email && "Enter a valid email"}><input className="input mt-1" type="email" {...register("email", { required: true })} /></Field>
        <Field label="Mobile (03XXXXXXXXX)" error={errors.phone && "Invalid Pakistani mobile number"}><input className="input mt-1" {...register("phone", { pattern: /^(\+92|0)?3\d{9}$/ })} /></Field>
        <Field label="Password" error={errors.password && "At least 6 characters"}><input className="input mt-1" type="password" {...register("password", { required: true, minLength: 6 })} /></Field>
        {role === "admin" && <Field label="Admin invite code"><input className="input mt-1" {...register("inviteCode", { required: true })} /></Field>}
        {role === "provider" && (<>
          <Field label="Category"><select className="input mt-1" {...register("category")}><option value="home">Home services</option><option value="health">Health services</option></select></Field>
          <Field label="Skills (comma separated)"><input className="input mt-1" placeholder="Wiring, AC repair" {...register("skills")} /></Field>
          <Field label="Areas you serve (comma separated)"><input className="input mt-1" placeholder="Gulshan, DHA" {...register("areas")} /></Field>
          <p className="text-xs text-slate-500">After signing up you will upload your documents for admin verification.</p></>)}
        {err && <p className="text-sm text-rose-600">{err}</p>}<button className="btn-primary w-full">Sign up</button>
      </form>
    </Shell>
  );
}
