"use client";

import { useState } from "react";
import { CheckCircle, CircleUserRound, Trash2, X } from "lucide-react";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";

const UserProfile = ({ user }) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [password, setPassword] = useState("");

  const handleDeleteAccount = () => {
    setIsDeleteModalOpen(false);
    setIsPasswordModalOpen(true);
  };

  const handleSubmitPassword = () => {
    // Assuming password validation is successful.
    setIsPasswordModalOpen(false);
    setIsSuccessModalOpen(true);

    setTimeout(() => {
      // Redirecting to login after success.
      window.location.href = "/login";
    }, 3000);
  };

  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
  };

  const handleOkClick = () => {
    setIsSuccessModalOpen(false);
  };

  return (
    <div className="relative p-10 max-w-2xl mx-auto bg-gray-800 text-white shadow-lg rounded-lg">
      {/* Account Icon at the Top */}
      <div className="flex justify-center mb-6">
        <CircleUserRound className="text-gray-300 w-20 h-20" />
      </div>

      {/*   
        Trash Icon for options

      <div className="absolute top-4 right-4 cursor-pointer">
        <Trash2 onClick={() => setIsDeleteModalOpen(true)} className="text-gray-400 w-6 h-6" />
      </div> */}

      {/* Account Details */}
      <div className="mt-12 mb-6">
        <div className="flex flex-col space-y-4 text-lg">
          <p>
            <strong>Name:</strong> {user.given_name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
        </div>
      </div>

      {/* Log-out Button */}
      <LogoutLink>
        {" "}
        <div className="mt-8">
          <button
           
            className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
          >
            Log Out
          </button>
        </div>
      </LogoutLink>

      {/* Delete Account Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="relative w-full max-w-md bg-gray-800 text-white rounded-lg p-6">
            {/* Close Button positioned at the top-right corner */}
            <button
              onClick={handleCancelDelete}
              className="absolute top-4 right-4 flex justify-center items-center bg-gray-700 text-white rounded-full w-8 h-8 hover:bg-gray-600"
            >
              <span className="sr-only">Close modal</span>
              <X className="w-4 h-4" />
            </button>

            <div className="flex justify-between items-center">
              <h3 className="text-lg font-normal">
                Are you sure you want to delete this account?
              </h3>
            </div>

            <div className="mt-4 flex justify-center space-x-4">
              <button
                onClick={handleDeleteAccount}
                className="text-white bg-red-600 hover:bg-red-800 font-medium rounded-lg text-sm px-5 py-2.5"
              >
                Yes, I'm sure
              </button>
              <button
                onClick={handleCancelDelete}
                className="text-gray-900 bg-white rounded-lg border border-gray-200 hover:bg-gray-100"
              >
                No, cancel
              </button>
            </div>
          </div>
        </div>
      )}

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
              <h3 className="text-lg font-normal">
                Enter your password to continue
              </h3>
            </div>

            <div className="mt-4">
              <label htmlFor="password" className="block text-sm font-medium">
                Your password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              <h2 className="text-2xl font-semibold mt-4">
                Account successfully deleted
              </h2>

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

export default UserProfile;
