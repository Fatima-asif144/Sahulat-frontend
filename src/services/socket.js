import { io } from "socket.io-client";
let socket;
export function connectSocket(token) {
  if (socket) socket.disconnect();
  socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", {
    auth: { token }, reconnection: true, reconnectionAttempts: Infinity, reconnectionDelay: 1000, reconnectionDelayMax: 8000,
  });
  return socket;
}
export const disconnectSocket = () => { socket?.disconnect(); socket = null; };
