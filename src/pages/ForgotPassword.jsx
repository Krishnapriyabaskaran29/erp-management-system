import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Front-end UI state simulation
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded border border-gray-300 shadow-sm max-w-sm w-full space-y-4">
        <h2 className="text-lg font-bold text-gray-800 text-center">Forgot Password</h2>

        {submitted ? (
          <div className="space-y-4 text-center">
            <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded text-xs">
              Password reset link has been sent to <strong>{email}</strong>. Please check your email inbox.
            </div>
            <Link
              to="/login"
              className="inline-block w-full bg-gray-600 hover:bg-gray-700 text-white py-2 rounded text-xs font-medium transition"
            >
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-gray-600 text-center">
              Enter your registered email address to receive a password reset link.
            </p>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full border border-gray-300 bg-white text-gray-900 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-sky-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#00c0ef] hover:bg-[#00acd6] text-white py-2 rounded text-xs font-medium transition"
            >
              Send Reset Link
            </button>

            <div className="text-center pt-2">
              <Link to="/login" className="text-xs text-sky-600 hover:underline">
                Back to Login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}