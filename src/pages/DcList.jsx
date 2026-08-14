import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DcList() {
  const navigate = useNavigate();

  const [customerSearch, setCustomerSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesCount, setEntriesCount] = useState(10);

  const dcData = [
    { salesDate: '07-08-2026', dcNo: 'DC/26-27/777', dcRefNo: '3488', customerName: 'ANNAI THREAD TOOLS', total: '4,550.00' },
    { salesDate: '07-08-2026', dcNo: 'DC/26-27/776', dcRefNo: '3870', customerName: 'R.K. INDUSTRIES', total: '14,400.00' },
    { salesDate: '06-08-2026', dcNo: 'DC/26-27/775', dcRefNo: '662602776', customerName: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -UNIT6', total: '8,500.00' },
    { salesDate: '06-08-2026', dcNo: 'DC/26-27/774', dcRefNo: '992604025', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '0.00' },
    { salesDate: '06-08-2026', dcNo: 'DC/26-27/773', dcRefNo: '992604025', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '9,198.00' },
    { salesDate: '06-08-2026', dcNo: 'DC/26-27/772', dcRefNo: '992603898', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '9,574.00' },
    { salesDate: '06-08-2026', dcNo: 'DC/26-27/771', dcRefNo: '992603897', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '0.00' },
    { salesDate: '06-08-2026', dcNo: 'DC/26-27/770', dcRefNo: '992603897', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '10,117.00' },
  ];

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans space-y-3">
      {/* Page Title & Breadcrumb */}
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-bold text-gray-800">Dc List</h1>
        <div className="text-[11px] text-gray-500">
          🏠 Home &gt; <span className="text-gray-700 font-semibold">Dc List</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded border border-gray-300 p-4 shadow-sm space-y-3">
        
        {/* Filters and Create Button */}
        <div className="flex justify-between items-end gap-4 border-b pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
            <div>
              <label className="block text-gray-700 font-medium text-[11px] mb-1">Customers</label>
              <input 
                type="text" 
                placeholder="Search Name/Mobile" 
                value={customerSearch} 
                onChange={(e) => setCustomerSearch(e.target.value)} 
                className="w-full border border-gray-300 rounded px-2.5 py-1 text-xs focus:outline-none focus:border-blue-500" 
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium text-[11px] mb-1">From Date</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={fromDate} 
                  onChange={(e) => setFromDate(e.target.value)} 
                  className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-blue-500" 
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-medium text-[11px] mb-1">To Date</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={toDate} 
                  onChange={(e) => setToDate(e.target.value)} 
                  className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-blue-500" 
                />
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/dc/add')} 
            className="bg-[#00c0ef] hover:bg-[#00acd6] text-white font-medium px-4 py-1.5 rounded text-xs flex items-center gap-1 shadow-sm"
          >
            + Create DC
          </button>
        </div>

        {/* Export & Search Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1 text-gray-600">
            <span>Show</span>
            <select 
              value={entriesCount} 
              onChange={(e) => setEntriesCount(Number(e.target.value))} 
              className="border border-gray-300 rounded px-2 py-1 bg-white focus:outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span>entries</span>
          </div>

          <div className="flex items-center space-x-1">
            {['Copy', 'Excel', 'PDF', 'Print', 'CSV', 'Columns'].map((btn) => (
              <button 
                key={btn} 
                className="bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3 py-1 text-[11px] font-medium border-r border-cyan-600 last:border-0 rounded-sm"
              >
                {btn}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <span className="text-gray-600">Search:</span>
            <input 
              type="text" 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="border border-gray-300 rounded px-2 py-1 w-40 focus:outline-none focus:border-blue-500" 
            />
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-[#e4e9ee] text-gray-700 font-bold border-b border-gray-300 text-[11px]">
                <th className="p-2 border-r border-gray-300">Sales Date <span className="text-gray-400">⇅</span></th>
                <th className="p-2 border-r border-gray-300">DC No <span className="text-gray-400">⇅</span></th>
                <th className="p-2 border-r border-gray-300">DC Reference No. <span className="text-gray-400">⇅</span></th>
                <th className="p-2 border-r border-gray-300">Customer Name <span className="text-gray-400">⇅</span></th>
                <th className="p-2 border-r border-gray-300 text-right">Total <span className="text-gray-400">⇅</span></th>
                <th className="p-2 text-center">Action <span className="text-gray-400">⇅</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[11px]">
              {dcData.slice(0, entriesCount).map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="p-2 border-r text-gray-700">{row.salesDate}</td>
                  <td className="p-2 border-r text-gray-700">{row.dcNo}</td>
                  <td className="p-2 border-r text-gray-600">{row.dcRefNo}</td>
                  <td className="p-2 border-r font-medium text-gray-700 uppercase">{row.customerName}</td>
                  <td className="p-2 border-r text-right text-gray-800">{row.total}</td>
                  <td className="p-2 text-center">
                    <button className="bg-[#337ab7] hover:bg-[#286090] text-white px-3 py-1 rounded text-[10px] font-medium">
                      Action ▼
                    </button>
                  </td>
                </tr>
              ))}
              <tr className="bg-[#e4e9ee] font-bold text-gray-800 border-t border-gray-300">
                <td colSpan="4" className="p-2 text-right border-r border-gray-300">Total</td>
                <td className="p-2 text-right border-r border-gray-300">116629.00</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Table Pagination */}
        <div className="flex justify-between items-center mt-3 text-[11px] text-gray-600">
          <div>Showing 1 to {Math.min(entriesCount, dcData.length)} of 1,225 entries</div>
          <div className="flex items-center space-x-1">
            <button className="px-2.5 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-l hover:bg-gray-200">Previous</button>
            <button className="px-3 py-1 bg-[#337ab7] text-white font-bold border border-[#337ab7]">1</button>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">2</button>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">3</button>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">4</button>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">5</button>
            <span className="px-1">...</span>
            <button className="px-3 py-1 border border-gray-300 bg-white hover:bg-gray-100">123</button>
            <button className="px-2.5 py-1 border border-gray-300 bg-gray-100 text-gray-600 rounded-r hover:bg-gray-200">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
}