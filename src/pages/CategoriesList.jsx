import React, { useState } from 'react';

export default function CategoriesList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesCount, setEntriesCount] = useState(10);

  // Sample categories matching screenshot
  const categoriesData = [
    {
      id: 1,
      name: 'AutoMobile',
      description: '',
      status: 'Active'
    }
  ];

  const filteredCategories = categoriesData.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans">
      
      {/* Header Bar */}
      <div className="flex justify-between items-center mb-3">
        <div>
          <h1 className="text-lg font-bold text-gray-800 inline">Categories List</h1>
          <span className="text-gray-500 text-xs ml-2">View/Search Items Category</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-[11px] text-gray-500 flex items-center gap-1">
            <span>🏠 Home</span>
            <span>&gt;</span>
            <span className="text-gray-700 font-semibold">Categories List</span>
          </div>
          <button className="bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3 py-1.5 rounded flex items-center gap-1 font-medium shadow-sm transition-colors">
            <span className="text-sm font-bold">+</span> Create Category
          </button>
        </div>
      </div>

      {/* Main Table Container Box */}
      <div className="bg-white rounded border border-gray-300 shadow-sm p-4">
        
        {/* Title Inside Card */}
        <div className="text-sm font-semibold text-gray-700 mb-3 border-b border-gray-100 pb-2">
          Categories List
        </div>

        {/* Controls Row: Show entries | Export Buttons | Search */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          
          {/* Show Entries */}
          <div className="flex items-center gap-1 text-gray-600">
            <span>Show</span>
            <select
              value={entriesCount}
              onChange={(e) => setEntriesCount(Number(e.target.value))}
              className="border border-gray-300 rounded px-2 py-1 bg-white focus:outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span>entries</span>
          </div>

          {/* Export Action Buttons */}
          <div className="flex items-center space-x-1">
            {['Copy', 'Excel', 'PDF', 'Print', 'CSV', 'Columns'].map((btn) => (
              <button
                key={btn}
                className="bg-[#5bc0de] hover:bg-[#31b0d5] text-white px-2.5 py-1 text-[11px] font-medium transition-colors border-r border-cyan-600 last:border-0"
              >
                {btn}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="flex items-center gap-1">
            <span className="text-gray-600">Search:</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-blue-500 w-40"
            />
          </div>
        </div>

        {/* Categories Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-[#d9edf7] text-gray-700 font-bold border-b border-gray-300">
                <th className="p-2.5 border-r border-gray-200 w-10 text-center">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="p-2.5 border-r border-gray-200">
                  <div className="flex justify-between items-center cursor-pointer">
                    <span>Category Name</span>
                    <span className="text-[10px] text-gray-400">⇅</span>
                  </div>
                </th>
                <th className="p-2.5 border-r border-gray-200">
                  <div className="flex justify-between items-center cursor-pointer">
                    <span>Description</span>
                    <span className="text-[10px] text-gray-400">⇅</span>
                  </div>
                </th>
                <th className="p-2.5 border-r border-gray-200">
                  <div className="flex justify-between items-center cursor-pointer">
                    <span>Status</span>
                    <span className="text-[10px] text-gray-400">⇅</span>
                  </div>
                </th>
                <th className="p-2.5 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[11px]">
              {filteredCategories.length > 0 ? (
                filteredCategories.slice(0, entriesCount).map((category) => (
                  <tr key={category.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-2.5 text-center border-r border-gray-200">
                      <input type="checkbox" className="rounded" />
                    </td>
                    <td className="p-2.5 border-r border-gray-200 font-medium text-gray-800">
                      {category.name}
                    </td>
                    <td className="p-2.5 border-r border-gray-200 text-gray-500">
                      {category.description}
                    </td>
                    <td className="p-2.5 border-r border-gray-200">
                      <span className="bg-[#00a65a] text-white px-2 py-0.5 rounded text-[10px] font-semibold">
                        {category.status}
                      </span>
                    </td>
                    <td className="p-2.5 text-center">
                      <button className="bg-[#337ab7] hover:bg-[#286090] text-white px-2.5 py-1 rounded text-[10px] font-medium flex items-center gap-1 mx-auto">
                        Action <span className="text-[8px]">▼</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    No matching categories found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination Info Footer */}
        <div className="flex justify-between items-center mt-4 text-[11px] text-gray-500">
          <div>
            Showing 1 to {Math.min(filteredCategories.length, entriesCount)} of {filteredCategories.length} entries
          </div>
          <div className="flex items-center space-x-1">
            <button className="px-2.5 py-1 border border-gray-300 bg-gray-100 rounded-l hover:bg-gray-200">
              Previous
            </button>
            <button className="px-2.5 py-1 bg-[#337ab7] text-white font-bold border border-[#337ab7]">
              1
            </button>
            <button className="px-2.5 py-1 border border-gray-300 bg-gray-100 rounded-r hover:bg-gray-200">
              Next
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}