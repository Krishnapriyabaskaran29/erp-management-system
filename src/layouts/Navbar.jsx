import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Clears admin session
    navigate('/login', { replace: true }); // Redirects to login page
  };

  return (
    <header className="h-14 bg-[#0d2238] text-white flex items-center justify-end px-6 space-x-4 border-b border-slate-800 shadow-sm relative">
      
      {/* Language Selector */}
      <button className="flex items-center gap-1 hover:text-gray-300 text-xs focus:outline-none">
        <span>🌐</span> English
      </button>

      {/* Admin Profile Dropdown Trigger */}
      <div className="relative">
        <div 
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 cursor-pointer hover:opacity-90 select-none"
        >
          <div className="w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-xs">
            A
          </div>
          <span className="text-xs font-medium">admin</span>
          <span className="text-[10px] text-gray-300">▼</span>
        </div>

        {/* Dropdown Menu */}
        {showDropdown && (
          <div className="absolute right-0 mt-2 w-36 bg-white text-gray-800 rounded shadow-md border border-gray-200 overflow-hidden z-50">
            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors flex items-center gap-1.5"
            >
              <span>🚪</span> Logout
            </button>
          </div>
        )}
      </div>

    </header>
  );
}