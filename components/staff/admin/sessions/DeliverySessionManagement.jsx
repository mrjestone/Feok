"use client";
import { useState, useEffect } from "react";

export default function DeliverySessionManagement() {
  const [time, setTime] = useState(30 * 60); // Start timer at 30 minutes
  const [remainingOrders, setRemainingOrders] = useState(50); // Remaining orders
  const [deliveryDate, setDeliveryDate] = useState(new Date()); // Date picker for setting delivery date
  const [maxOrders, setMaxOrders] = useState(100); // Max number of orders
  const [sessionStatus, setSessionStatus] = useState(false); // Toggle session status (on/off)

  useEffect(() => {
    let interval;
    if (sessionStatus) {
      interval = setInterval(() => {
        setTime((prevTime) => {
          if (prevTime <= 0) {
            return 30 * 60; // Reset the timer to 30 minutes after it finishes
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval); // Clear interval if timer is paused
    }

    return () => clearInterval(interval); // Clean up interval on unmount
  }, [sessionStatus]); // Add sessionStatus as a dependency to start/stop the timer

  // Format time to HH:MM:SS
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600); // Hours
    const mins = Math.floor((seconds % 3600) / 60); // Minutes
    const secs = seconds % 60; // Seconds
    return `${hours < 10 ? "0" : ""}${hours}:${mins < 10 ? "0" : ""}${mins}:${
      secs < 10 ? "0" : ""
    }${secs}`;
  };

  // Calculate expected delivery end time
  const getExpectedDeliveryDate = () => {
    const endTime = new Date(deliveryDate.getTime() + time * 1000); // Add the remaining time in milliseconds
    const day = endTime.getDate();
    const month = endTime.getMonth() + 1;
    const year = endTime.getFullYear();
    const hours = endTime.getHours();
    const minutes = endTime.getMinutes();
    return `${month}/${day}/${year} ${hours}:${
      minutes < 10 ? "0" : ""
    }${minutes}`;
  };

  const handleSessionToggle = () => {
    setSessionStatus(!sessionStatus); // Toggle the session status
  };

  const handleMaxOrdersChange = (e) => {
    const value = Math.max(0, parseInt(e.target.value) || 0); // Ensure non-negative values
    setMaxOrders(value);
  };

  const incrementMaxOrders = () => setMaxOrders((prev) => prev + 1);
  const decrementMaxOrders = () =>
    setMaxOrders((prev) => Math.max(0, prev - 1));

  return (
    <div className="flex items-center justify-center lg:min-h-screen bg-white dark:bg-gray-800 dark:border-gray-700">
      <div className="w-full max-w-lg p-6 sm:p-8 text-center bg-white dark:bg-gray-800 lg:dark:bg-gray-900 dark:border-gray-700 rounded-lg shadow-lg">
        {/* Title */}
        <h1 className="text-2xl sm:text-4xl font-semibold mb-6 text-gray-700 dark:text-gray-300">
          Session Management
        </h1>

        {/* Price Tag - Remaining Orders inside the container */}
        <div className="flex  lg:gap-8 items-center mb-6">
          <span className=" lg:ml-14 text-xl sm:text-2xl text-gray-700 dark:text-gray-300">
            {" "}
            Remaining Orders:&nbsp;{" "}
          </span>
          <span className="text-xl sm:text-3xl font-bold text-red-600">
            {remainingOrders} / {maxOrders}
          </span>{" "}
          {/* Increased size */}
        </div>

        {/* Date and Time Picker for setting next delivery */}
        <div className="mb-6">
          <label className="block text-lg text-gray-700 dark:text-gray-300 mb-2">
            Set Delivery Date & Time
          </label>
          <input
            type="datetime-local"
            value={deliveryDate.toISOString().slice(0, 16)}
            onChange={(e) => setDeliveryDate(new Date(e.target.value))}
            className="border border-gray-300 rounded p-2 w-full sm:w-64 dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="mt-2 text-lg text-gray-700 dark:text-gray-300">
            <span className="font-semibold">
              Date: {getExpectedDeliveryDate()}
            </span>
          </div>
        </div>

        {/* Max Orders Input */}
        <div className="mb-6">
          <label className="block text-lg text-gray-700 dark:text-gray-300 mb-2">
            Maximum Number of Orders
          </label>
          <div className="flex items-center justify-center">
            <button
              onClick={decrementMaxOrders}
              className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-white rounded-l-lg focus:outline-none"
            >
              -
            </button>
            <input
              type="number"
              value={maxOrders}
              onChange={handleMaxOrdersChange}
              className="text-center border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white p-2 w-20 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={incrementMaxOrders}
              className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-white rounded-r-lg focus:outline-none"
            >
              +
            </button>
          </div>
        </div>

        {/* Timer Display */}
        <div>
          <p className="text-lg text-gray-700 dark:text-gray-300">Timer: </p>
          <span className="text-4xl font-bold text-blue-600 mb-6">
            {formatTime(time)}
          </span>
        </div>

        {/* Session Toggle (Larger Switch) */}
        <div className="mb-6 mt-8">
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              value=""
              className="sr-only peer"
              checked={sessionStatus}
              onChange={handleSessionToggle}
            />
            <div className="relative w-16 h-9 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-8 after:w-8 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            <span className="ms-3 text-lg font-medium text-gray-900 dark:text-gray-300">
              {sessionStatus ? "Session Active" : "Session Inactive"}
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
