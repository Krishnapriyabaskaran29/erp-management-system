import React from 'react';

export default function InvoiceRow({ item, index, onQuantityChange, onRemove }) {
  const lineTotal = item.quantity * item.price * (1 + item.tax / 100);

  return (
    <tr className="border-b border-slate-800 hover:bg-slate-800/40 transition-colors">
      <td className="p-3 text-slate-400">{index + 1}</td>
      <td className="p-3">
        <div className="font-medium text-slate-200">{item.name}</div>
        <div className="text-xs text-slate-500">Code: {item.id}</div>
      </td>
      <td className="p-3 text-slate-300">{item.unit}</td>
      <td className="p-3 w-28">
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) => onQuantityChange(index, Number(e.target.value))}
          className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded px-2 py-1 text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </td>
      <td className="p-3 text-right text-slate-300">₹ {item.price.toFixed(2)}</td>
      <td className="p-3 text-right text-slate-400">{item.tax}%</td>
      <td className="p-3 text-right font-bold text-slate-100">₹ {lineTotal.toFixed(2)}</td>
      <td className="p-3 text-center">
        <button
          type="button"
          onClick={() => onRemove(index)}
          className="text-red-400 hover:text-red-300 text-xs font-semibold px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20"
        >
          Remove
        </button>
      </td>
    </tr>
  );
}