import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddQuotation() {
  const navigate = useNavigate();
  const [sendMessage, setSendMessage] = useState(true);

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans">
      <div className="bg-white rounded border border-gray-300 p-6 shadow-sm max-w-6xl mx-auto space-y-6">
        
        {/* Title */}
        <div className="flex justify-between items-center pb-2 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">
            Quotation <span className="text-xs text-gray-500 font-normal">Add/Update Quotation</span>
          </h2>
          <div className="text-[11px] text-gray-500">
            Home &gt; Quotation List &gt; New Quotation &gt; Quotation
          </div>
        </div>

        {/* Header Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Customer Name <span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <input
                type="text"
                placeholder="Search Name/Mobile"
                className="w-full border border-gray-300 bg-white text-gray-900 placeholder-gray-400 rounded-l px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
              />
              <button className="bg-[#00c0ef] text-white px-3 py-1.5 rounded-r hover:bg-[#00acd6] flex items-center justify-center font-bold">
                👤+
              </button>
            </div>
            <p className="text-[11px] text-red-500 font-medium mt-1">Previous Due :0.00</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Quotation Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              defaultValue="2026-08-07"
              className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Expire Date</label>
            <input
              type="date"
              className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Reference No.</label>
            <input
              type="text"
              className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Item Search Bar */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Item name/Barcode/Itemcode"
            className="flex-1 border border-gray-300 bg-white text-gray-900 placeholder-gray-400 rounded px-3 py-2 text-xs focus:outline-none focus:border-sky-500"
          />
          <button className="bg-[#00a65a] text-white px-4 py-1.5 rounded text-lg font-bold hover:bg-[#008d4c]">
            +
          </button>
        </div>

        {/* Item Table Header */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 text-xs">
            <thead>
              <tr className="bg-[#008d4c] text-white font-semibold">
                <th className="p-2 border border-[#00733e] text-left">Item Name</th>
                <th className="p-2 border border-[#00733e] text-center">Quantity</th>
                <th className="p-2 border border-[#00733e] text-right">Unit Price</th>
                <th className="p-2 border border-[#00733e] text-right">Discount(₹)</th>
                <th className="p-2 border border-[#00733e] text-right">Tax Amount</th>
                <th className="p-2 border border-[#00733e] text-center">Tax</th>
                <th className="p-2 border border-[#00733e] text-right">Total Amount</th>
                <th className="p-2 border border-[#00733e] text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="8" className="p-4 text-center text-gray-500 italic border border-gray-200">
                  No items added yet
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Calculation Summary Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="space-y-3">
            <div className="text-xs font-semibold text-gray-700 flex items-center gap-2">
              <span>Quantity</span>
              <span className="text-[#00a65a] font-bold text-sm">0</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Other Charges</label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  defaultValue="0" 
                  className="w-1/2 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500" 
                />
                <select className="w-1/2 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500">
                  <option>-Select-</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Discount on All</label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  defaultValue="0" 
                  className="w-1/2 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500" 
                />
                <select className="w-1/2 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500">
                  <option>Per%</option>
                  <option>Fixed</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Note</label>
              <textarea 
                rows="3" 
                className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
              ></textarea>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="sendMsg"
                checked={sendMessage}
                onChange={(e) => setSendMessage(e.target.checked)}
                className="w-4 h-4 text-[#00a65a] rounded border-gray-300 focus:ring-0"
              />
              <label htmlFor="sendMsg" className="text-xs text-gray-700 font-medium flex items-center gap-1">
                Send Message to Customer <span className="text-xs text-red-500 font-bold">ℹ</span>
              </label>
            </div>
          </div>

          {/* Right Totals Breakdown */}
          <div className="space-y-2 text-right text-xs font-semibold text-gray-700 pt-2">
            <div className="flex justify-between py-1.5 border-b border-gray-200">
              <span>Subtotal</span>
              <span className="text-gray-900">0.00</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-gray-200">
              <span>Other Charges</span>
              <span className="text-gray-900">0.00</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-gray-200">
              <span>Discount on All</span>
              <span className="text-gray-900">0.00</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-gray-200">
              <span className="flex items-center gap-1">
                Round Off <span className="text-xs text-red-500 font-bold">ℹ</span>
              </span>
              <span className="text-gray-900">0.00</span>
            </div>
            <div className="flex justify-between py-2 text-sm font-bold text-gray-900 border-b border-gray-300">
              <span>Grand Total</span>
              <span>0.00</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-3 pt-4 border-t border-gray-200">
          <button className="bg-[#00a65a] hover:bg-[#008d4c] text-white font-medium px-8 py-2 rounded text-xs transition">
            Save
          </button>
          <button
            onClick={() => navigate('/quotations/list')}
            className="bg-[#f39c12] hover:bg-[#e08e0b] text-white font-medium px-8 py-2 rounded text-xs transition"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}