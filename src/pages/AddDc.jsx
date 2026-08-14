import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddDc() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    warehouse: 'SRI VAARI INDUSTRIES',
    dcCodePrefix: 'DC/26-27/',
    dcCodeNum: '780',
    customerName: 'ANNAI THREAD TOOLS',
    dcDate: '2026-08-07',
    searchItem: '',
    statusNote: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Delivery Challan (DC) created successfully!');
    navigate('/dc/list');
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans">
      {/* Header & Breadcrumb */}
      <div className="flex justify-between items-center mb-3">
        <div>
          <h1 className="text-lg font-bold text-gray-800 inline">Add/Update Dc</h1>
        </div>
        <div className="text-[11px] text-gray-500 flex items-center gap-1">
          <span>🏠 Home</span> &gt; <span>Dc List</span> &gt; <span className="text-gray-700 font-semibold">New Dc</span>
        </div>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded border border-gray-300 shadow-sm p-5 max-w-5xl">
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
                <option value="SRI VAARI INDUSTRIES" className="bg-white text-gray-900">SRI VAARI INDUSTRIES</option>
              </select>
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">
                DC Code<span className="text-red-500">*</span>
              </label>
              <div className="w-2/3 flex gap-1">
                <input 
                  type="text" 
                  name="dcCodePrefix" 
                  value={formData.dcCodePrefix} 
                  onChange={handleChange} 
                  className="w-2/3 border border-gray-300 rounded px-2 py-1.5 bg-gray-100 text-gray-700 focus:outline-none" 
                  readOnly 
                />
                <input 
                  type="text" 
                  name="dcCodeNum" 
                  value={formData.dcCodeNum} 
                  onChange={handleChange} 
                  className="w-1/3 border border-gray-300 rounded px-2 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
                />
              </div>
            </div>

            {/* Changed Customer Name from select dropdown to text input */}
            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">
                Customer Name<span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                name="customerName" 
                placeholder="Enter customer name"
                value={formData.customerName} 
                onChange={handleChange} 
                className="w-2/3 border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                required
              />
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">
                Dc Date<span className="text-red-500">*</span>
              </label>
              <input 
                type="date" 
                name="dcDate" 
                value={formData.dcDate} 
                onChange={handleChange} 
                className="w-2/3 border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500" 
                required 
              />
            </div>
          </div>

          {/* Search Item Bar */}
          <div className="flex items-center justify-between border-t border-b border-gray-200 py-3 gap-4 mt-4">
            <div className="flex items-center gap-2 flex-1">
              <span className="text-gray-500">📋</span>
              <input
                type="text"
                name="searchItem"
                placeholder="Item Name / DC"
                value={formData.searchItem}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-3 py-1.5 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button type="button" className="bg-gray-100 border border-gray-300 p-1.5 rounded hover:bg-gray-200 text-gray-700">🔍</button>
            </div>
          </div>

          {/* Item Table Header */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-gray-200">
              <thead>
                <tr className="bg-[#337ab7] text-white font-semibold text-center text-[11px]">
                  <th className="p-2 border border-blue-600">Item Name</th>
                  <th className="p-2 border border-blue-600">Total Qty</th>
                  <th className="p-2 border border-blue-600">Reference DC No</th>
                  <th className="p-2 border border-blue-600">Rejected Qty</th>
                  <th className="p-2 border border-blue-600">Custom price</th>
                  <th className="p-2 border border-blue-600">Delivered Qty</th>
                  <th className="p-2 border border-blue-600">Remaining Qty</th>
                  <th className="p-2 border border-blue-600">Quantity</th>
                  <th className="p-2 border border-blue-600">Unit Price</th>
                  <th className="p-2 border border-blue-600">Tax Amount</th>
                  <th className="p-2 border border-blue-600">Tax</th>
                  <th className="p-2 border border-blue-600">Total Amount</th>
                  <th className="p-2 border border-blue-600">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center bg-white">
                  <td colSpan="13" className="p-4 text-gray-500 italic border border-gray-200">No items added yet</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Calculations & Status Note */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3">
              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-bold">Quantity</label>
                <span className="w-2/3 text-green-700 font-bold text-sm">0.00</span>
              </div>

              <div className="flex items-start">
                <label className="w-1/3 text-gray-700 font-medium pt-1">
                  Status Note<span className="text-red-500">*</span>
                  <div className="text-[10px] text-gray-500 font-normal">(Accept / Rejected)</div>
                </label>
                <textarea
                  name="statusNote"
                  rows="3"
                  value={formData.statusNote}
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
                <span className="font-bold flex items-center gap-1">Round Off <span className="text-blue-500 text-[10px] cursor-pointer">ℹ</span></span>
                <span className="font-bold">0.00</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="font-bold text-sm">Grand Total</span>
                <span className="font-bold text-sm">0.00</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 pt-4 border-t border-gray-200">
            <button type="submit" className="bg-[#00a65a] hover:bg-[#008d4c] text-white font-medium px-8 py-2 rounded shadow-xs">
              Save
            </button>
            <button type="button" onClick={() => navigate('/dc/list')} className="bg-[#f39c12] hover:bg-[#e08e0b] text-white font-medium px-8 py-2 rounded shadow-xs">
              Close
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}