// DeliveryTime.js
"use client";

import React, { useContext } from 'react';
import { OrderContext } from '@/app/context/OrderContext';

export default function DeliveryTime() {
  const { deliveryTime, setDeliveryTime } = useContext(OrderContext);

  const handleTimeChange = (event) => {
    setDeliveryTime(event.target.value);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white max-w-xl w-full">
      <h2 className="text-center text-xl font-semibold text-gray-900 dark:text-white mb-6">
        Select a Delivery Time
      </h2>
      <div className="space-y-4 lg:grid lg:grid-cols-2 lg:gap-4">
        {/* Time Range 1 */}
        <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
          <input
            id="time-2"
            type="radio"
            name="delivery-time"
            value="01:30pm - 02:00pm"
            checked={deliveryTime === "01:30pm - 02:00pm"}
            onChange={handleTimeChange}
            className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-500 dark:ring-offset-gray-800 focus:ring-2"
          />
          <label
            htmlFor="time-2"
            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            01:30pm - 02:00pm
          </label>
        </div>
        {/* Time Range 2 */}
        <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
          <input
            id="time-3"
            type="radio"
            name="delivery-time"
            value="02:00pm - 02:30pm"
            checked={deliveryTime === "02:00pm - 02:30pm"}
            onChange={handleTimeChange}
            className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-500 dark:ring-offset-gray-800 focus:ring-2"
          />
          <label
            htmlFor="time-3"
            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            02:00pm - 02:30pm
          </label>
        </div>
        {/* Time Range 3 */}
        <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
          <input
            id="time-4"
            type="radio"
            name="delivery-time"
            value="02:30pm - 03:00pm"
            checked={deliveryTime === "02:30pm - 03:00pm"}
            onChange={handleTimeChange}
            className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-500 dark:ring-offset-gray-800 focus:ring-2"
          />
          <label
            htmlFor="time-4"
            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            02:30pm - 03:00pm
          </label>
        </div>
        {/* Time Range 4 */}
        <div className="flex items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
          <input
            id="time-5"
            type="radio"
            name="delivery-time"
            value="03:00pm - 03:30pm"
            checked={deliveryTime === "03:00pm - 03:30pm"}
            onChange={handleTimeChange}
            className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-500 dark:ring-offset-gray-800 focus:ring-2"
          />
          <label
            htmlFor="time-5"
            className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            03:00pm - 03:30pm
          </label>
        </div>
      </div>
    </div>
  );
}