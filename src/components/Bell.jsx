import { useEffect, useState } from "react";
import { Bell as BellIcon } from "lucide-react";
import { notifApi } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
export default function Bell() {
  const { socket } = useAuth(); const { t } = useLang();
  const [items, setItems] = useState([]); const [open, setOpen] = useState(false);
  const load = () => notifApi.list().then((r) => setItems(r.data.notifications)).catch(() => {});
  useEffect(() => { load(); }, []);
  useEffect(() => {
    if (!socket) return;
    const onNew = (n) => setItems((p) => [n, ...p]);
    socket.on("notification:new", onNew); socket.on("connect", load); // reload after reconnect
    return () => { socket.off("notification:new", onNew); socket.off("connect", load); };
  }, [socket]);
  const unread = items.filter((n) => !n.isRead).length;
  const markRead = async (n) => { await notifApi.read(n._id); setItems((p) => p.map((x) => (x._id === n._id ? { ...x, isRead: true } : x))); };
  const readAll = async () => { await notifApi.readAll(); setItems((p) => p.map((x) => ({ ...x, isRead: true }))); };
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} aria-label={t("notifications")} className="relative rounded-full bg-lavender p-2 text-royal"><BellIcon size={20} />
        {unread > 0 && <span className="absolute -end-1 -top-1 rounded-full bg-coral px-1.5 text-xs font-bold text-white">{unread}</span>}</button>
      {open && (
        <div className="absolute end-0 z-50 mt-2 max-h-96 w-80 overflow-auto card !p-2">
          {unread > 0 && <button onClick={readAll} className="w-full p-2 text-end text-xs font-semibold text-royal">Mark all as read</button>}
          {items.length === 0 && <p className="p-4 text-sm text-slate-500">No notifications yet.</p>}
          {items.map((n) => (<button key={n._id} onClick={() => !n.isRead && markRead(n)} className={`block w-full rounded-2xl p-3 text-start text-sm ${n.isRead ? "text-slate-500" : "bg-lavender/60"}`}><b>{n.title}</b><br />{n.message}</button>))}
        </div>
      )}
    </div>
  );
}
