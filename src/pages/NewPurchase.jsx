import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NewPurchase() {
  const navigate = useNavigate();

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans">
      <div className="bg-white rounded-lg shadow p-6 border border-gray-300 max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">
          Purchase <span className="text-sm font-normal text-gray-500">Add/Update Purchase</span>
        </h2>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Supplier Name *</label>
            <input 
              type="text" 
              placeholder="Search Name/Mobile" 
              className="w-full border border-gray-300 bg-white text-gray-900 placeholder-gray-400 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Date *</label>
            <input 
              type="date" 
              defaultValue="2026-08-07" 
              className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">DC Reference No. *</label>
            <input 
              type="text" 
              className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500" 
            />
          </div>
        </div>

        {/* Item Search Bar */}
        <div className="flex gap-2 mb-6">
          <input 
            type="text" 
            placeholder="Item name/Barcode/Itemcode" 
            className="flex-1 border border-gray-300 bg-white text-gray-900 placeholder-gray-400 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500" 
          />
          <button className="bg-emerald-500 text-white px-4 py-2 rounded text-lg font-bold hover:bg-emerald-600">+</button>
        </div>

        {/* Item Table */}
        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-sky-600 text-white">
                <th className="p-2 border border-sky-700">Item Name</th>
                <th className="p-2 border border-sky-700">Quantity</th>
                <th className="p-2 border border-sky-700">Purchase Price(₹)</th>
                <th className="p-2 border border-sky-700">Tax Amount</th>
                <th className="p-2 border border-sky-700">Unit Cost</th>
                <th className="p-2 border border-sky-700">Total Amount</th>
                <th className="p-2 border border-sky-700">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan="7" className="text-center p-4 text-gray-500 italic border border-gray-200">No items added yet</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Totals Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end mb-6">
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Other Charges</label>
              <div className="flex gap-2">
                <input 
                  type="number" 
                  defaultValue="0" 
                  className="w-1/2 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500" 
                />
                <select className="w-1/2 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500">
                  <option>-Select-</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Note</label>
              <textarea 
                rows="2" 
                className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-sky-500"
              ></textarea>
            </div>
          </div>

          <div className="space-y-2 text-right font-medium text-gray-700">
            <div className="flex justify-between py-1 border-b border-gray-200">
              <span>Subtotal</span>
              <span>₹ 0.00</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-200">
              <span>Other Charges</span>
              <span>₹ 0.00</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-200">
              <span>Round Off</span>
              <span>₹ 0.00</span>
            </div>
            <div className="flex justify-between py-2 text-lg font-bold text-gray-900 border-b border-gray-200">
              <span>Grand Total</span>
              <span>₹ 0.00</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 pt-4 border-t border-gray-200">
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-2 rounded shadow-xs">
            Save
          </button>
          <button 
            onClick={() => navigate('/raw-material/list')} 
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-2 rounded shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}