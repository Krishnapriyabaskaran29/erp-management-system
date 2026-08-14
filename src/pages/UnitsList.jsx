import React, { useState } from 'react';

export default function UnitsList() {
  // Sample Data for Units List
  const [units] = useState([
    { id: 1, name: 'NOS', description: '', status: 'Active' },
    { id: 2, name: 'KG', description: '', status: 'Active' },
    { id: 3, name: 'PCS', description: '', status: 'Active' },
  ]);

  return (
    <div className="p-4 bg-gray-50 min-h-screen text-xs md:text-sm flex flex-col justify-between">
      
      {/* MAIN CONTAINER */}
      <div className="bg-white rounded shadow-sm p-5 border border-gray-200 max-w-7xl mx-auto w-full">
        
        {/* Title & Breadcrumb Header */}
        <div className="flex justify-between items-center mb-4 pb-2 border-b">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-medium text-gray-800">Units List</h2>
            <span className="text-xs text-gray-400">View/Search Units</span>
          </div>
          <div className="text-xs text-gray-500">
            <span>Home</span> &gt; <span>Units List</span>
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
            {/* Export Buttons */}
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

            {/* New Unit Button */}
            <button className="bg-sky-500 hover:bg-sky-600 text-white font-medium px-3 py-1.5 rounded text-xs transition flex items-center gap-1 shadow-sm">
              <span>+</span> New Unit
            </button>
          </div>
        </div>

        {/* Units Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left border border-gray-200">
            <thead>
              <tr className="bg-gray-200 text-gray-700 font-semibold text-xs border-b border-gray-300">
                <th className="p-2.5 border-r border-gray-300 cursor-pointer hover:bg-gray-300 transition w-1/3">
                  Unit Name <span className="text-[10px] text-gray-400">⇅</span>
                </th>
                <th className="p-2.5 border-r border-gray-300 cursor-pointer hover:bg-gray-300 transition w-1/3">
                  Description <span className="text-[10px] text-gray-400">⇅</span>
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
              {units.map((unit) => (
                <tr key={unit.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-2.5 border-r border-gray-200 font-medium">{unit.name}</td>
                  <td className="p-2.5 border-r border-gray-200 text-gray-400">{unit.description || '-'}</td>
                  <td className="p-2.5 border-r border-gray-200">
                    <span className="bg-emerald-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                      {unit.status}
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
          <div>Showing 1 to {units.length} of {units.length} entries</div>
          <div className="flex items-center rounded overflow-hidden border border-gray-300">
            <button className="px-3 py-1 bg-white text-gray-400 border-r border-gray-300 cursor-not-allowed" disabled>
              Previous
            </button>
            <button className="px-3 py-1 bg-sky-500 text-white font-medium">1</button>
            <button className="px-3 py-1 bg-white text-gray-600 hover:bg-gray-100 border-l border-gray-300">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Footer Copyright Text */}
      <div className="flex justify-between items-center text-xs text-gray-500 pt-6 max-w-7xl mx-auto w-full">
        <div>Copyright © 2026 All rights reserved.</div>
        <div className="font-semibold text-gray-700">SRI VAARI INDUSTRIES -v3.0</div>
      </div>

    </div>
  );
}