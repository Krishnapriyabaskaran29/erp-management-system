import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const [openMenus, setOpenMenus] = useState({
    items: true,
    customers: false,
    sales: false,
    dc: false,
    rawMaterial: false,
    quotation: false,
    settings: false,
  });

  const toggleMenu = (menuKey) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey],
    }));
  };

  const isActive = (path) => location.pathname === path;
  const handleLinkClick = () => setIsOpen(false);

  return (
    <>
      {/* MOBILE TOP BAR (Fixed on Mobile View) */}
      <div className="md:hidden w-full bg-slate-950 text-white flex justify-between items-center px-4 py-3 border-b border-slate-800 sticky top-0 z-30 shrink-0">
        <span className="text-base tracking-widest font-bold text-sky-400">SRI VAARI</span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 rounded bg-slate-800 text-slate-300 hover:text-white focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* BACKDROP OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR DRAWER */}
      <aside
        className={`fixed md:static top-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 h-screen flex flex-col font-sans select-none border-r border-slate-800 transition-transform duration-200 ease-in-out shrink-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Drawer Header */}
        <div className="h-14 bg-slate-950 flex items-center justify-between px-4 font-bold text-white tracking-wider border-b border-slate-800 shrink-0">
          <span className="text-base tracking-widest font-semibold text-sky-400">SRI VAARI</span>
          <div className="flex items-center gap-2">
            <button className="bg-sky-500 hover:bg-sky-600 text-white w-6 h-6 rounded flex items-center justify-center font-bold text-xs shadow-sm transition">
              +
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="md:hidden text-slate-400 hover:text-white p-1"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 py-3 text-xs space-y-1 overflow-y-auto">
          <Link
            to="/dashboard"
            onClick={handleLinkClick}
            className={`flex items-center gap-3 px-4 py-2.5 transition-all ${
              isActive('/dashboard')
                ? 'bg-slate-800 text-sky-400 font-semibold border-l-4 border-sky-400'
                : 'hover:bg-slate-800/60 text-slate-300 hover:text-white'
            }`}
          >
            <span className="text-sm">📊</span>
            <span>Dashboard</span>
          </Link>

          {/* 1. ITEMS */}
          <div>
            <button
              onClick={() => toggleMenu('items')}
              className={`w-full flex items-center justify-between px-4 py-2.5 transition-all ${
                openMenus.items ? 'bg-slate-800/80 text-white font-medium' : 'hover:bg-slate-800/50 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm">📦</span>
                <span>Items</span>
              </div>
              <span className="text-[9px] text-slate-400">{openMenus.items ? '▼' : '▲'}</span>
            </button>

            {openMenus.items && (
              <div className="bg-slate-950/70 py-1 text-slate-400 border-l border-slate-800 ml-4 my-1 space-y-0.5">
                <Link to="/products/add" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>➕</span><span>Add Item</span></Link>
                <Link to="/products/list" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>📄</span><span>Items List</span></Link>
                <Link to="/products/categories" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>📑</span><span>Categories List</span></Link>
              </div>
            )}
          </div>

          {/* 2. CUSTOMERS */}
          <div>
            <button
              onClick={() => toggleMenu('customers')}
              className={`w-full flex items-center justify-between px-4 py-2.5 transition-all ${
                openMenus.customers ? 'bg-slate-800/80 text-white font-medium' : 'hover:bg-slate-800/50 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm">👥</span>
                <span>Customers</span>
              </div>
              <span className="text-[9px] text-slate-400">{openMenus.customers ? '▼' : '▲'}</span>
            </button>

            {openMenus.customers && (
              <div className="bg-slate-950/70 py-1 text-slate-400 border-l border-slate-800 ml-4 my-1 space-y-0.5">
                <Link to="/customers/add" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>➕</span><span>Add Customer</span></Link>
                <Link to="/customers/list" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>📄</span><span>Customer List</span></Link>
                <Link to="/customers/import" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>📥</span><span>Import Customer</span></Link>
              </div>
            )}
          </div>

          {/* 3. SALES */}
          <div>
            <button
              onClick={() => toggleMenu('sales')}
              className={`w-full flex items-center justify-between px-4 py-2.5 transition-all ${
                openMenus.sales ? 'bg-slate-800/80 text-white font-medium' : 'hover:bg-slate-800/50 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm">🛒</span>
                <span>Sales</span>
              </div>
              <span className="text-[9px] text-slate-400">{openMenus.sales ? '▼' : '▲'}</span>
            </button>

            {openMenus.sales && (
              <div className="bg-slate-950/70 py-1 text-slate-400 border-l border-slate-800 ml-4 my-1 space-y-0.5">
                <Link to="/sales/add" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>➕</span><span>Add Sales</span></Link>
                <Link to="/sales/list" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>📄</span><span>Sales List</span></Link>
                <Link to="/sales/payments" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>💳</span><span>Sales Payment</span></Link>
              </div>
            )}
          </div>

          {/* 4. DC */}
          <div>
            <button
              onClick={() => toggleMenu('dc')}
              className={`w-full flex items-center justify-between px-4 py-2.5 transition-all ${
                openMenus.dc ? 'bg-slate-800/80 text-white font-medium' : 'hover:bg-slate-800/50 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm">⚓</span>
                <span>DC</span>
              </div>
              <span className="text-[9px] text-slate-400">{openMenus.dc ? '▼' : '▲'}</span>
            </button>

            {openMenus.dc && (
              <div className="bg-slate-950/70 py-1 text-slate-400 border-l border-slate-800 ml-4 my-1 space-y-0.5">
                <Link to="/dc/add" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>➕</span><span>Add DC</span></Link>
                <Link to="/dc/list" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>📄</span><span>DC List</span></Link>
              </div>
            )}
          </div>

          {/* 5. RAW MATERIAL */}
          <div>
            <button
              onClick={() => toggleMenu('rawMaterial')}
              className={`w-full flex items-center justify-between px-4 py-2.5 transition-all ${
                openMenus.rawMaterial ? 'bg-slate-800/80 text-white font-medium' : 'hover:bg-slate-800/50 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm">🏭</span>
                <span>Raw Material</span>
              </div>
              <span className="text-[9px] text-slate-400">{openMenus.rawMaterial ? '▼' : '▲'}</span>
            </button>

            {openMenus.rawMaterial && (
              <div className="bg-slate-950/70 py-1 text-slate-400 border-l border-slate-800 ml-4 my-1 space-y-0.5">
                <Link to="/purchase/add" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>➕</span><span>New Purchase</span></Link>
                <Link to="/purchase/list" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>📄</span><span>Purchase List</span></Link>
              </div>
            )}
          </div>

          {/* 6. QUOTATION */}
          <div>
            <button
              onClick={() => toggleMenu('quotation')}
              className={`w-full flex items-center justify-between px-4 py-2.5 transition-all ${
                openMenus.quotation ? 'bg-slate-800/80 text-white font-medium' : 'hover:bg-slate-800/50 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm">📋</span>
                <span>Quotation</span>
              </div>
              <span className="text-[9px] text-slate-400">{openMenus.quotation ? '▼' : '▲'}</span>
            </button>

            {openMenus.quotation && (
              <div className="bg-slate-950/70 py-1 text-slate-400 border-l border-slate-800 ml-4 my-1 space-y-0.5">
                <Link to="/quotations/add" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>➕</span><span>New Quotation</span></Link>
                <Link to="/quotations/list" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>📄</span><span>Quotation List</span></Link>
              </div>
            )}
          </div>

          {/* 7. SETTINGS */}
          <div>
            <button
              onClick={() => toggleMenu('settings')}
              className={`w-full flex items-center justify-between px-4 py-2.5 transition-all ${
                openMenus.settings ? 'bg-slate-800/80 text-white font-medium' : 'hover:bg-slate-800/50 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm">⚙️</span>
                <span>Settings</span>
              </div>
              <span className="text-[9px] text-slate-400">{openMenus.settings ? '▼' : '▲'}</span>
            </button>

            {openMenus.settings && (
              <div className="bg-slate-950/70 py-1 text-slate-400 border-l border-slate-800 ml-4 my-1 space-y-0.5">
                <Link to="/settings/store" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>🏬</span><span>Store Settings</span></Link>
                <Link to="/settings/smtp" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>✉️</span><span>SMTP</span></Link>
                <Link to="/settings/tax" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>💵</span><span>Tax List</span></Link>
                <Link to="/settings/units" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>📏</span><span>Units List</span></Link>
                <Link to="/settings/payment-types" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>💳</span><span>Payment Types</span></Link>
                <Link to="/settings/change-password" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>🔒</span><span>Change Password</span></Link>
                <Link to="/settings/database-backup" onClick={handleLinkClick} className="flex items-center gap-3 pl-6 pr-4 py-2 text-[11px] transition hover:text-white"><span>💾</span><span>Database Backup</span></Link>
              </div>
            )}
          </div>
        </nav>
      </aside>
    </>
  );
}