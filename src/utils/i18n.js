export const dict = {
  en: { services: "Services", bookings: "My bookings", wallet: "Wallet", login: "Log in", signup: "Sign up", logout: "Log out",
    book: "Book now", search: "Search services", demo: "Demo Payment Only — No Real Money Is Charged.", dashboard: "Dashboard",
    pay: "Pay from wallet", cancel: "Cancel booking", verified: "Verified", notifications: "Notifications" },
  ur: { services: "خدمات", bookings: "میری بکنگز", wallet: "والیٹ", login: "لاگ ان", signup: "سائن اپ", logout: "لاگ آؤٹ",
    book: "ابھی بک کریں", search: "خدمات تلاش کریں", demo: "صرف ڈیمو ادائیگی — کوئی حقیقی رقم نہیں کاٹی جاتی۔", dashboard: "ڈیش بورڈ",
    pay: "والیٹ سے ادا کریں", cancel: "بکنگ منسوخ کریں", verified: "تصدیق شدہ", notifications: "اطلاعات" },
};
// Status values are exactly what the backend stores
export const STATUSES = ["requested", "accepted", "on_the_way", "in_progress", "completed"];
export const statusLabel = (s) => ({ requested: "Requested", accepted: "Accepted", on_the_way: "On the way", in_progress: "In Progress", completed: "Completed", cancelled: "Cancelled" }[s] || s);
export const NEXT_STATUS = { accepted: "on_the_way", on_the_way: "in_progress", in_progress: "completed" };
export const statusColor = { requested: "bg-amber-100 text-amber-800", accepted: "bg-blue-100 text-blue-800", on_the_way: "bg-amber-100 text-amber-800",
  in_progress: "bg-fuchsia-100 text-fuchsia-800", completed: "bg-emerald-100 text-emerald-800", cancelled: "bg-rose-100 text-rose-700" };
export const SLOTS = Array.from({ length: 13 }, (_, i) => `${String(i + 8).padStart(2, "0")}:00`);
export const pkr = (n) => `PKR ${Number(n || 0).toLocaleString()}`;
export const fmtDate = (d) => new Date(d).toLocaleString("en-PK", { dateStyle: "medium", timeStyle: "short" });
