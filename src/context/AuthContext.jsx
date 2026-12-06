import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../services/api";
import { connectSocket, disconnectSocket } from "../services/socket";
const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [provider, setProvider] = useState(null); // provider profile (providers only)
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const start = (u, token, p = null) => { localStorage.setItem("token", token); setUser(u); setProvider(p); setSocket(connectSocket(token)); };
  const refresh = async () => { const r = await authApi.me(); setUser(r.data.user); setProvider(r.data.provider); };
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return setLoading(false);
    authApi.me().then((r) => start(r.data.user, token, r.data.provider)).catch(() => localStorage.removeItem("token")).finally(() => setLoading(false));
  }, []);
  const afterAuth = async (r) => { localStorage.setItem("token", r.data.token); const me = await authApi.me(); start(me.data.user, r.data.token, me.data.provider); return me.data.user; };
  const login = async (d) => afterAuth(await authApi.login(d));
  const signup = async (d) => afterAuth(await authApi.signup(d));
  const logout = () => { localStorage.removeItem("token"); disconnectSocket(); setSocket(null); setUser(null); setProvider(null); };
  return <AuthContext.Provider value={{ user, provider, loading, socket, login, signup, logout, refresh }}>{children}</AuthContext.Provider>;
}
