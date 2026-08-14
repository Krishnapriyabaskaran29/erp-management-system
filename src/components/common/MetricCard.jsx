import React from 'react';

export default function MetricCard({ title, value, bgColor }) {
  return (
    <div className={`p-5 rounded-xl border transition-all duration-200 hover:scale-[1.01] ${bgColor}`}>
      <p className="text-xs uppercase font-semibold tracking-wider opacity-80">{title}</p>
      <h3 className="text-2xl font-bold mt-2">{value}</h3>
    </div>
  );
}