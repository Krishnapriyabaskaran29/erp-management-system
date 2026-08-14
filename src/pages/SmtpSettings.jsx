import React, { useState } from 'react';

export default function SmtpSettings() {
  const [smtpData, setSmtpData] = useState({
    smtpStatus: 'Disable',
    smtpHost: '',
    smtpPort: '',
    smtpUser: 'ADMIN',
    smtpPassword: '••••••',
  });

  const handleSmtpChange = (e) => {
    const { name, value } = e.target;
    setSmtpData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen text-xs md:text-sm font-sans">
      <div className="bg-white rounded border border-gray-300 p-6 shadow-sm max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 pb-2 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">SMTP Settings</h2>
          <div className="text-[11px] text-gray-500">
            <span>Home</span> &gt; <span>SMTP Settings</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={(e) => e.preventDefault()} className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center">
            <label className="w-1/3 font-semibold text-gray-700 text-right pr-6 text-xs">
              SMTP Status
            </label>
            <select
              name="smtpStatus"
              value={smtpData.smtpStatus}
              onChange={handleSmtpChange}
              className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
            >
              <option value="Disable">Disable</option>
              <option value="Enable">Enable</option>
            </select>
          </div>

          <div className="flex items-center">
            <label className="w-1/3 font-semibold text-gray-700 text-right pr-6 text-xs">
              SMTP Host
            </label>
            <input
              type="text"
              name="smtpHost"
              value={smtpData.smtpHost}
              onChange={handleSmtpChange}
              className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="flex items-center">
            <label className="w-1/3 font-semibold text-gray-700 text-right pr-6 text-xs">
              SMTP Port
            </label>
            <input
              type="text"
              name="smtpPort"
              value={smtpData.smtpPort}
              onChange={handleSmtpChange}
              className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="flex items-center">
            <label className="w-1/3 font-semibold text-gray-700 text-right pr-6 text-xs">
              SMTP User
            </label>
            <input
              type="text"
              name="smtpUser"
              value={smtpData.smtpUser}
              onChange={handleSmtpChange}
              className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="flex items-center">
            <label className="w-1/3 font-semibold text-gray-700 text-right pr-6 text-xs">
              SMTP Password
            </label>
            <input
              type="password"
              name="smtpPassword"
              value={smtpData.smtpPassword}
              onChange={handleSmtpChange}
              className="w-2/3 border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* Form Action Buttons */}
          <div className="flex justify-center gap-3 pt-6 border-t border-gray-200">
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
      </div>
    </div>
  );
}