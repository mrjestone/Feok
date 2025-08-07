
'use client';

import { useState } from 'react';
import { Clock, MapPin } from 'lucide-react';

export default function WaitingDeliveries() {
  const [timeLeft, setTimeLeft] = useState('00:45:29');
  const [isDeliveryComplete, setIsDeliveryComplete] = useState(false);

  const handleCompleteDelivery = () => {
    setIsDeliveryComplete(true);
    alert('Delivery Completed!');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold text-gray-900 dark:text-white">Driver Dashboard</h1>
        </div>

        {/* Time Left Card */}
        <div className="bg-gradient-to-r from-green-400 via-blue-500 to-indigo-600 p-6 sm:p-10 rounded-3xl shadow-xl text-white text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 mr-2 text-yellow-300" />
            <p className="text-xl font-semibold">Time Left</p>
          </div>
          <p className="text-4xl font-bold">{timeLeft}</p>
        </div>

        {/* Driver Details Card with Location Icon */}
        <div className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 p-6 sm:p-10 rounded-3xl shadow-xl text-white text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <MapPin className="w-6 h-6 mr-2 text-yellow-300" />
            <p className="text-xl font-semibold">Destination </p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-300">Block 4, Side</p>
            <p className="text-2xl font-bold">{'Room No. S11'}</p>
          </div>
        </div>

        {/* Complete Delivery Button */}
        <div className="text-center">
          <button
            onClick={handleCompleteDelivery}
            className="bg-green-600 text-white px-6 py-3 rounded-lg text-xl hover:bg-green-700 transition-all duration-300"
          >
            Complete Delivery
          </button>
        </div>
      </div>
    </div>
  );
}
