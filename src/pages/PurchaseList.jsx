import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function PurchaseList() {
  const [entries, setEntries] = useState(10);
  const [search, setSearch] = useState('');

  const purchases = [
    { id: 1, date: '04-08-2026', code: 'PU/2025/1389', dcRef: '3591', supplier: 'ANNAI THREAD TOOLS', total: 17000.00, totalDc: 1, item: 'PULLEY AXLE - CNC I & II', remainingQty: '1,845.00', status: 'pending' },
    { id: 2, date: '04-08-2026', code: 'PU/2025/1388', dcRef: '3870', supplier: 'R.K. INDUSTRIES', total: 33825.00, totalDc: 2, item: 'RAT00024/E SPACER - CNC I & CNC II', remainingQty: '570.00', status: 'pending' },
    { id: 3, date: '03-08-2026', code: 'PU/2025/1387', dcRef: '1656', supplier: 'THAAI CASTING LIMITED', total: 5450.00, totalDc: 0, item: 'TCS / 039 CNC PROCESS COMPLETED', remainingQty: '1,211.00', status: 'pending' },
    { id: 4, date: '04-08-2026', code: 'PU/2025/1386', dcRef: '3844', supplier: 'R.K. INDUSTRIES', total: 51205.00, totalDc: 3, item: 'RAT00024/E SPACER - CNC I & CNC II', remainingQty: 'Delivered', status: 'delivered' },
    { id: 5, date: '31-07-2026', code: 'PU/2025/1385', dcRef: '3738', supplier: 'R.K. INDUSTRIES', total: 3717.00, totalDc: 1, item: 'RAT00024/E SPACER - CNC I & CNC II', remainingQty: 'Delivered', status: 'delivered' },
  ];

  const grandTotal = purchases.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans space-y-4">
      {/* Top Header Row */}
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-bold text-gray-800">Purchase List</h1>
        <Link 
          to="/purchase/add" 
          className="bg-[#00c0ef] hover:bg-[#00acd6] text-white font-medium px-3 py-1.5 rounded text-xs flex items-center gap-1 shadow-sm"
        >
          + Create Purchase
        </Link>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded border border-gray-300 p-4 shadow-sm space-y-3">
        
        {/* Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 text-gray-600">
            <span>Show</span>
            <select 
              value={entries} 
              onChange={(e) => setEntries(e.target.value)} 
              className="border border-gray-300 rounded px-2 py-1 bg-white text-gray-800 focus:outline-none"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
            <span>entries</span>
          </div>

          <div className="flex items-center space-x-1">
            {['Copy', 'Excel', 'PDF', 'Print', 'CSV', 'Columns'].map((btn) => (
              <button 
                key={btn} 
                className="bg-[#00c0ef] hover:bg-[#00acd6] text-white px-2.5 py-1 text-[11px] font-medium rounded-sm"
              >
                {btn}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 text-gray-600">
            <span>Search:</span>
            <input 
              type="text" 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="border border-gray-300 rounded px-2 py-1 bg-white text-gray-900 w-36 focus:outline-none focus:border-blue-500" 
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-300">
            <thead>
              <tr className="bg-[#f4f4f4] text-gray-700 font-bold border-b border-gray-300 text-[11px]">
                <th className="p-2 border-r border-gray-300">Purchase Date ⇅</th>
                <th className="p-2 border-r border-gray-300">Purchase Code ⇅</th>
                <th className="p-2 border-r border-gray-300">DC Reference No. ⇅</th>
                <th className="p-2 border-r border-gray-300">Supplier Name ⇅</th>
                <th className="p-2 border-r border-gray-300 text-right">Total ⇅</th>
                <th className="p-2 border-r border-gray-300 text-center">Total DC ⇅</th>
                <th className="p-2 border-r border-gray-300">Item Name / Remaining Qty</th>
                <th className="p-2 text-center">Action ⇅</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[11px] text-gray-800">
              {purchases.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="p-2 border-r border-gray-200">{row.date}</td>
                  <td className="p-2 border-r border-gray-200 font-bold text-gray-800">{row.code}</td>
                  <td className="p-2 border-r border-gray-200">{row.dcRef}</td>
                  <td className="p-2 border-r border-gray-200 uppercase font-semibold text-gray-700">{row.supplier}</td>
                  <td className="p-2 border-r border-gray-200 text-right font-medium">
                    {row.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="p-2 border-r border-gray-200 text-center">
                    <span className="bg-[#00a65a] text-white px-2 py-0.5 rounded text-[10px] font-bold">
                      {row.totalDc}
                    </span>
                  </td>
                  <td className="p-2 border-r border-gray-200">
                    <div className="flex justify-between items-center gap-2">
                      <span className="font-semibold text-gray-700">{row.item}</span>
                      {row.status === 'delivered' ? (
                        <span className="bg-[#00a65a] text-white text-[10px] px-2 py-0.5 rounded font-medium">
                          Delivered
                        </span>
                      ) : (
                        <span className="bg-[#dd4b39] text-white text-[10px] px-2 py-0.5 rounded font-bold">
                          {row.remainingQty}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-2 text-center">
                    <button className="bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3 py-1 rounded text-[10px] font-medium">
                      Action
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-[#f4f4f4] font-bold text-gray-800 border-t border-gray-300">
                <td colSpan="4" className="p-2 text-right border-r border-gray-300">TOTAL</td>
                <td className="p-2 text-right border-r border-gray-300">
                  {grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </td>
                <td colSpan="3" className="p-2"></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="flex justify-between items-center mt-3 text-[11px] text-gray-600">
          <div>Showing 1 to 5 of 1,390 entries</div>
          <div className="flex items-center space-x-1">
            <button className="px-2.5 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-l hover:bg-gray-200">Previous</button>
            <button className="px-3 py-1 bg-[#00c0ef] text-white font-bold border border-[#00c0ef]">1</button>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">2</button>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">3</button>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">4</button>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">5</button>
            <span className="px-1">...</span>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">139</button>
            <button className="px-2.5 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-r hover:bg-gray-200">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
}