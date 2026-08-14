import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddSale() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    warehouse: 'SRI VAARI INDUSTRIES',
    salesCode: 'SVI 26-27/',
    salesCodeNum: '438',
    salesDate: '2026-08-07',
    dueDate: '',
    searchCompany: '',
    taxFilter: 'All Taxes',
    otherCharges: '0.00',
    otherChargesType: '-Select-',
    note: '',
    paymentAmount: '0.00',
    paymentType: '-Select-',
    account: '-None-'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Sale created successfully!');
    navigate('/sales/list');
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans">
      {/* Header & Breadcrumb */}
      <div className="flex justify-between items-center mb-3">
        <div>
          <h1 className="text-lg font-bold text-gray-800 inline">Sales</h1>
          <span className="text-gray-500 text-xs ml-2">Add/Update Sales</span>
        </div>
        <div className="text-[11px] text-gray-500 flex items-center gap-1">
          <span>🏠 Home</span> &gt; <span>Sales List</span> &gt; <span>New Sales</span> &gt; <span className="text-gray-700 font-semibold">Sales</span>
        </div>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded border border-gray-300 shadow-sm p-5 max-w-5xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Top Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">
                Warehouse<span className="text-red-500">*</span>
              </label>
              <select 
                name="warehouse" 
                value={formData.warehouse} 
                onChange={handleChange} 
                className="w-2/3 border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="SRI VAARI INDUSTRIES">SRI VAARI INDUSTRIES</option>
              </select>
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">
                Sales Code<span className="text-red-500">*</span>
              </label>
              <div className="w-2/3 flex gap-1">
                <input 
                  type="text" 
                  name="salesCode" 
                  value={formData.salesCode} 
                  onChange={handleChange} 
                  className="w-2/3 border border-gray-300 rounded px-2 py-1.5 bg-gray-100 text-gray-700 cursor-not-allowed" 
                  readOnly 
                />
                <input 
                  type="text" 
                  name="salesCodeNum" 
                  value={formData.salesCodeNum} 
                  onChange={handleChange} 
                  className="w-1/3 border border-gray-300 rounded px-2 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
                />
              </div>
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">
                Sales Date<span className="text-red-500">*</span>
              </label>
              <input 
                type="date" 
                name="salesDate" 
                value={formData.salesDate} 
                onChange={handleChange} 
                className="w-2/3 border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
                required 
              />
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Due Date</label>
              <input 
                type="date" 
                name="dueDate" 
                value={formData.dueDate} 
                onChange={handleChange} 
                className="w-2/3 border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
              />
            </div>
          </div>

          {/* Search Item Bar */}
          <div className="flex items-center justify-between border-t border-b border-gray-200 py-3 gap-4">
            <div className="flex items-center gap-2 flex-1">
              <span className="text-gray-500">📋</span>
              <input
                type="text"
                name="searchCompany"
                placeholder="Enter Search by Company Name"
                value={formData.searchCompany}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-1.5 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button type="button" className="bg-gray-100 border border-gray-300 px-3 py-1.5 rounded hover:bg-gray-200 text-gray-700">🔍</button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-500">🍸</span>
              <select 
                name="taxFilter" 
                value={formData.taxFilter} 
                onChange={handleChange} 
                className="border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="All Taxes">All Taxes</option>
              </select>
            </div>
          </div>
          <p className="text-[10px] text-red-500 text-right">* Required for multiple tax rates</p>

          {/* Item Table Header */}
          <div className="overflow-x-auto border border-gray-200 rounded">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#337ab7] text-white font-semibold text-center text-[11px]">
                  <th className="p-2 border border-blue-400">Item Name</th>
                  <th className="p-2 border border-blue-400">Total Qty</th>
                  <th className="p-2 border border-blue-400">Un-Delivered Qty</th>
                  <th className="p-2 border border-blue-400">Delivered Qty</th>
                  <th className="p-2 border border-blue-400">Rejected Qty</th>
                  <th className="p-2 border border-blue-400">Ref DC No</th>
                  <th className="p-2 border border-blue-400">DC No</th>
                  <th className="p-2 border border-blue-400">Tax</th>
                  <th className="p-2 border border-blue-400">Total Amount</th>
                  <th className="p-2 border border-blue-400">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center bg-white">
                  <td colSpan="10" className="p-4 text-gray-400 italic">No items added yet</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Quantity and Calculations Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3">
              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-bold">Quantity</label>
                <span className="w-2/3 text-green-700 font-bold text-sm">0.00</span>
              </div>

              <div className="flex items-center gap-2">
                <label className="w-1/3 text-gray-700 font-medium">Other Charges</label>
                <input 
                  type="text" 
                  name="otherCharges" 
                  value={formData.otherCharges} 
                  onChange={handleChange} 
                  className="w-1/3 border border-gray-300 rounded px-2 py-1.5 text-right bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
                />
                <select 
                  name="otherChargesType" 
                  value={formData.otherChargesType} 
                  onChange={handleChange} 
                  className="w-1/3 border border-gray-300 rounded px-2 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="-Select-">-Select-</option>
                </select>
              </div>

              <div className="flex items-start">
                <label className="w-1/3 text-gray-700 font-medium pt-1">Note</label>
                <textarea 
                  name="note" 
                  rows="3" 
                  value={formData.note} 
                  onChange={handleChange} 
                  className="w-2/3 border border-gray-300 rounded px-2 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                ></textarea>
              </div>
            </div>

            <div className="space-y-2 text-right text-gray-700">
              <div className="flex justify-between border-b border-gray-200 pb-1">
                <span className="font-bold">Subtotal</span>
                <span className="font-bold">0.00</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-1">
                <span className="font-bold">After Tax</span>
                <span className="font-bold">0.00</span>
              </div>
              <div className="flex justify-between border-b border-gray-200 pb-1">
                <span className="font-bold flex items-center gap-1">Round Off <span className="text-red-500 text-[10px]">ℹ</span></span>
                <span className="font-bold">0.00</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="font-bold text-sm">Grand Total</span>
                <span className="font-bold text-sm">0.00</span>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="pt-4 border-t border-gray-200">
            <h3 className="font-bold text-gray-700 mb-3">Payment :</h3>
            <div className="bg-gray-100 border border-gray-200 p-3 rounded grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Amount</label>
                <input 
                  type="text" 
                  name="paymentAmount" 
                  value={formData.paymentAmount} 
                  onChange={handleChange} 
                  className="w-full border border-gray-300 rounded px-2 py-1.5 text-right bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Payment Type</label>
                <select 
                  name="paymentType" 
                  value={formData.paymentType} 
                  onChange={handleChange} 
                  className="w-full border border-gray-300 rounded px-2 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="-Select-">-Select-</option>
                  <option value="Cash">Cash</option>
                  <option value="Bank">Bank</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Account</label>
                <select 
                  name="account" 
                  value={formData.account} 
                  onChange={handleChange} 
                  className="w-full border border-gray-300 rounded px-2 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="-None-">-None-</option>
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 pt-4">
            <button type="submit" className="bg-[#00a65a] hover:bg-[#008d4c] text-white font-medium px-8 py-2 rounded shadow-sm transition">
              Save
            </button>
            <button type="button" onClick={() => navigate('/sales/list')} className="bg-[#f39c12] hover:bg-[#e08e0b] text-white font-medium px-8 py-2 rounded shadow-sm transition">
              Close
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}