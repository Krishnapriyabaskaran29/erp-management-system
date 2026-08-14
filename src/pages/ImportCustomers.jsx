import React from 'react';

export default function ImportCustomers() {
  const instructions = [
    { id: 1, name: 'Customer Name', value: 'Required', details: '' },
    { id: 2, name: 'Mobile', value: 'Optional', details: '' },
    { id: 3, name: 'Email', value: 'Optional', details: '' },
    { id: 4, name: 'Phone', value: 'Optional', details: '' },
    { id: 5, name: 'GST Number', value: 'Optional', details: '' },
    { id: 6, name: 'TAX Number', value: 'Optional', details: '' },
    { id: 7, name: 'Previous Due', value: 'Optional', details: '' },
    { id: 8, name: 'Credit Limit', value: 'Optional', details: '-1 for No Limit' },
    { id: 9, name: 'Country Name', value: 'Optional', details: '' },
    { id: 10, name: 'State Name', value: 'Optional', details: '' },
    { id: 11, name: 'Postcode', value: 'Optional', details: '' },
    { id: 12, name: 'Address', value: 'Optional', details: '' },
    { id: 13, name: 'Location Link', value: 'Optional', details: 'Map Link location or URL/Web address link' },
    { id: 14, name: 'Shipping Country Name', value: 'Optional', details: '' },
    { id: 15, name: 'Shipping State Name', value: 'Optional', details: '' },
    { id: 16, name: 'Shipping Postcode', value: 'Optional', details: '' },
    { id: 17, name: 'Shipping Address', value: 'Optional', details: '' },
    { id: 18, name: 'Shipping Location Link', value: 'Optional', details: 'Map Link location or URL/Web address link' },
  ];

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans space-y-4">
      {/* Page Breadcrumb */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold text-gray-800 inline">Import Customers</h1>
          <span className="text-gray-500 text-xs ml-2">Add/Update Brand</span>
        </div>
        <div className="text-[11px] text-gray-500 flex items-center gap-1">
          <span>🏠 Home</span> &gt; <span>Customers List</span> &gt; <span className="text-gray-700 font-semibold">Import Customers</span>
        </div>
      </div>

      {/* Top File Upload Card */}
      <div className="bg-white rounded border border-gray-300 p-5 shadow-sm">
        <h2 className="text-gray-700 font-semibold mb-3">Please Enter Valid Data</h2>
        <div className="flex items-center gap-4 mb-4">
          <label className="font-medium text-gray-700">Import Customers<span className="text-red-500">*</span></label>
          <div>
            <input type="file" accept=".csv" className="border p-1 rounded text-xs" />
            <div className="text-[10px] text-gray-500 mt-0.5">Note: File must be in CSV format.</div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="bg-[#00a65a] text-white px-6 py-1.5 rounded font-medium">Import</button>
          <button className="bg-[#f39c12] text-white px-6 py-1.5 rounded font-medium">Close</button>
        </div>
      </div>

      {/* Instructions Table */}
      <div className="bg-white rounded border border-gray-300 p-5 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-gray-700 font-semibold">Import Instructions</h2>
          <button className="bg-[#00c0ef] text-white px-3 py-1.5 rounded text-xs font-medium">Download Example Format</button>
        </div>

        <table className="w-full text-left border-collapse border border-gray-200 text-xs">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-2 border-r w-12 text-center">#</th>
              <th className="p-2 border-r">Column Name</th>
              <th className="p-2 border-r">Value</th>
              <th className="p-2">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {instructions.map((row) => (
              <tr key={row.id}>
                <td className="p-2 text-center border-r text-gray-500">{row.id}</td>
                <td className="p-2 border-r font-medium text-gray-700">{row.name}</td>
                <td className="p-2 border-r">
                  <span className={`px-2 py-0.5 rounded text-[10px] text-white font-bold ${row.value === 'Required' ? 'bg-[#00a65a]' : 'bg-gray-400'}`}>
                    {row.value}
                  </span>
                </td>
                <td className="p-2 text-gray-500">{row.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}