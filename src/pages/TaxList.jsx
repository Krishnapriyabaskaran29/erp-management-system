import React, { useState } from 'react';

export default function TaxList() {
  // Sample Data for Tax List Table
  const [taxes] = useState([
    { id: 1, name: 'GST 18%', rate: '18.00', status: 'Active' },
    { id: 2, name: 'TAX', rate: '18.00', status: 'Active' },
    { id: 3, name: 'GST 12%', rate: '12.00', status: 'Active' },
  ]);

  return (
    <div className="p-4 bg-gray-50 min-h-screen text-xs md:text-sm space-y-6">
      
      {/* SECTION 1: TAX LIST */}
      <div className="bg-white rounded shadow-sm p-5 border border-gray-200 max-w-7xl mx-auto">
        
        {/* Title Header */}
        <div className="flex justify-between items-center mb-4 pb-2 border-b">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-medium text-gray-800">Tax List</h2>
            <span className="text-xs text-gray-400">View/Search Tax</span>
          </div>
          <div className="text-xs text-gray-500">
            <span>Home</span> &gt; <span>Tax List</span>
          </div>
        </div>

        {/* Top Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <span>Show</span>
            <select className="border border-gray-300 rounded px-2 py-1 bg-white focus:outline-sky-500">
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
            <span>entries</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Export Action Buttons */}
            <div className="flex items-center rounded overflow-hidden border border-cyan-400">
              {['Copy', 'Excel', 'PDF', 'Print', 'CSV', 'Columns'].map((btn, index) => (
                <button
                  key={btn}
                  className={`bg-cyan-500 hover:bg-cyan-600 text-white px-3 py-1.5 text-xs font-medium transition-colors ${
                    index !== 0 ? 'border-l border-cyan-400' : ''
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="flex items-center gap-1 text-xs">
              <span className="text-gray-600">Search:</span>
              <input
                type="text"
                className="border border-gray-300 rounded px-2 py-1 focus:outline-sky-500 text-xs w-36 md:w-48"
              />
            </div>

            {/* New Tax Button */}
            <button className="bg-sky-500 hover:bg-sky-600 text-white font-medium px-3 py-1.5 rounded text-xs transition flex items-center gap-1 shadow-sm">
              <span>+</span> New Tax
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left border border-gray-200">
            <thead>
              <tr className="bg-gray-200 text-gray-700 font-semibold text-xs border-b border-gray-300">
                <th className="p-2.5 w-10 text-center border-r border-gray-300">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="p-2.5 border-r border-gray-300 cursor-pointer hover:bg-gray-300 transition">
                  Tax Name <span className="text-[10px] text-gray-400">⇅</span>
                </th>
                <th className="p-2.5 border-r border-gray-300 cursor-pointer hover:bg-gray-300 transition">
                  Tax(%) <span className="text-[10px] text-gray-400">⇅</span>
                </th>
                <th className="p-2.5 border-r border-gray-300 cursor-pointer hover:bg-gray-300 transition">
                  Status <span className="text-[10px] text-gray-400">⇅</span>
                </th>
                <th className="p-2.5 text-center cursor-pointer hover:bg-gray-300 transition">
                  Action <span className="text-[10px] text-gray-400">⇅</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700 text-xs">
              {taxes.map((tax) => (
                <tr key={tax.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-2.5 text-center border-r border-gray-200">
                    <input type="checkbox" className="rounded" />
                  </td>
                  <td className="p-2.5 border-r border-gray-200 font-medium">{tax.name}</td>
                  <td className="p-2.5 border-r border-gray-200">{tax.rate}</td>
                  <td className="p-2.5 border-r border-gray-200">
                    <span className="bg-emerald-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                      {tax.status}
                    </span>
                  </td>
                  <td className="p-2.5 text-center">
                    <button className="bg-sky-500 hover:bg-sky-600 text-white text-xs px-2.5 py-1 rounded transition flex items-center gap-1 mx-auto">
                      Action <span className="text-[9px]">▼</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-4 text-xs text-gray-500">
          <div>Showing 1 to {taxes.length} of {taxes.length} entries</div>
          <div className="flex items-center rounded overflow-hidden border border-gray-300">
            <button className="px-3 py-1 bg-white text-gray-400 hover:bg-gray-100 border-r border-gray-300 disabled:cursor-not-allowed" disabled>
              Previous
            </button>
            <button className="px-3 py-1 bg-sky-500 text-white font-medium">1</button>
            <button className="px-3 py-1 bg-white text-gray-600 hover:bg-gray-100 border-l border-gray-300">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2: TAX GROUPS */}
      <div className="bg-white rounded shadow-sm p-5 border border-gray-200 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-4 pb-2 border-b">
          <h2 className="text-lg font-medium text-gray-800">Tax Groups</h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <span>Show</span>
            <select className="border border-gray-300 rounded px-2 py-1 bg-white focus:outline-sky-500">
              <option value="10">10</option>
              <option value="25">25</option>
            </select>
            <span>entries</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded overflow-hidden border border-cyan-400">
              {['Copy', 'Excel', 'PDF', 'Print', 'CSV', 'Columns'].map((btn, index) => (
                <button
                  key={btn}
                  className={`bg-cyan-500 hover:bg-cyan-600 text-white px-3 py-1.5 text-xs font-medium transition-colors ${
                    index !== 0 ? 'border-l border-cyan-400' : ''
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 text-xs">
              <span className="text-gray-600">Search:</span>
              <input
                type="text"
                className="border border-gray-300 rounded px-2 py-1 focus:outline-sky-500 text-xs w-36 md:w-48"
              />
            </div>

            <button className="bg-sky-500 hover:bg-sky-600 text-white font-medium px-3 py-1.5 rounded text-xs transition flex items-center gap-1 shadow-sm">
              <span>+</span> New Tax Group
            </button>
          </div>
        </div>

        <div className="py-8 text-center text-gray-400 border border-dashed rounded bg-gray-50 text-xs">
          No Tax Groups Available
        </div>
      </div>

    </div>
  );
}