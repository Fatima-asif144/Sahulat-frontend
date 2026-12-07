import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Services from "./pages/Services";
import { Login, Signup } from "./pages/Auth";
import BookService from "./pages/BookService";
import MyBookings from "./pages/MyBookings";
import Wallet from "./pages/Wallet";
import ProviderDashboard from "./pages/ProviderDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Track from "./pages/Track";
import BookingDetail from "./pages/BookingDetail";
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Services />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/track/:no?" element={<Track />} />
        <Route path="/book/:serviceId" element={<ProtectedRoute roles={["customer"]}><BookService /></ProtectedRoute>} />
        <Route path="/bookings" element={<ProtectedRoute roles={["customer"]}><MyBookings /></ProtectedRoute>} />
        <Route path="/bookings/:id" element={<ProtectedRoute roles={["customer"]}><BookingDetail /></ProtectedRoute>} />
        <Route path="/wallet" element={<ProtectedRoute roles={["customer"]}><Wallet /></ProtectedRoute>} />
        <Route path="/provider" element={<ProtectedRoute roles={["provider"]}><ProviderDashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
        <Route path="*" element={<p className="py-20 text-center">Page not found.</p>} />
      </Route>
    </Routes>
  );
}
