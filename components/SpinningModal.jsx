// components/SpinningModal.js
import React from "react";

const SpinningModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null; // Don't render the modal if it's not open

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50"
      onClick={onClose} // Close the modal when clicking outside
    >
      <div
        className="bg-gray-800 p-8 rounded-lg text-center w-full max-w-sm"
        onClick={(e) => e.stopPropagation()} // Prevent closing the modal when clicking inside
      >
        <div className="flex justify-center items-center mb-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-500 border-solid"></div>
        </div>
        <p className="text-white text-xl font-medium">Loading...</p>
      </div>
    </div>
  );
};

export default SpinningModal;
