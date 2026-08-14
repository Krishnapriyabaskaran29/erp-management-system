import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Sidebar from "./Sidebar";

export default function MainLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (logout) {
      logout();
    }
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100 overflow-hidden font-sans text-sm">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-14 bg-[#0d2238] text-white flex items-center justify-between px-6 border-b border-slate-800 shadow-sm shrink-0">
          <div className="text-xs font-semibold tracking-wider text-slate-300">
            SRI VAARI DASHBOARD
          </div>

          <div className="flex items-center space-x-4">
            <button className="flex items-center gap-1 hover:text-gray-300 text-xs">
              🌐 English
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded text-xs font-medium transition shadow-sm"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="h-8 bg-white border-t border-gray-200 px-4 flex items-center justify-between text-[11px] text-gray-500 shrink-0">
          <span>Copyright © 2026. All rights reserved.</span>
          <span className="font-semibold text-gray-700">SRI VAARI INDUSTRIES v3.0</span>
        </footer>
      </div>
    </div>
  );
}