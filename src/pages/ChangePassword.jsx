import React, { useState } from 'react';

export default function ChangePassword() {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add password change logic here
    console.log('Password Data Submitted:', formData);
  };

  const handleClose = () => {
    setFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen text-xs md:text-sm flex flex-col justify-between">
      
      {/* MAIN CONTAINER */}
      <div className="bg-white rounded shadow-sm p-6 border border-gray-200 max-w-7xl mx-auto w-full">
        
        {/* Title & Breadcrumb Header */}
        <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-800">Change Password</h2>
          <div className="text-xs text-gray-500">
            <span>Home</span> &gt; <span>Change Password</span>
          </div>
        </div>

        {/* Subtitle */}
        <p className="text-xs text-gray-600 mb-6 font-medium">Please Enter Valid Data</p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
          
          {/* Current Password */}
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <label className="w-40 text-xs font-medium text-gray-700 md:text-right pr-2">
              Current Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleChange}
              required
              className="flex-1 border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-sky-500 text-xs"
            />
          </div>

          {/* New Password */}
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <label className="w-40 text-xs font-medium text-gray-700 md:text-right pr-2">
              New Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              required
              className="flex-1 border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-sky-500 text-xs"
            />
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <label className="w-40 text-xs font-medium text-gray-700 md:text-right pr-2">
              Confirm Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="flex-1 border border-gray-300 rounded px-3 py-1.5 focus:outline-none focus:border-sky-500 text-xs"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center md:justify-start md:pl-42 gap-3 pt-4">
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-2 rounded text-xs transition shadow-sm"
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="bg-amber-500 hover:bg-amber-600 text-white font-medium px-8 py-2 rounded text-xs transition shadow-sm"
            >
              Close
            </button>
          </div>

        </form>
      </div>

      {/* Footer Copyright Text */}
      <div className="flex justify-between items-center text-xs text-gray-500 pt-6 max-w-7xl mx-auto w-full">
        <div>Copyright © 2026 All rights reserved.</div>
        <div className="font-semibold text-gray-700">SRI VAARI INDUSTRIES -v3.0</div>
      </div>

    </div>
  );
}