import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function QuotationList() {
  const [entries, setEntries] = useState(10);
  const [search, setSearch] = useState('');

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans">
      <div className="bg-white rounded border border-gray-300 p-6 shadow-sm max-w-6xl mx-auto space-y-4">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-2 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">
            Quotation List <span className="text-xs text-gray-500 font-normal">View/Search Sold Items</span>
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-[11px] text-gray-500">Home &gt; Quotation List</div>
            <Link
              to="/quotations/add"
              className="bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3 py-1.5 rounded font-medium text-xs flex items-center gap-1 shadow-sm"
            >
              + Create Quotation
            </Link>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">From Date</label>
            <input 
              type="date" 
              className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500" 
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">To Date</label>
            <input 
              type="date" 
              className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500" 
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Users</label>
            <select className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500">
              <option value="All">All</option>
            </select>
          </div>
        </div>

        {/* Table Controls */}
        <div className="flex flex-wrap justify-between items-center gap-2 pt-2">
          <div className="flex items-center gap-1 text-gray-600">
            <span>Show</span>
            <select 
              value={entries}
              onChange={(e) => setEntries(e.target.value)}
              className="border border-gray-300 bg-white text-gray-800 rounded px-2 py-1 text-xs focus:outline-none"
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
              className="border border-gray-300 bg-white text-gray-900 rounded px-2 py-1 text-xs w-36 focus:outline-none focus:border-sky-500" 
            />
          </div>
        </div>

        {/* Empty Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-300 text-xs">
            <thead>
              <tr className="bg-[#f4f4f4] text-gray-700 font-bold border-b border-gray-300 text-[11px]">
                <th className="p-2 border-r border-gray-300">Quotation Date ⇅</th>
                <th className="p-2 border-r border-gray-300">Expire Date ⇅</th>
                <th className="p-2 border-r border-gray-300">Quotation Code ⇅</th>
                <th className="p-2 border-r border-gray-300">Reference No. ⇅</th>
                <th className="p-2 border-r border-gray-300">Customer Name ⇅</th>
                <th className="p-2 border-r border-gray-300 text-right">Total ⇅</th>
                <th className="p-2 border-r border-gray-300">Created by ⇅</th>
                <th className="p-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="8" className="text-center p-6 text-gray-500 italic border-b border-gray-200">
                  No data available in table
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="bg-[#f4f4f4] font-bold text-gray-800 border-t border-gray-300">
                <td colSpan="5" className="p-2 border-r border-gray-300 text-right">Total</td>
                <td className="p-2 border-r border-gray-300 text-right">0.00</td>
                <td colSpan="2" className="p-2"></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="flex justify-between items-center mt-3 text-[11px] text-gray-600">
          <div>Showing 0 to 0 of 0 entries</div>
          <div className="flex items-center space-x-1">
            <button className="px-2.5 py-1 border border-gray-300 bg-gray-100 text-gray-400 rounded-l cursor-not-allowed">
              Previous
            </button>
            <button className="px-2.5 py-1 border border-gray-300 bg-gray-100 text-gray-400 rounded-r cursor-not-allowed">
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}