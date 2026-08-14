import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SalesList() {
  const navigate = useNavigate();

  const [customerFilter, setCustomerFilter] = useState('');
  const [userFilter, setUserFilter] = useState('All');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesCount, setEntriesCount] = useState(10);

  const salesData = [
    { salesDate: '07-08-2026', dueDate: '06-10-2026', leftDays: '60 days Left', salesCode: 'SVI 26-27/437', dcRefNo: '992603898', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '22,892.00', paidPayment: '0.00', paymentStatus: 'Unpaid', createdBy: 'admin' },
    { salesDate: '06-08-2026', dueDate: '06-10-2026', leftDays: '60 days Left', salesCode: 'SVI 26-27/436', dcRefNo: '662602776', customerName: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -UNIT6', total: '10,030.00', paidPayment: '0.00', paymentStatus: 'Unpaid', createdBy: 'admin' },
    { salesDate: '06-08-2026', dueDate: '06-10-2026', leftDays: '60 days Left', salesCode: 'SVI 26-27/435', dcRefNo: '992604025', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '10,854.00', paidPayment: '6,250.00', paymentStatus: 'Partial', createdBy: 'admin' },
    { salesDate: '06-08-2026', dueDate: '06-10-2026', leftDays: '60 days Left', salesCode: 'SVI 26-27/434', dcRefNo: '992603898', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '11,297.00', paidPayment: '0.00', paymentStatus: 'Unpaid', createdBy: 'admin' },
    { salesDate: '06-08-2026', dueDate: '06-10-2026', leftDays: '60 days Left', salesCode: 'SVI 26-27/433', dcRefNo: '992603897', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '11,938.00', paidPayment: '1,170.00', paymentStatus: 'Partial', createdBy: 'admin' },
    { salesDate: '05-08-2026', dueDate: '06-10-2026', leftDays: '60 days Left', salesCode: 'SVI 26-27/432', dcRefNo: '332600185', customerName: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -U3', total: '19,388.00', paidPayment: '1,755.00', paymentStatus: 'Partial', createdBy: 'admin' },
    { salesDate: '05-08-2026', dueDate: '05-10-2026', leftDays: '59 days Left', salesCode: 'SVI 26-27/431', dcRefNo: '662602776', customerName: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -UNIT8', total: '6,820.00', paidPayment: '5,625.00', paymentStatus: 'Partial', createdBy: 'admin' },
    { salesDate: '05-08-2026', dueDate: '05-10-2026', leftDays: '59 days Left', salesCode: 'SVI 26-27/430', dcRefNo: '992604025', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '8,498.00', paidPayment: '9,975.00', paymentStatus: 'Paid', createdBy: 'admin' },
    { salesDate: '05-08-2026', dueDate: '05-10-2026', leftDays: '59 days Left', salesCode: 'SVI 26-27/429', dcRefNo: '992603897', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '23,121.00', paidPayment: '2,250.00', paymentStatus: 'Partial', createdBy: 'admin' },
    { salesDate: '04-08-2026', dueDate: '04-10-2026', leftDays: '58 days Left', salesCode: 'SVI 26-27/428', dcRefNo: '992604025', customerName: 'SRIMUKHA PRECISION TECHNOLOGIES(P) LTD U-9', total: '4,248.00', paidPayment: '11,250.00', paymentStatus: 'Paid', createdBy: 'admin' },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Unpaid':
        return <span className="bg-[#d9534f] text-white px-2 py-0.5 rounded text-[10px] font-semibold">Unpaid</span>;
      case 'Partial':
        return <span className="bg-[#f0ad4e] text-white px-2 py-0.5 rounded text-[10px] font-semibold">Partial</span>;
      case 'Paid':
        return <span className="bg-[#5cb85c] text-white px-2 py-0.5 rounded text-[10px] font-semibold">Paid</span>;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans space-y-4">
      
      {/* Header & Breadcrumb */}
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-bold text-gray-800">Sales List</h1>
        <div className="text-[11px] text-gray-500">
          🏠 Home &gt; <span className="text-gray-700 font-semibold">Sales List</span>
        </div>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded border border-gray-200 p-3 shadow-sm flex items-center justify-between border-l-4 border-l-blue-500">
          <div>
            <div className="text-lg font-bold text-gray-800">1225</div>
            <div className="text-[10px] text-gray-500 uppercase font-bold">TOTAL INVOICES</div>
          </div>
          <div className="bg-blue-500 text-white p-2.5 rounded-full text-base">🛍️</div>
        </div>

        <div className="bg-white rounded border border-gray-200 p-3 shadow-sm flex items-center justify-between border-l-4 border-l-cyan-500">
          <div>
            <div className="text-lg font-bold text-gray-800">₹ 29.95M</div>
            <div className="text-[10px] text-gray-500 uppercase font-bold">TOTAL INVOICES AMOUNT</div>
          </div>
          <div className="bg-cyan-500 text-white p-2.5 rounded-full text-base">💲</div>
        </div>

        <div className="bg-white rounded border border-gray-200 p-3 shadow-sm flex items-center justify-between border-l-4 border-l-blue-600">
          <div>
            <div className="text-lg font-bold text-gray-800">₹ 22.10M</div>
            <div className="text-[10px] text-gray-500 uppercase font-bold">TOTAL RECEIVED AMOUNT</div>
          </div>
          <div className="bg-blue-600 text-white p-2.5 rounded-full text-base">💵</div>
        </div>

        <div className="bg-white rounded border border-gray-200 p-3 shadow-sm flex items-center justify-between border-l-4 border-l-cyan-600">
          <div>
            <div className="text-lg font-bold text-gray-800">₹ 7.85M</div>
            <div className="text-[10px] text-gray-500 uppercase font-bold">TOTAL SALES DUE</div>
          </div>
          <div className="bg-cyan-600 text-white p-2.5 rounded-full text-base">⛔</div>
        </div>
      </div>

      {/* Filters Box */}
      <div className="bg-white rounded border border-gray-300 p-4 shadow-sm space-y-3">
        <div className="flex justify-between items-end gap-3 flex-wrap md:flex-nowrap">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 flex-1">
            <div>
              <label className="block text-gray-700 font-medium text-[11px] mb-1">Customers</label>
              <input 
                type="text" 
                placeholder="Search Name/Mobile" 
                value={customerFilter} 
                onChange={(e) => setCustomerFilter(e.target.value)} 
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500" 
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium text-[11px] mb-1">Users</label>
              <select 
                value={userFilter} 
                onChange={(e) => setUserFilter(e.target.value)} 
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="All">All</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium text-[11px] mb-1">From Date</label>
              <input 
                type="date" 
                value={fromDate} 
                onChange={(e) => setFromDate(e.target.value)} 
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium text-[11px] mb-1">To Date</label>
              <input 
                type="date" 
                value={toDate} 
                onChange={(e) => setToDate(e.target.value)} 
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
              />
            </div>
          </div>

          <button 
            onClick={() => navigate('/sales/add')} 
            className="bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3.5 py-1.5 rounded flex items-center gap-1 font-medium shadow-sm h-fit whitespace-nowrap"
          >
            + Create Invoice
          </button>
        </div>

        {/* Table Export Tools & Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1 text-gray-700 font-medium">
            <span>Show</span>
            <select 
              value={entriesCount} 
              onChange={(e) => setEntriesCount(Number(e.target.value))} 
              className="border border-gray-300 rounded px-2 py-1 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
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

        {/* Sales Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-[#d9edf7] text-gray-700 font-bold border-b border-gray-300 text-[11px]">
                <th className="p-2 border-r">Sales Date ⇅</th>
                <th className="p-2 border-r">Due Date ⇅</th>
                <th className="p-2 border-r">Sales Code ⇅</th>
                <th className="p-2 border-r">DC Reference No. ⇅</th>
                <th className="p-2 border-r">Customer Name ⇅</th>
                <th className="p-2 border-r">Total ⇅</th>
                <th className="p-2 border-r">Paid Payment ⇅</th>
                <th className="p-2 border-r">Payment Status ⇅</th>
                <th className="p-2 border-r">Created by ⇅</th>
                <th className="p-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[11px]">
              {salesData.slice(0, entriesCount).map((sale, idx) => (
                <tr key={idx} className="hover:bg-gray-50 bg-white">
                  <td className="p-2 border-r text-gray-700 whitespace-nowrap">{sale.salesDate}</td>
                  <td className="p-2 border-r whitespace-nowrap">
                    <div>{sale.dueDate}</div>
                    <span className="bg-[#00c0ef] text-white px-1.5 py-0.5 rounded text-[9px] font-semibold inline-block mt-0.5">{sale.leftDays}</span>
                  </td>
                  <td className="p-2 border-r font-medium text-gray-800 whitespace-nowrap">{sale.salesCode}</td>
                  <td className="p-2 border-r text-gray-600 whitespace-nowrap">{sale.dcRefNo}</td>
                  <td className="p-2 border-r font-bold text-gray-700">{sale.customerName}</td>
                  <td className="p-2 border-r font-semibold text-gray-800">{sale.total}</td>
                  <td className="p-2 border-r text-gray-700">{sale.paidPayment}</td>
                  <td className="p-2 border-r">{getStatusBadge(sale.paymentStatus)}</td>
                  <td className="p-2 border-r text-gray-600">{sale.createdBy}</td>
                  <td className="p-2 text-center">
                    <button className="bg-[#337ab7] hover:bg-[#286090] text-white px-2.5 py-1 rounded text-[10px]">Action ▼</button>
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-100 font-bold text-gray-800">
                <td colSpan="5" className="p-2 text-right border-r">Total</td>
                <td className="p-2 border-r">129064.00</td>
                <td className="p-2 border-r">41275.00</td>
                <td colSpan="3"></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex justify-between items-center mt-4 text-[11px] text-gray-500">
          <div>Showing 1 to 10 of 1,225 entries</div>
          <div className="flex items-center space-x-1">
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 rounded-l hover:bg-gray-200">Previous</button>
            <button className="px-2.5 py-1 bg-[#337ab7] text-white font-bold border border-[#337ab7]">1</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">2</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">3</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">4</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">5</button>
            <span>...</span>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 hover:bg-gray-200">123</button>
            <button className="px-2 py-1 border border-gray-300 bg-gray-100 rounded-r hover:bg-gray-200">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
}