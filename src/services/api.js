// Matches the Sahulat backend routes exactly.
import axios from "axios";
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api" });
api.interceptors.request.use((cfg) => { const t = localStorage.getItem("token"); if (t) cfg.headers.Authorization = `Bearer ${t}`; return cfg; });
export const errMsg = (e) => e.response?.data?.message || e.message || "Something went wrong";
export const newKey = () => crypto.randomUUID(); // Idempotency-Key for payments/top-ups

export async function download(path, filename) {
  const r = await api.get(path, { responseType: "blob" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(r.data); a.download = filename; a.click(); URL.revokeObjectURL(a.href);
}
export const authApi = { login: (d) => api.post("/auth/login", d), signup: (d) => api.post("/auth/signup", d), me: () => api.get("/auth/me") };
export const serviceApi = { list: (params) => api.get("/services", { params }), get: (id) => api.get(`/services/${id}`) };
export const providerApi = {
  list: (params) => api.get("/providers", { params }), slots: (id, date) => api.get(`/providers/${id}/slots`, { params: { date } }),
  dashboard: () => api.get("/providers/me/dashboard"),
  uploadDocs: (formData) => api.post("/providers/me/documents", formData),
  getAvailability: () => api.get("/providers/me/availability"), saveAvailability: (d) => api.put("/providers/me/availability", d),
};
export const bookingApi = {
  create: (d) => api.post("/bookings", d), mine: () => api.get("/bookings"), open: () => api.get("/bookings/open"),
  setStatus: (id, status) => api.patch(`/bookings/${id}/status`, { status }),
  review: (d) => api.post("/reviews", d),
};
export const walletApi = {
  get: () => api.get("/payments/wallet"),
  topup: (amount) => api.post("/payments/wallet/topup", { amount }, { headers: { "Idempotency-Key": newKey() } }),
  pay: (bookingId, key) => api.post("/payments/pay", { bookingId }, { headers: { "Idempotency-Key": key } }),
  receipt: (bookingId) => api.get(`/payments/receipt/${bookingId}`),
};
export const notifApi = { list: () => api.get("/notifications"), read: (id) => api.patch(`/notifications/${id}/read`), readAll: () => api.patch("/notifications/read-all") };
export const publicApi = { track: (no) => api.get(`/public/track/${no}`), ask: (question) => api.post("/public/assistant", { question }) };
export const adminApi = {
  stats: () => api.get("/admin/stats"), providers: (status) => api.get("/admin/providers", { params: { status } }),
  review: (id, action, reason) => api.patch(`/admin/providers/${id}/review`, { action, reason }),
  users: (params) => api.get("/admin/users", { params }), toggleUser: (id) => api.patch(`/admin/users/${id}/toggle`), payments: () => api.get("/admin/payments"),
};
export default api;
