# Sahulat Frontend
1. `cp .env.example .env` — set `VITE_API_URL` (e.g. http://localhost:5000/api) and `VITE_SOCKET_URL` (e.g. http://localhost:5000).
2. `npm install` then `npm run dev` → http://localhost:5173
3. In the backend `.env`, `CLIENT_URL` must contain this frontend's URL (CORS + sockets).

## Deploy (Vercel)
Frontend: import `frontend/` as a Vite project, add the two env vars. `vercel.json` handles React Router refreshes.
Socket.IO does NOT stay connected on Vercel serverless functions. Host the backend (`server.js`) on Render/Railway/Fly
and point both `VITE_API_URL` and `VITE_SOCKET_URL` to it. Vercel can still serve the frontend.
