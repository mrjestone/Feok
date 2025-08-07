import { useState, useEffect } from "react";

export default function NextDeliveryTimer() {
  const [time, setTime] = useState(30 * 60); // Start timer at 30 minutes
  const [isActive, setIsActive] = useState(true); // Timer starts immediately
  const [remainingOrders, setRemainingOrders] = useState(50); // Remaining orders
  const [isClient, setIsClient] = useState(false); // To track if the component is mounted on the client

  useEffect(() => {
    // This will run only on the client-side
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return; // Skip the logic until after the component is mounted on the client

    let interval;
    if (isActive) {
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
  }, [isActive, isClient]); // Add isClient as a dependency to ensure it's updated after mount

  // Format time to HH:MM:SS
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600); // Hours
    const mins = Math.floor((seconds % 3600) / 60); // Minutes
    const secs = seconds % 60; // Seconds
    return `${hours < 10 ? "0" : ""}${hours}:${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Get today's date and format it
  const getCurrentDate = () => {
    const now = new Date();
    const day = now.getDate();
    const month = now.getMonth() + 1; // Months are 0-indexed
    const year = now.getFullYear();
    return `${month}/${day}/${year}`;
  };

  // Calculate expected delivery end time
  const getExpectedDeliveryDate = () => {
    const now = new Date();
    const endTime = new Date(now.getTime() + time * 1000); // Add the remaining time in milliseconds
    const day = endTime.getDate();
    const month = endTime.getMonth() + 1;
    const year = endTime.getFullYear();
    const hours = endTime.getHours();
    const minutes = endTime.getMinutes();
    return `${month}/${day}/${year} ${hours}:${minutes < 10 ? "0" : ""}${minutes}`;
  };

  if (!isClient) {
    // Return loading state or skeleton until the client mounts
    return <div>Loading...</div>;
  }

  return (
    <div className="sm:ml-8 relative mt-8 w-full p-6 sm:p-8 text-center bg-white dark:bg-gray-800 dark:border-gray-700">
      {/* Price Tag - Remaining Orders */}
      <div className="absolute top-0 right-0 lg:right-6 flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm sm:text-base">
        <p>Remaining: </p><span className="text-2xl sm:text-3xl font-bold text-red-600">{remainingOrders}</span>
      </div>

      <h1 className="text-3xl sm:text-4xl font-semibold mt-5 mb-4">Next Delivery</h1>

      {/* Delivery Date */}
      <div className="text-lg text-gray-700 dark:text-gray-300 mb-6">
        <span className="font-semibold">Date: {getExpectedDeliveryDate()}</span>
      </div>

      {/* Timer Display */}
      <div>
        <p>starts in: </p> 
        <span className="text-4xl font-bold text-blue-600 mb-6">{formatTime(time)}</span>
      </div>

      {/* Call to Action */}
      <div className="text-xl font-semibold text-red-600 mt-6 sm:text-2xl">
        PLACE YOUR ORDER NOW
      </div>
    </div>
  );
}
