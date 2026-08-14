import React, { useState } from 'react';

export default function SalesPayments() {
  const [paymentType, setPaymentType] = useState('-Select-');
  const [paymentStatus, setPaymentStatus] = useState('-Select-');
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesCount, setEntriesCount] = useState(10);

  const paymentsData = [
    { code: 'SP/2025/1814', date: '07-08-2026', salesCode: '', customer: 'ANNAI THREAD TOOLS', payment: '40,800.00', type: 'CASH', note: '', createdBy: 'admin' },
    { code: 'SP/2025/1813', date: '07-08-2026', salesCode: '', customer: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', payment: '19,400.00', type: 'CASH', note: '', createdBy: 'admin' },
    { code: 'SP/2025/1812', date: '07-08-2026', salesCode: '', customer: 'ANNAI THREAD TOOLS', payment: '4,550.00', type: 'CASH', note: '', createdBy: 'admin' },
    { code: 'SP/2025/1811', date: '07-08-2026', salesCode: '', customer: 'R.K. INDUSTRIES', payment: '14,400.00', type: 'CASH', note: '', createdBy: 'admin' },
    { code: 'SP/2025/1810', date: '05-08-2026', salesCode: '', customer: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -UNIT6', payment: '8,500.00', type: 'CASH', note: '', createdBy: 'admin' },
    { code: 'SP/2025/1809', date: '05-08-2026', salesCode: '', customer: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', payment: '9,198.00', type: 'CASH', note: '', createdBy: 'admin' },
    { code: 'SP/2025/1808', date: '05-08-2026', salesCode: '', customer: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', payment: '9,574.00', type: 'CASH', note: '', createdBy: 'admin' },
    { code: 'SP/2025/1807', date: '05-08-2026', salesCode: '', customer: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', payment: '10,117.00', type: 'CASH', note: '', createdBy: 'admin' },
    { code: 'SP/2025/1806', date: '05-08-2026', salesCode: '', customer: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -U3', payment: '16,414.00', type: 'CASH', note: '', createdBy: 'admin' },
    { code: 'SP/2025/1805', date: '05-08-2026', salesCode: '', customer: 'ANNAI THREAD TOOLS', payment: '10,500.00', type: 'CASH', note: '', createdBy: 'admin' },
  ];

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-bold text-gray-800">Sales Payments</h1>
        <div className="text-[11px] text-gray-500">
          🏠 Home &gt; <span className="text-gray-700 font-semibold">Sales Payments</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded border border-gray-300 p-4 shadow-sm space-y-4">
        
        {/* Top Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Payment Type</label>
            <select 
              value={paymentType} 
              onChange={(e) => setPaymentType(e.target.value)} 
              className="w-full border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="-Select-" className="bg-white text-gray-900">-Select-</option>
              <option value="CASH" className="bg-white text-gray-900">CASH</option>
              <option value="BANK" className="bg-white text-gray-900">BANK</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Payment Status</label>
            <select 
              value={paymentStatus} 
              onChange={(e) => setPaymentStatus(e.target.value)} 
              className="w-full border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="-Select-" className="bg-white text-gray-900">-Select-</option>
              <option value="Completed" className="bg-white text-gray-900">Completed</option>
              <option value="Pending" className="bg-white text-gray-900">Pending</option>
            </select>
          </div>
        </div>

        {/* Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1 text-gray-700 font-medium">
            <span>Show</span>
            <select 
              value={entriesCount} 
              onChange={(e) => setEntriesCount(Number(e.target.value))} 
              className="border border-gray-300 rounded px-2 py-1 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value={10} className="bg-white text-gray-900">10</option>
              <option value={25} className="bg-white text-gray-900">25</option>
              <option value={50} className="bg-white text-gray-900">50</option>
            </select>
            <span>entries</span>
          </div>

          <div className="flex items-center space-x-1">
            {['Copy', 'Excel', 'PDF', 'Print', 'CSV', 'Columns'].map((btn) => (
              <button key={btn} className="bg-[#5bc0de] hover:bg-[#31b0d5] text-white px-2.5 py-1 text-[11px] font-medium border-r border-cyan-600 last:border-0 shadow-xs">
                {btn}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <span className="text-gray-700 font-medium">Search:</span>
            <input 
              type="text" 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="border border-gray-300 rounded px-2.5 py-1 w-40 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-[#d9edf7] text-gray-700 font-bold border-b border-gray-300 text-[11px]">
                <th className="p-2 border-r">Payment Code ⇅</th>
                <th className="p-2 border-r">Payment Date ⇅</th>
                <th className="p-2 border-r">Sales Code ⇅</th>
                <th className="p-2 border-r">Customer Name ⇅</th>
                <th className="p-2 border-r">Payment ⇅</th>
                <th className="p-2 border-r">Payment Type ⇅</th>
                <th className="p-2 border-r">Payment Note ⇅</th>
                <th className="p-2 border-r">Created by ⇅</th>
                <th className="p-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[11px]">
              {paymentsData.slice(0, entriesCount).map((p, idx) => (
                <tr key={idx} className="hover:bg-gray-50 bg-white">
                  <td className="p-2 border-r text-gray-600 font-mono">{p.code}</td>
                  <td className="p-2 border-r text-gray-700">{p.date}</td>
                  <td className="p-2 border-r text-gray-500">{p.salesCode}</td>
                  <td className="p-2 border-r font-bold text-gray-700">{p.customer}</td>
                  <td className="p-2 border-r font-semibold text-gray-800">{p.payment}</td>
                  <td className="p-2 border-r text-gray-700 font-medium">{p.type}</td>
                  <td className="p-2 border-r text-gray-500">{p.note}</td>
                  <td className="p-2 border-r text-gray-600">{p.createdBy}</td>
                  <td className="p-2 text-center">
                    <button className="bg-[#337ab7] hover:bg-[#286090] text-white px-2.5 py-1 rounded text-[10px]">Action ▼</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="flex justify-between items-center mt-4 text-[11px] text-gray-500">
          <div>Showing 1 to 10 of 1,812 entries</div>
          <div className="flex items-center space-x-1">
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 rounded-l hover:bg-gray-200">Previous</button>
            <button className="px-2.5 py-1 bg-[#337ab7] text-white font-bold border border-[#337ab7]">1</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">2</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">3</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">4</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">5</button>
            <span>...</span>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">182</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 rounded-r hover:bg-gray-200">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
}