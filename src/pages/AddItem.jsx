import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddItem() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    itemCode: 'IT020121',
    itemName: '',
    category: 'AutoMobile',
    unit: '',
    hsn: '',
    price: '',
    tax: '',
    afterTax: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updated = { ...formData, [name]: value };

    if (name === 'price' || name === 'tax') {
      const p = parseFloat(name === 'price' ? value : formData.price) || 0;
      const t = parseFloat(name === 'tax' ? value : formData.tax) || 0;
      const total = p + (p * t) / 100;
      updated.afterTax = total ? total.toFixed(2) : '';
    }
    setFormData(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Item Saved Successfully!');
    navigate('/products/list');
  };

  return (
    <div className="p-6 bg-slate-50 min-h-screen text-xs font-sans">
      
      {/* Header & Breadcrumb */}
      <div className="flex justify-between items-center mb-6 border-b border-slate-200 pb-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 inline">Items</h1>
          <span className="text-slate-500 text-xs ml-2">Add/Update Items</span>
        </div>
        <div className="text-xs text-slate-500 flex items-center gap-1">
          <span>🏠 Home</span> &gt; <span>Items List</span> &gt; <span className="text-slate-800 font-semibold">Items</span>
        </div>
      </div>

      {/* Main Form Box */}
      <div className="bg-white rounded-lg border border-slate-300 shadow-sm p-6 max-w-5xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Row 1: Item Code */}
          <div className="w-full md:w-1/3">
            <label className="block text-slate-700 font-semibold mb-1">
              Item Code <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="itemCode"
              value={formData.itemCode}
              onChange={handleChange}
              className="w-full border border-slate-300 rounded-md px-3 py-2 bg-slate-100 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 shadow-sm transition"
              required
            />
          </div>

          {/* Row 2: Name, Category, Unit */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Item Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
                placeholder="Enter item name"
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-slate-800 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 shadow-sm transition"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Category <span className="text-rose-500">*</span>
              </label>
              <div className="flex">
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-l-md px-3 py-2 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm transition"
                >
                  <option value="AutoMobile">AutoMobile</option>
                  <option value="Electronics">Electronics</option>
                </select>
                <button
                  type="button"
                  className="bg-sky-500 hover:bg-sky-600 text-white border border-l-0 border-sky-500 px-3 rounded-r-md font-bold transition"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Unit <span className="text-rose-500">*</span>
              </label>
              <div className="flex">
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-l-md px-3 py-2 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm transition"
                >
                  <option value="">-Select-</option>
                  <option value="PCS">PCS</option>
                  <option value="NOS">NOS</option>
                </select>
                <button
                  type="button"
                  className="bg-sky-500 hover:bg-sky-600 text-white border border-l-0 border-sky-500 px-3 rounded-r-md font-bold transition"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Row 3: HSN */}
          <div className="w-full md:w-1/3">
            <label className="block text-slate-700 font-semibold mb-1">HSN</label>
            <input
              type="text"
              name="hsn"
              value={formData.hsn}
              onChange={handleChange}
              placeholder="Enter HSN code"
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-slate-800 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 shadow-sm transition"
            />
          </div>

          {/* Row 4: Price, Tax, After Tax */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Price <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                placeholder="Price of Item without Tax"
                value={formData.price}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-slate-800 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 shadow-sm transition"
                required
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                Tax <span className="text-rose-500">*</span>
              </label>
              <div className="flex">
                <select
                  name="tax"
                  value={formData.tax}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-l-md px-3 py-2 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm transition"
                >
                  <option value="">-Select-</option>
                  <option value="18">GST 18%</option>
                  <option value="12">GST 12%</option>
                </select>
                <button
                  type="button"
                  className="bg-sky-500 hover:bg-sky-600 text-white border border-l-0 border-sky-500 px-3 rounded-r-md font-bold transition"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">
                After Tax <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="afterTax"
                placeholder="Total Price with Tax Amount"
                value={formData.afterTax}
                readOnly
                className="w-full border border-slate-300 rounded-md px-3 py-2 bg-slate-100 text-slate-600 placeholder-slate-400 cursor-not-allowed shadow-inner"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-center gap-4 pt-6 border-t border-slate-200">
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-2 rounded-md shadow-sm transition"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => navigate('/products/list')}
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-2 rounded-md shadow-sm transition"
            >
              Close
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}