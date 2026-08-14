import React, { useState } from 'react';

export default function CustomersList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesCount, setEntriesCount] = useState(10);

  const customersData = [
    { id: 'CU0007', name: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -UNIT5', mobile: '+911234567891', email: '', location: '', status: 'Active' },
    { id: 'CU0006', name: 'THAAI CASTING LIMITED', mobile: '', email: 'info@thaaicasting.com', location: '', status: 'Active' },
    { id: 'CU0005', name: 'OHM NAVAGRAGA ENTERPRISES', mobile: '9843311090', email: '', location: '', status: 'Active' },
    { id: 'CU0004', name: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -U3', mobile: '', email: '', location: '', status: 'Active' },
    { id: 'CU0003', name: 'SRI MUKHA PRECISION TECHNOLOGIES (P) LTD -UNIT6', mobile: '', email: '', location: '', status: 'Active' },
    { id: 'CU0002', name: 'R.K. INDUSTRIES', mobile: '+91950018860', email: '', location: '', status: 'Active' },
    { id: 'CU0001', name: 'ANNAI THREAD TOOLS', mobile: '+914442037923', email: 'annaithread.erp@gmail.com', location: '', status: 'Active' },
  ];

  const filteredCustomers = customersData.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans">
      <div className="bg-white rounded border border-gray-300 shadow-sm p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-[#d9edf7] text-gray-700 font-bold border-b border-gray-300">
                <th className="p-2.5 border-r text-center w-8"><input type="checkbox" /></th>
                <th className="p-2.5 border-r">Customer ID ⇅</th>
                <th className="p-2.5 border-r">Customer Name ⇅</th>
                <th className="p-2.5 border-r">Mobile ⇅</th>
                <th className="p-2.5 border-r">Email ⇅</th>
                <th className="p-2.5 border-r">Location ⇅</th>
                <th className="p-2.5 border-r">Status ⇅</th>
                <th className="p-2.5 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[11px]">
              {filteredCustomers.slice(0, entriesCount).map((cust) => (
                <tr key={cust.id} className="hover:bg-gray-50">
                  <td className="p-2.5 text-center border-r"><input type="checkbox" /></td>
                  <td className="p-2.5 border-r text-gray-600 font-mono">{cust.id}</td>
                  <td className="p-2.5 border-r font-bold text-gray-700">{cust.name}</td>
                  <td className="p-2.5 border-r text-gray-600">{cust.mobile}</td>
                  <td className="p-2.5 border-r text-blue-600 hover:underline">{cust.email}</td>
                  <td className="p-2.5 border-r text-gray-500">{cust.location}</td>
                  <td className="p-2.5 border-r">
                    <span className="bg-[#00a65a] text-white px-2 py-0.5 rounded text-[10px] font-semibold">{cust.status}</span>
                  </td>
                  <td className="p-2.5 text-center">
                    <button className="bg-[#337ab7] text-white px-2.5 py-1 rounded text-[10px]">Action ▼</button>
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-100 font-bold">
                <td colSpan="7" className="p-2 text-right border-r">Total</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-4 text-[11px] text-gray-500">
          <div>Showing 1 to {filteredCustomers.length} of {filteredCustomers.length} entries</div>
          <div className="flex items-center space-x-1">
            <button className="px-2.5 py-1 border bg-gray-100 rounded-l">Previous</button>
            <button className="px-2.5 py-1 bg-[#337ab7] text-white font-bold border border-[#337ab7]">1</button>
            <button className="px-2.5 py-1 border bg-gray-100 rounded-r">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}