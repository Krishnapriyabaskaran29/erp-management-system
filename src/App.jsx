import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import MainLayout from "./layouts/MainLayout";
import LoginPage from "./pages/LoginPage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Sales from "./pages/Sales";
import DeliveryChallan from "./pages/Dc"; 
import RawMaterial from "./pages/RawMaterial"; 
import Quotations from "./pages/Quotations";
import Settings from "./pages/Settings";

function ProtectedLayout() {
  const { isAdminLoggedIn } = useAuth();
  return isAdminLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing Page: Always sends user directly to Login */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Public Routes (Accessible without logging in) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected Application Routes */}
          <Route element={<ProtectedLayout />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/products/*" element={<Products />} />
              <Route path="/customers/*" element={<Customers />} />
              <Route path="/sales/*" element={<Sales />} />
              <Route path="/dc/*" element={<DeliveryChallan />} />
              <Route path="/purchase/*" element={<RawMaterial />} />
              <Route path="/quotations/*" element={<Quotations />} />
              <Route path="/settings/*" element={<Settings />} />
            </Route>
          </Route>

          {/* Fallback Catch-All */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}