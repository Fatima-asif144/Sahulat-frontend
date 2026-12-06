import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { bookingApi, serviceApi, providerApi, errMsg } from "../services/api";
import { pkr, SLOTS } from "../utils/i18n";
export default function BookService() {
  const { serviceId } = useParams(); const nav = useNavigate();
  const [service, setService] = useState(null); const [providers, setProviders] = useState([]); const [slots, setSlots] = useState(SLOTS); const [err, setErr] = useState("");
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({ defaultValues: { providerId: "" } });
  const [providerId, date] = [watch("providerId"), watch("scheduledDate")];
  useEffect(() => { serviceApi.get(serviceId).then((r) => { setService(r.data.service); providerApi.list({ category: r.data.service.category }).then((p) => setProviders(p.data.providers)); }).catch((e) => setErr(errMsg(e))); }, [serviceId]);
  useEffect(() => { // only show free slots when a specific provider is chosen
    if (providerId && date) providerApi.slots(providerId, date).then((r) => setSlots(r.data.slots)).catch(() => setSlots([])); else setSlots(SLOTS);
  }, [providerId, date]);
  const submit = async (d) => {
    try { await bookingApi.create({ serviceId, providerId: d.providerId || undefined, scheduledDate: d.scheduledDate, timeSlot: d.timeSlot, notes: d.notes, address: { line: d.line, area: d.area, city: d.city || "Karachi" } }); nav("/bookings"); }
    catch (e) { setErr(errMsg(e)); }
  };
  if (!service) return <p>{err || "Loading…"}</p>;
  return (
    <div className="mx-auto max-w-xl card">
      <h1 className="text-2xl font-extrabold text-royal">{service.name}</h1><p className="mb-5 text-slate-500">{pkr(service.basePrice)} · pay from your wallet after booking</p>
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <label className="block text-sm font-semibold">Provider<select className="input mt-1" {...register("providerId")}><option value="">Any verified provider (first to accept)</option>{providers.map((p) => <option key={p._id} value={p._id}>{p.user?.name} · ★ {p.ratingAvg || "new"}</option>)}</select></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-semibold">Date<input type="date" min={new Date().toISOString().slice(0, 10)} className="input mt-1" {...register("scheduledDate", { required: true })} /></label>
          <label className="text-sm font-semibold">Time<select className="input mt-1" {...register("timeSlot", { required: true })}>{slots.length === 0 && <option value="">No free slots</option>}{slots.map((s) => <option key={s}>{s}</option>)}</select></label>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-semibold">Area<input className="input mt-1" placeholder="Gulshan-e-Iqbal" {...register("area", { required: true })} /></label>
          <label className="text-sm font-semibold">City<input className="input mt-1" defaultValue="Karachi" {...register("city")} /></label>
        </div>
        <label className="block text-sm font-semibold">Full address<textarea rows="2" className="input mt-1" {...register("line", { required: true, minLength: 8 })} />{errors.line && <span className="text-xs text-rose-600">Enter a complete address</span>}</label>
        <label className="block text-sm font-semibold">Notes (optional)<textarea rows="2" maxLength={300} className="input mt-1" {...register("notes")} /></label>
        {err && <p className="text-sm text-rose-600">{err}</p>}<button disabled={isSubmitting} className="btn-coral w-full">Confirm booking</button>
      </form>
    </div>
  );
}
