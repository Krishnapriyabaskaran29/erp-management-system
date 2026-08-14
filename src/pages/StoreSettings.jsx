import React, { useState } from 'react';

// Country & State Datasets
const countriesList = [
  'India', 'United States', 'United Kingdom', 'United Arab Emirates', 
  'Canada', 'Australia', 'Singapore', 'Malaysia', 'Germany', 'Saudi Arabia'
];

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

export default function StoreSettings() {
  const [activeTab, setActiveTab] = useState('Store');
  const [selectedCountry, setSelectedCountry] = useState('India');
  const [selectedState, setSelectedState] = useState('Tamil Nadu');
  const [showSignature, setShowSignature] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [signaturePreview, setSignaturePreview] = useState(null);

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) setLogoPreview(URL.createObjectURL(file));
  };

  const handleSignatureChange = (e) => {
    const file = e.target.files[0];
    if (file) setSignaturePreview(URL.createObjectURL(file));
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs md:text-sm font-sans">
      <div className="bg-white rounded border border-gray-300 p-6 shadow-sm max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-2 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">Store</h2>
          <div className="text-[11px] text-gray-500">
            <span>Home</span> &gt; <span>Store</span>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="flex border-b border-gray-200 text-xs font-semibold text-gray-600">
          {['Store', 'System', 'Sales', 'Prefixes'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-sky-500 text-sky-600 bg-gray-50 font-bold'
                  : 'border-transparent hover:text-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Store' && (
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              
              {/* Left Column */}
              <div className="space-y-4">
                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">
                    Store Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue="ST0002"
                    readOnly
                    className="w-2/3 border border-gray-300 bg-gray-100 text-gray-700 rounded px-3 py-1.5 text-xs focus:outline-none cursor-not-allowed"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">
                    Store Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue="SRI VAARI INDUSTRIES"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">
                    Mobile <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue="9003130837"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    defaultValue="srivaariindus@gmail.com"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">Phone</label>
                  <input
                    type="text"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">GST Number</label>
                  <input
                    type="text"
                    defaultValue="33BAJPV6870R1ZM"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">Tax Number</label>
                  <input
                    type="text"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">PAN Number</label>
                  <input
                    type="text"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">Store Website</label>
                  <input
                    type="text"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">
                    Show Signature on Invoice
                  </label>
                  <div className="w-2/3">
                    <input
                      type="checkbox"
                      checked={showSignature}
                      onChange={(e) => setShowSignature(e.target.checked)}
                      className="w-4 h-4 text-sky-500 rounded border-gray-300 focus:ring-0"
                    />
                  </div>
                </div>

                <div className="flex items-start">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs pt-1">
                    Signature
                  </label>
                  <div className="w-2/3 space-y-2">
                    <input
                      type="file"
                      onChange={handleSignatureChange}
                      className="block w-full text-xs text-gray-600 file:mr-2 file:py-1 file:px-2 file:rounded file:border file:border-gray-300 file:bg-gray-100 hover:file:bg-gray-200"
                    />
                    <p className="text-[10px] text-gray-400">
                      Max Width/Height: 1000px * 1000px & Size: 1024kb
                    </p>
                    <div className="w-40 h-28 border border-gray-300 rounded flex items-center justify-center bg-gray-50 overflow-hidden">
                      {signaturePreview ? (
                        <img
                          src={signaturePreview}
                          alt="Signature Preview"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <p className="text-[10px] text-gray-400">No Image Available</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div className="flex items-start">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs pt-1">
                    Bank Details
                  </label>
                  <textarea
                    rows="3"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  ></textarea>
                </div>

                {/* Dynamic Country Dropdown */}
                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">Country</label>
                  <select
                    value={selectedCountry}
                    onChange={(e) => {
                      setSelectedCountry(e.target.value);
                      if (e.target.value !== 'India') setSelectedState('');
                    }}
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="">-Select Country-</option>
                    {countriesList.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dynamic State Dropdown */}
                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">State</label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="">-Select State-</option>
                    {selectedCountry === 'India' &&
                      indianStates.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue="CHENNAI"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-center">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs">Postcode</label>
                  <input
                    type="text"
                    defaultValue="600080"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="flex items-start">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs pt-1">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows="3"
                    defaultValue="No.69 & 70 Padavattammam Nagar, Industrial Estate, Korattur"
                    className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
                  ></textarea>
                </div>

                <div className="flex items-start">
                  <label className="w-1/3 font-semibold text-gray-700 text-xs pt-1">
                    Store Logo
                  </label>
                  <div className="w-2/3 space-y-2">
                    <input
                      type="file"
                      onChange={handleLogoChange}
                      className="block w-full text-xs text-gray-600 file:mr-2 file:py-1 file:px-2 file:rounded file:border file:border-gray-300 file:bg-gray-100 hover:file:bg-gray-200"
                    />
                    <p className="text-[10px] text-gray-400">
                      Max Width/Height: 1000px * 1000px & Size: 1024kb
                    </p>
                    <div className="w-48 h-48 border border-gray-300 rounded flex items-center justify-center bg-gray-50 overflow-hidden">
                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="Logo Preview"
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="text-center font-bold text-indigo-900 border-4 border-indigo-900 p-4 rounded">
                          <span className="text-2xl block">SVI</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-3 pt-4 border-t border-gray-200">
              <button
                type="submit"
                className="bg-[#00a65a] hover:bg-[#008d4c] text-white font-medium px-8 py-2 rounded text-xs transition"
              >
                Update
              </button>
              <button
                type="button"
                className="bg-[#f39c12] hover:bg-[#e08e0b] text-white font-medium px-8 py-2 rounded text-xs transition"
              >
                Close
              </button>
            </div>
          </form>
        )}

        {activeTab !== 'Store' && (
          <div className="py-12 text-center text-gray-500">
            {activeTab} Settings Configuration Coming Soon...
          </div>
        )}

      </div>
    </div>
  );
}