'use client';

import { useState } from 'react';
import { CircleUserRound, X, CheckCircle } from 'lucide-react';

const SupplierAccountDetails = () => {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmitPassword = () => {
    if (newPassword !== confirmPassword) {
      setErrorMessage('New password and confirm password do not match');
      return;
    }

    // Assuming password validation is successful.
    setIsPasswordModalOpen(false);
    setIsSuccessModalOpen(true);

    setTimeout(() => {
      // Redirecting to login after success.
      window.location.href = '/login';
    }, 3000);
  };

  const handleOkClick = () => {
    setIsSuccessModalOpen(false);
  };

  return (
    <div className="relative p-10 max-w-2xl mx-auto bg-gray-800 text-white shadow-lg rounded-lg flex flex-col items-center">
      {/* Account Icon at the Top */}
      <div className="flex justify-center mb-6">
        <CircleUserRound className="text-gray-300 w-20 h-20" />
      </div>

      {/* Account Details */}
      <div className="mt-12 mb-6">
        <div className="flex flex-col space-y-4 text-lg">
          <p><strong>Name:</strong> Supplier</p>
          <p><strong>Role:</strong> Supplier</p>
          <p><strong>Phone:</strong> 0786785495</p>
          <p><strong>Email:</strong> supplier@example.com</p>
        </div>
      </div>

      {/* Change Password Button */}
      <div className="mt-8 w-full sm:w-auto">
        <button
          onClick={() => setIsPasswordModalOpen(true)}
          className="w-full sm:w-40 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
        >
          Change Password
        </button>
      </div>

      {/* Password Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="relative w-full max-w-md bg-gray-800 text-white rounded-lg p-6">
            {/* Close Button positioned at the top-right corner */}
            <button
              onClick={() => setIsPasswordModalOpen(false)}
              className="absolute top-4 right-4 flex justify-center items-center bg-gray-700 text-white rounded-full w-8 h-8 hover:bg-gray-600"
            >
              <span className="sr-only">Close modal</span>
              <X className="w-4 h-4" />
            </button>

            <div className="flex justify-between items-center">
              <h3 className="text-lg font-normal">Change your password</h3>
            </div>

            {/* Error Message */}
            {errorMessage && <p className="text-red-500 text-sm mt-2">{errorMessage}</p>}

            {/* Input Fields */}
            <div className="mt-4">
              <label htmlFor="current-password" className="block text-sm font-medium">Current password</label>
              <input
                type="password"
                id="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full mt-2 p-2.5 border border-gray-300 rounded-md bg-gray-700 text-white"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="mt-4">
              <label htmlFor="new-password" className="block text-sm font-medium">New password</label>
              <input
                type="password"
                id="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full mt-2 p-2.5 border border-gray-300 rounded-md bg-gray-700 text-white"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="mt-4">
              <label htmlFor="confirm-password" className="block text-sm font-medium">Confirm new password</label>
              <input
                type="password"
                id="confirm-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full mt-2 p-2.5 border border-gray-300 rounded-md bg-gray-700 text-white"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="mt-6 flex justify-center">
              <button
                onClick={handleSubmitPassword}
                className="w-full text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="relative w-full max-w-md bg-gray-800 text-white rounded-lg p-6 sm:p-8 overflow-hidden">
            <div className="flex flex-col items-center">
              <CheckCircle className="text-green-500 w-16 h-16 animate-pulse" />
              <h2 className="text-2xl font-semibold mt-4">Password successfully changed</h2>

              <div className="mt-6 flex justify-center">
                <button
                  onClick={handleOkClick}
                  className="w-full sm:w-auto px-8 py-3 bg-green-600 text-white rounded-md"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupplierAccountDetails;
