import React from 'react';

export default function Dashboard() {
  const metrics = [
    { label: 'SALES DUE', value: '₹ 22.89K', bg: 'bg-red-500', icon: '📅' },
    { label: 'SALES', value: '₹ 22.89K', bg: 'bg-emerald-500', icon: '📄' },
    { label: 'EXPENSE', value: '₹ 0', bg: 'bg-sky-500', icon: '⛔' },
  ];

  const subMetrics = [
    { label: 'CUSTOMERS', value: '9', bg: 'bg-blue-600', icon: '👥' },
    { label: 'PURCHASES', value: '0', bg: 'bg-teal-600', icon: '💼' },
    { label: 'INVOICES', value: '1', bg: 'bg-blue-500', icon: '🛒' },
  ];

  const recentItems = [
    { id: 1, name: 'RING GAUGE', price: '₹ 1,500.00' },
    { id: 2, name: 'SNAP GAUGE', price: '₹ 1,500.00' },
    { id: 3, name: 'GROOVE GAUGE', price: '₹ 1,500.00' },
    { id: 4, name: 'RING GAUGE', price: '₹ 20.00' },
    { id: 5, name: '575038/F WASHER CNC II OP', price: '₹ 1.50' },
    { id: 6, name: 'F3563 93120', price: '₹ 8.50' },
    { id: 7, name: 'DRUM FRAME ROTATION STOPPER BLOCK', price: '₹ 10.00' },
    { id: 8, name: 'INSERT', price: '₹ 1,500.00' },
    { id: 9, name: 'TCS / 130 CNC PROCESS COMPLETED', price: '₹ 4.50' },
    { id: 10, name: 'TCS - 241 CNC I & II COMPLETED', price: '₹ 6.22' },
  ];

  const trendingItemsLegend = [
    { name: '1106102', color: 'bg-indigo-500' },
    { name: 'WAVE GUIDE', color: 'bg-pink-500' },
    { name: 'SP3I ORIFICE UPR', color: 'bg-emerald-400' },
    { name: '44575202', color: 'bg-lime-400' },
    { name: '444855', color: 'bg-amber-600' },
    { name: '472087', color: 'bg-purple-600' },
    { name: '373159', color: 'bg-purple-400' },
    { name: '1110188', color: 'bg-pink-400' },
    { name: '363115 PL (SAMPLE) RETURN', color: 'bg-teal-500' },
    { name: 'GAUGE', color: 'bg-yellow-500' },
  ];

  const recentInvoices = [
    { id: 1, date: '07-08-2026', invoiceId: 'SVI 26-27/437', customer: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '₹ 22,892.00', status: 'Unpaid', statusBg: 'bg-red-100 text-red-600', createdBy: 'Admin' },
    { id: 2, date: '06-08-2026', invoiceId: 'SVI 26-27/436', customer: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -UNIT 6', total: '₹ 10,030.00', status: 'Unpaid', statusBg: 'bg-red-100 text-red-600', createdBy: 'Admin' },
    { id: 3, date: '06-08-2026', invoiceId: 'SVI 26-27/435', customer: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '₹ 10,854.00', status: 'Partial', statusBg: 'bg-yellow-100 text-yellow-700', createdBy: 'Admin' },
    { id: 4, date: '06-08-2026', invoiceId: 'SVI 26-27/434', customer: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '₹ 11,297.00', status: 'Unpaid', statusBg: 'bg-red-100 text-red-600', createdBy: 'Admin' },
    { id: 5, date: '06-08-2026', invoiceId: 'SVI 26-27/433', customer: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '₹ 11,938.00', status: 'Partial', statusBg: 'bg-yellow-100 text-yellow-700', createdBy: 'Admin' },
    { id: 6, date: '06-08-2026', invoiceId: 'SVI 26-27/432', customer: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -U3', total: '₹ 10,368.00', status: 'Partial', statusBg: 'bg-yellow-100 text-yellow-700', createdBy: 'Admin' },
  ];

  const stockAlerts = [
    { code: 'IT020120', name: 'RING GAUGE', category: 'AutoMobile', brand: '', stock: '0.00' },
    { code: 'IT020111', name: 'TCS - 241 CNC I&II COMPLETED', category: 'AutoMobile', brand: '', stock: '0.00' },
    { code: 'IT020107', name: '574046/C SPACER IDLER GEAR - CNC I OP', category: 'AutoMobile', brand: '', stock: '0.00' },
    { code: 'IT020106', name: 'TW10002', category: 'AutoMobile', brand: '', stock: '0.00' },
    { code: 'IT020103', name: 'CLAW 6002', category: 'AutoMobile', brand: '', stock: '0.00' },
    { code: 'IT020093', name: 'GAUGE', category: 'AutoMobile', brand: '', stock: '0.00' },
    { code: 'IT020092', name: 'H050441300 UPPER SHAFT', category: 'AutoMobile', brand: '', stock: '0.00' },
    { code: 'IT020089', name: 'SPACER CUSH', category: 'AutoMobile', brand: '', stock: '0.00' },
    { code: 'IT020087', name: '471212', category: 'AutoMobile', brand: '', stock: '0.00' },
    { code: 'IT020087', name: '444853', category: 'AutoMobile', brand: '', stock: '0.00' },
  ];

  return (
    <div className="space-y-6 text-gray-700 font-sans p-2">
      
      {/* Top Header & Filter Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-xl font-normal text-gray-700">Dashboard</h1>
        <div className="flex items-center gap-1 bg-cyan-500 p-0.5 rounded text-xs text-white">
          <button className="px-3 py-1 bg-cyan-600 font-medium rounded-sm">Today</button>
          <button className="px-3 py-1 hover:bg-cyan-600 rounded-sm">Weekly</button>
          <button className="px-3 py-1 hover:bg-cyan-600 rounded-sm">Monthly</button>
          <button className="px-3 py-1 hover:bg-cyan-600 rounded-sm">Yearly</button>
          <button className="px-3 py-1 hover:bg-cyan-600 rounded-sm">All</button>
        </div>
      </div>

      {/* Top Row: 3 Colored Value Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((m, idx) => (
          <div key={idx} className={`${m.bg} text-white rounded p-4 flex justify-between items-center shadow-sm`}>
            <div>
              <div className="text-2xl font-bold">{m.value}</div>
              <div className="text-xs uppercase font-medium tracking-wide opacity-90 mt-1">{m.label}</div>
            </div>
            <div className="text-3xl opacity-40">{m.icon}</div>
          </div>
        ))}
      </div>

      {/* Second Row: 3 Count Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {subMetrics.map((sm, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded p-4 flex items-center gap-4 shadow-sm">
            <div className={`${sm.bg} text-white p-3 rounded text-xl flex items-center justify-center w-12 h-12`}>
              {sm.icon}
            </div>
            <div>
              <div className="text-xl font-bold text-gray-800">{sm.value}</div>
              <div className="text-xs text-gray-500 font-semibold uppercase">{sm.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid 1: Bar Chart & Recently Added Items */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Bar Chart Container */}
        <div className="lg:col-span-2 bg-white rounded border border-gray-200 shadow-sm flex flex-col">
          <div className="border-b border-gray-200 px-4 py-3">
            <h2 className="text-sm font-semibold text-gray-600">Purchase, Sales & Expense Bar Chart</h2>
          </div>
          <div className="p-6 flex-1 flex items-center justify-center min-h-[280px]">
            <div className="w-full h-full border-2 border-dashed border-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">
              [ Purchase, Sales & Expense Bar Chart ]
            </div>
          </div>
        </div>

        {/* Right: Recently Added Items Table */}
        <div className="bg-white rounded border border-gray-200 shadow-sm">
          <div className="border-b border-gray-200 px-4 py-3">
            <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Recently Added Items</h2>
          </div>
          <div className="p-2 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 bg-gray-50">
                  <th className="p-2 w-12">Sl.No</th>
                  <th className="p-2">Item Name</th>
                  <th className="p-2 text-right">Item Sales Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="p-2 text-gray-500">{item.id}</td>
                    <td className="p-2 font-medium text-gray-700">{item.name}</td>
                    <td className="p-2 text-right font-medium text-gray-800">{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Main Grid 2: Top 10 Trending Items Chart & Recent Sales Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Top 10 Trending Items */}
        <div className="lg:col-span-1 bg-white rounded border border-gray-200 shadow-sm flex flex-col">
          <div className="border-b border-gray-200 px-4 py-3">
            <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">TOP 10 TRENDING ITEMS</h2>
          </div>
          <div className="p-4 flex flex-col items-center justify-between flex-1">
            {/* Color Tag Badges / Legend */}
            <div className="flex flex-wrap gap-1.5 justify-center mb-4 text-[10px]">
              {trendingItemsLegend.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1 bg-gray-50 border border-gray-200 px-1.5 py-0.5 rounded">
                  <span className={`w-2 h-2 rounded-full ${item.color}`}></span>
                  <span className="text-gray-600 font-medium">{item.name}</span>
                </div>
              ))}
            </div>

            {/* Donut Chart Display Placeholder */}
            <div className="w-40 h-40 rounded-full border-8 border-indigo-400 border-t-pink-500 border-r-emerald-400 border-b-amber-500 flex items-center justify-center relative my-2">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-inner">
                <span className="text-[10px] text-gray-400 font-semibold">Trending</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Recent Sales Invoices Table */}
        <div className="lg:col-span-2 bg-white rounded border border-gray-200 shadow-sm">
          <div className="border-b border-gray-200 px-4 py-3">
            <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">RECENT SALES INVOICES</h2>
          </div>
          <div className="p-2 overflow-x-auto">
            <table className="w-full text-xs text-left min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 bg-gray-50">
                  <th className="p-2">Sl.No</th>
                  <th className="p-2">Date</th>
                  <th className="p-2">Invoice ID</th>
                  <th className="p-2">Customer</th>
                  <th className="p-2 text-right">Total</th>
                  <th className="p-2 text-center">Status</th>
                  <th className="p-2 text-center">Created by</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50">
                    <td className="p-2 text-gray-500">{inv.id}</td>
                    <td className="p-2 whitespace-nowrap text-gray-600">{inv.date}</td>
                    <td className="p-2 font-mono font-medium text-blue-600">{inv.invoiceId}</td>
                    <td className="p-2 font-medium text-gray-700">{inv.customer}</td>
                    <td className="p-2 text-right font-medium text-gray-800 whitespace-nowrap">{inv.total}</td>
                    <td className="p-2 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${inv.statusBg}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="p-2 text-center text-gray-500">{inv.createdBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Bottom Section: Stock Alert Table */}
      <div className="bg-white rounded border border-gray-200 shadow-sm">
        <div className="border-b border-gray-200 px-4 py-3">
          <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Stock Alert</h2>
        </div>
        
        <div className="p-4 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span>Show</span>
              <select className="border border-gray-300 rounded px-2 py-1 focus:outline-none">
                <option>10</option>
                <option>25</option>
                <option>50</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              <button className="bg-cyan-500 text-white px-3 py-1 rounded text-xs hover:bg-cyan-600">Copy</button>
              <button className="bg-cyan-500 text-white px-3 py-1 rounded text-xs hover:bg-cyan-600">Excel</button>
              <button className="bg-cyan-500 text-white px-3 py-1 rounded text-xs hover:bg-cyan-600">PDF</button>
              <button className="bg-cyan-500 text-white px-3 py-1 rounded text-xs hover:bg-cyan-600">Print</button>
              <button className="bg-cyan-500 text-white px-3 py-1 rounded text-xs hover:bg-cyan-600">CSV</button>
              <button className="bg-cyan-500 text-white px-3 py-1 rounded text-xs hover:bg-cyan-600">Columns</button>
            </div>

            <div className="flex items-center gap-2">
              <span>Search:</span>
              <input type="text" className="border border-gray-300 rounded px-2 py-1 focus:outline-none" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left min-w-[700px]">
              <thead>
                <tr className="bg-amber-50 text-gray-700 border-b border-amber-200">
                  <th className="p-2.5">IT Code ⇅</th>
                  <th className="p-2.5">Item Name ⇅</th>
                  <th className="p-2.5">Category Name ⇅</th>
                  <th className="p-2.5">Brand Name ⇅</th>
                  <th className="p-2.5 text-right">Stock ⇅</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stockAlerts.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="p-2.5 font-mono text-gray-500">{row.code}</td>
                    <td className="p-2.5 font-medium text-gray-800">{row.name}</td>
                    <td className="p-2.5 text-gray-600">{row.category}</td>
                    <td className="p-2.5 text-gray-600">{row.brand}</td>
                    <td className="p-2.5 text-right font-medium text-gray-700">{row.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-500 pt-2 border-t border-gray-100">
            <div>Showing 1 to 10 of 61 entries (filtered from 117 total entries)</div>
            <div className="flex items-center space-x-1">
              <button className="px-2.5 py-1 border border-gray-300 rounded hover:bg-gray-100">Previous</button>
              <button className="px-2.5 py-1 bg-blue-600 text-white rounded">1</button>
              <button className="px-2.5 py-1 border border-gray-300 rounded hover:bg-gray-100">2</button>
              <button className="px-2.5 py-1 border border-gray-300 rounded hover:bg-gray-100">3</button>
              <button className="px-2.5 py-1 border border-gray-300 rounded hover:bg-gray-100">4</button>
              <button className="px-2.5 py-1 border border-gray-300 rounded hover:bg-gray-100">5</button>
              <button className="px-2.5 py-1 border border-gray-300 rounded hover:bg-gray-100">Next</button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}