import React, { useState } from 'react';

export default function DataTable({ columns, data, searchPlaceholder = "Search..." }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = data.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 p-3 sm:p-4 space-y-4">
      {/* Top Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-slate-950 text-slate-200 px-4 py-2 text-sm rounded-lg border border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
        />
        <span className="text-xs text-slate-400 text-right sm:text-left">
          Total Records: {filteredData.length}
        </span>
      </div>

      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto -mx-3 sm:mx-0">
        <div className="inline-block min-w-full align-middle">
          <table className="min-w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950 text-slate-400 text-xs uppercase border-b border-slate-800">
              <tr>
                {columns.map((col, idx) => (
                  <th key={idx} className="p-3 whitespace-nowrap font-semibold">
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredData.length > 0 ? (
                filteredData.map((row, rowIdx) => (
                  <tr key={rowIdx} className="hover:bg-slate-800/50 transition-colors">
                    {columns.map((col, colIdx) => (
                      <td key={colIdx} className="p-3 whitespace-nowrap">
                        {col.render ? col.render(row) : row[col.accessor]}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="text-center p-6 text-slate-500">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}