import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ItemsList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesCount, setEntriesCount] = useState(10);

  const itemsData = [
    { id: 1, code: 'IT020120', name: 'RING GAUGE', hsn: '', category: 'AutoMobile', itemType: '[ITEM]', unit: 'NOS', stock: '0.00', price: '1,500.00', tax: 'GST 18%', taxPercent: '(18.00%)', status: 'Active' },
    { id: 2, code: 'IT020119', name: 'SNAP GAUGE', hsn: '', category: 'AutoMobile', itemType: '[ITEM]', unit: 'NOS', stock: '2.00', price: '1,500.00', tax: 'GST 18%', taxPercent: '(18.00%)', status: 'Active' },
    { id: 3, code: 'IT020118', name: 'GROOVE GAUGE', hsn: '', category: 'AutoMobile', itemType: '[ITEM]', unit: 'NOS', stock: '10.00', price: '1,500.00', tax: 'GST 18%', taxPercent: '(18.00%)', status: 'Active' },
    { id: 4, code: 'IT020117', name: 'RING GAUGE', hsn: '', category: 'AutoMobile', itemType: '[ITEM]', unit: 'NOS', stock: '11.00', price: '20.00', tax: 'GST 18%', taxPercent: '(18.00%)', status: 'Active' },
    { id: 5, code: 'IT020116', name: '575038/F WASHER CNC II OP', hsn: '', category: 'AutoMobile', itemType: '[ITEM]', unit: 'NOS', stock: '10093.00', price: '1.50', tax: 'GST 18%', taxPercent: '(18.00%)', status: 'Active' },
  ];

  const filteredItems = itemsData.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs font-sans">
      <div className="flex justify-between items-center mb-3">
        <h1 className="text-lg font-bold text-gray-800">Items List</h1>
        <div className="flex items-center gap-4">
          <div className="text-[11px] text-gray-500 flex items-center gap-1">
            <span>🏠 Home</span>
            <span>&gt;</span>
            <span className="text-gray-700 font-semibold">Items List</span>
          </div>
          <button 
            onClick={() => navigate('/products/add')}
            className="bg-[#00c0ef] hover:bg-[#00acd6] text-white px-3 py-1.5 rounded flex items-center gap-1 font-medium shadow-sm"
          >
            <span className="text-sm font-bold">+</span> Create Item
          </button>
        </div>
      </div>

      <div className="bg-white rounded border border-gray-300 shadow-sm p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-1 text-gray-600">
            <span>Show</span>
            <select value={entriesCount} onChange={(e) => setEntriesCount(Number(e.target.value))} className="border rounded px-2 py-1 bg-white">
              <option value={10}>10</option>
              <option value={25}>25</option>
            </select>
            <span>entries</span>
          </div>

          <div className="flex items-center space-x-1">
            {['Copy', 'Excel', 'PDF', 'Print', 'CSV', 'Columns'].map((btn) => (
              <button key={btn} className="bg-[#5bc0de] text-white px-2.5 py-1 text-[11px] font-medium border-r border-cyan-600">
                {btn}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <span className="text-gray-600">Search:</span>
            <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="border rounded px-2 py-1 w-40" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-[#d9edf7] text-gray-700 font-bold border-b border-gray-300">
                <th className="p-2 border-r text-center"><input type="checkbox" /></th>
                <th className="p-2 border-r text-center">Image</th>
                <th className="p-2 border-r">Item Code ⇅</th>
                <th className="p-2 border-r">Item Name ⇅</th>
                <th className="p-2 border-r">Category/ Item Type ⇅</th>
                <th className="p-2 border-r">Unit ⇅</th>
                <th className="p-2 border-r">Stock ⇅</th>
                <th className="p-2 border-r">Sales Price ⇅</th>
                <th className="p-2 border-r">Tax ⇅</th>
                <th className="p-2 border-r">Status</th>
                <th className="p-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[11px]">
              {filteredItems.slice(0, entriesCount).map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="p-2 text-center border-r"><input type="checkbox" /></td>
                  <td className="p-2 text-center border-r"><div className="w-7 h-7 border border-gray-300 bg-gray-50 flex items-center justify-center mx-auto text-gray-400">🖼️</div></td>
                  <td className="p-2 border-r text-gray-600 font-mono">{item.code}</td>
                  <td className="p-2 border-r"><div className="font-bold text-[#337ab7] cursor-pointer">{item.name}</div></td>
                  <td className="p-2 border-r"><div>{item.category}</div><div className="text-[#f39c12] text-[10px]">{item.itemType}</div></td>
                  <td className="p-2 border-r text-gray-600">{item.unit}</td>
                  <td className="p-2 border-r font-medium">{item.stock} 📑</td>
                  <td className="p-2 border-r text-gray-700 font-medium">{item.price}</td>
                  <td className="p-2 border-r"><div>{item.tax}</div><div className="text-[10px] text-gray-500">{item.taxPercent}</div></td>
                  <td className="p-2 border-r"><span className="bg-[#00a65a] text-white px-2 py-0.5 rounded text-[10px]">{item.status}</span></td>
                  <td className="p-2 text-center"><button className="bg-[#337ab7] text-white px-2 py-1 rounded text-[10px]">Action ▼</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}