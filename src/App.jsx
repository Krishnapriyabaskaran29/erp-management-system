import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import MainLayout from "./layouts/MainLayout";
import LoginPage from "./pages/LoginPage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import Dashboard from "./pages/Dashboard";

// Items / Products
import AddItem from "./pages/AddItem";
import ItemsList from "./pages/ItemsList";
import CategoriesList from "./pages/CategoriesList";

// Customers
import AddCustomer from "./pages/AddCustomer";
import CustomersList from "./pages/CustomersList";
import ImportCustomers from "./pages/ImportCustomers";

// Sales
import AddSale from "./pages/AddSale";
import SalesList from "./pages/SalesList";
import SalesPayments from "./pages/SalesPayments";

// Delivery Challan (DC)
import AddDc from "./pages/AddDc";
import DcList from "./pages/DcList";

// Raw Material / Purchases
import NewPurchase from "./pages/NewPurchase";
import PurchaseList from "./pages/PurchaseList";

// Quotations
import AddQuotation from "./pages/AddQuotation";
import QuotationList from "./pages/QuotationList";

// Settings
import StoreSettings from "./pages/StoreSettings";
import SmtpSettings from "./pages/SmtpSettings";
import TaxList from "./pages/TaxList";
import UnitsList from "./pages/UnitsList";
import PaymentTypes from "./pages/PaymentTypes";
import ChangePassword from "./pages/ChangePassword";

function ProtectedLayout() {
  const { isAdminLoggedIn } = useAuth();
  return isAdminLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing Page Redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected Application Routes */}
          <Route element={<ProtectedLayout />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />

              {/* 1. Items Routes */}
              <Route path="/products/add" element={<AddItem />} />
              <Route path="/products/list" element={<ItemsList />} />
              <Route path="/products/categories" element={<CategoriesList />} />

              {/* 2. Customer Routes */}
              <Route path="/customers/add" element={<AddCustomer />} />
              <Route path="/customers/list" element={<CustomersList />} />
              <Route path="/customers/import" element={<ImportCustomers />} />

              {/* 3. Sales Routes */}
              <Route path="/sales/add" element={<AddSale />} />
              <Route path="/sales/list" element={<SalesList />} />
              <Route path="/sales/payments" element={<SalesPayments />} />

              {/* 4. DC Routes */}
              <Route path="/dc/add" element={<AddDc />} />
              <Route path="/dc/list" element={<DcList />} />

              {/* 5. Raw Material / Purchase Routes */}
              <Route path="/purchase/add" element={<NewPurchase />} />
              <Route path="/purchase/list" element={<PurchaseList />} />

              {/* 6. Quotation Routes */}
              <Route path="/quotations/add" element={<AddQuotation />} />
              <Route path="/quotations/list" element={<QuotationList />} />

              {/* 7. Settings Routes */}
              <Route path="/settings/store" element={<StoreSettings />} />
              <Route path="/settings/smtp" element={<SmtpSettings />} />
              <Route path="/settings/tax" element={<TaxList />} />
              <Route path="/settings/units" element={<UnitsList />} />
              <Route path="/settings/payment-types" element={<PaymentTypes />} />
              <Route path="/settings/change-password" element={<ChangePassword />} />
            </Route>
          </Route>

          {/* Fallback Catch-All */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}