import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddCustomer() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('addEdit');
  const [sameAsBilling, setSameAsBilling] = useState(false);

  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    gstNumber: '',
    mobile: '',
    phone: '',
    taxNumber: '',
    attachment: null,
    country: '',
    state: '',
    city: '',
    postcode: '',
    address: '',
    locationLink: '',
    shipCountry: '',
    shipState: '',
    shipCity: '',
    shipPostcode: '',
    shipAddress: '',
    shipLocationLink: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyAddress = (e) => {
    const checked = e.target.checked;
    setSameAsBilling(checked);
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        shipCountry: prev.country,
        shipState: prev.state,
        shipCity: prev.city,
        shipPostcode: prev.postcode,
        shipAddress: prev.address,
        shipLocationLink: prev.locationLink
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Customer Saved Successfully!');
    navigate('/customers/list');
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans">
      {/* Page Title & Breadcrumb */}
      <div className="flex justify-between items-center mb-3">
        <div>
          <h1 className="text-lg font-bold text-gray-800 inline">Customers</h1>
          <span className="text-gray-500 text-xs ml-2">Enter User Information</span>
        </div>
        <div className="text-[11px] text-gray-500 flex items-center gap-1">
          <span>🏠 Home</span> &gt; <span>View Users</span> &gt; <span className="text-gray-700 font-semibold">Customers</span>
        </div>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded border border-gray-300 shadow-sm p-5 max-w-5xl">
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-5">
          <button
            type="button"
            onClick={() => setActiveTab('addEdit')}
            className={`px-4 py-2 font-medium text-xs rounded-t flex items-center gap-1 border-t-2 ${
              activeTab === 'addEdit'
                ? 'border-red-500 bg-white text-gray-800 font-bold border-l border-r'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            ✏️ Add/Edit
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('advanced')}
            className={`px-4 py-2 font-medium text-xs rounded-t flex items-center gap-1 border-t-2 ${
              activeTab === 'advanced'
                ? 'border-red-500 bg-white text-gray-800 font-bold border-l border-r'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            ⚙️ Advanced
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Main Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">
                Customer Name<span className="text-red-500">*</span>
              </label>
              <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 focus:outline-none focus:border-blue-500" required />
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Mobile</label>
              <input type="text" name="mobile" placeholder="+1234567890" value={formData.mobile} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 focus:outline-none focus:border-blue-500" />
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 focus:outline-none focus:border-blue-500" />
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Phone</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 focus:outline-none focus:border-blue-500" />
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">GST Number</label>
              <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 focus:outline-none focus:border-blue-500" />
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">TAX Number</label>
              <input type="text" name="taxNumber" value={formData.taxNumber} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 focus:outline-none focus:border-blue-500" />
            </div>

            <div className="flex items-center">
              <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Attachment</label>
              <div className="w-2/3 space-y-1">
                <input type="file" className="text-xs text-gray-500" />
                <div className="text-[10px] text-green-600">Size: 2MB</div>
                <button type="button" className="bg-[#00a65a] text-white text-[10px] px-2 py-0.5 rounded">Click to view</button>
              </div>
            </div>
          </div>

          {/* Address Details Header */}
          <div className="pt-4 border-t border-gray-200">
            <h2 className="text-xs font-bold text-green-800 uppercase flex items-center gap-1 mb-3">
              📍 Address Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Country</label>
                <select name="country" value={formData.country} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 bg-white">
                  <option value="">-Select-</option>
                  <option value="India">India</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">State</label>
                <select name="state" value={formData.state} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 bg-white">
                  <option value="">Select State</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">City</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1" />
              </div>

              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Postcode</label>
                <input type="text" name="postcode" value={formData.postcode} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1" />
              </div>

              <div className="flex items-start">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4 pt-1">Address</label>
                <textarea name="address" rows="2" value={formData.address} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1"></textarea>
              </div>

              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Location Link</label>
                <input type="text" name="locationLink" value={formData.locationLink} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1" />
              </div>
            </div>
          </div>

          {/* Shipping Address Header */}
          <div className="pt-4 border-t border-gray-200">
            <h2 className="text-xs font-bold text-green-800 uppercase flex items-center gap-1 mb-3">
              🚚 Shipping Address
            </h2>
            <div className="flex items-center mb-3">
              <label className="w-1/6 text-gray-700 font-medium text-right pr-4">Copy Address ?</label>
              <input type="checkbox" checked={sameAsBilling} onChange={handleCopyAddress} className="rounded" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Country</label>
                <select name="shipCountry" value={formData.shipCountry} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 bg-white">
                  <option value="">-Select-</option>
                  <option value="India">India</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">State</label>
                <select name="shipState" value={formData.shipState} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1 bg-white">
                  <option value="">Select State</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">City</label>
                <input type="text" name="shipCity" value={formData.shipCity} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1" />
              </div>

              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Postcode</label>
                <input type="text" name="shipPostcode" value={formData.shipPostcode} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1" />
              </div>

              <div className="flex items-start">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4 pt-1">Address</label>
                <textarea name="shipAddress" rows="2" value={formData.shipAddress} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1"></textarea>
              </div>

              <div className="flex items-center">
                <label className="w-1/3 text-gray-700 font-medium text-right pr-4">Location Link</label>
                <input type="text" name="shipLocationLink" value={formData.shipLocationLink} onChange={handleChange} className="w-2/3 border rounded px-2.5 py-1" />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 pt-6">
            <button type="submit" className="bg-[#00a65a] hover:bg-[#008d4c] text-white font-medium px-8 py-2 rounded">
              Save
            </button>
            <button type="button" onClick={() => navigate('/customers/list')} className="bg-[#f39c12] hover:bg-[#e08e0b] text-white font-medium px-8 py-2 rounded">
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}