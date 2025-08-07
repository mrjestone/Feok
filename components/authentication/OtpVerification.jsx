'use client'

import React, { useState } from 'react';

export default function OtpVerification() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isResendVisible, setIsResendVisible] = useState(false);

  // Handle OTP input change
  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (/[^0-9]/.test(value)) return; // only allow numbers

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move focus to the next input when a digit is entered
    if (value && index < otp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length === otp.length) {
      console.log('OTP submitted:', otpValue); // Perform OTP verification
    }
  };

  // Resend OTP (dummy function)
  const handleResendOtp = () => {
    setIsResendVisible(true);
    setTimeout(() => {
      setIsResendVisible(false);
    }, 3000); // Hide resend message after 3 seconds
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-900">
          OTP Verification
        </h2>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="grid grid-cols-6 gap-4 mb-6">
            {otp.map((digit, index) => (
              <div key={index} className="relative z-0 w-full group">
                <input
                  type="text"
                  id={`otp-input-${index}`}
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleOtpChange(e, index)}
                  className="block py-2.5 px-0 w-full text-xl text-center text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=" "
                  required
                />
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mb-4">
            <button
              type="submit"
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center"
            >
              Verify OTP
            </button>
          </div>
        </form>

        {/* Resend OTP Link */}
        <div className="flex flex-row items-center justify-center gap-2 mt-4">
          {isResendVisible && (
            <p className="text-sm text-green-600">OTP has been sent again!</p>
          )}
          <p className="text-sm text-gray-900">
            Didn’t receive the OTP?{" "}
            <button
              onClick={handleResendOtp}
              className="text-blue-600 hover:text-blue-800"
            >
              Resend
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
