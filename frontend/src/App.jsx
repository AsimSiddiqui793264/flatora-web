import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { bootstrapAuth } from "./features/authSlice.js";
import Layout from "./Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AuthPage from "./Pages/auth/AuthPage.jsx";
import ForgotPassword from "./Pages/auth/ForgotPassword.jsx";
import ResetPassword from "./Pages/auth/ResetPassword.jsx";
import Home from "./Pages/tenant/Home.jsx";
import Requirements from "./Pages/tenant/Requirements.jsx";
import Search from "./Pages/tenant/Search.jsx";
import Booking from "./Pages/tenant/Booking.jsx";
import MyBookings from "./Pages/tenant/MyBookings.jsx";
import BrokerPublicProfile from "./Pages/tenant/BrokerPublicProfile.jsx";
import PropertyDetails from "./Pages/shared/PropertyDetails.jsx";
import Profile from "./Pages/shared/Profile.jsx";
import NotFound from "./Pages/shared/NotFound.jsx";
import Dashboard from "./Pages/broker/Dashboard.jsx";
import MyProperties from "./Pages/broker/MyProperties.jsx";
import PropertyForm from "./Pages/broker/PropertyForm.jsx";
import Requests from "./Pages/broker/Requests.jsx";
import BrokerVerification from "./Pages/admin/BrokerVerification.jsx";
import Welcome from "./Pages/shared/Welcome.jsx";

function RoleHome() {
  const { user, ready } = useSelector((s) => s.auth);
  if (!ready) return <div className="page-loading">Getting Flatora ready…</div>;
  if (!user) return <Welcome />;
  if (user.role === "broker") return <Navigate to="/broker/dashboard" replace />;
  if (user.role === "admin") return <Navigate to="/admin/brokers" replace />;
  return <Home />;
}

export default function App() {
  const dispatch = useDispatch();
  useEffect(() => void dispatch(bootstrapAuth()), [dispatch]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="tenant" />} />
        <Route path="/signup/broker" element={<AuthPage mode="broker" />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/" element={<RoleHome />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route element={<ProtectedRoute roles={["tenant"]} />}>
          <Route path="/requirements/:category" element={<Requirements />} />
          <Route path="/search" element={<Search />} />
          <Route path="/book/:id" element={<Booking />} />
          <Route path="/bookings" element={<MyBookings />} />
          <Route path="/brokers/:id" element={<BrokerPublicProfile />} />
        </Route>
        <Route element={<ProtectedRoute roles={["broker"]} />}>
          <Route path="/broker/dashboard" element={<Dashboard />} />
          <Route path="/broker/properties" element={<MyProperties />} />
          <Route path="/broker/requests" element={<Requests />} />
          <Route path="/broker/add-property" element={<PropertyForm />} />
          <Route path="/broker/edit-property/:id" element={<PropertyForm />} />
        </Route>
        <Route element={<ProtectedRoute roles={["admin"]} />}>
          <Route path="/admin/brokers" element={<BrokerVerification />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
