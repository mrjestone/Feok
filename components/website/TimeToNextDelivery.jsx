'use client'

import { useState, useEffect } from "react";

export default function TimeToNextDelivery() {
  // State to manage the timer
  const [time, setTime] = useState(30 * 60); // Start timer at 30 minutes (30 * 60 seconds)
  const [isActive, setIsActive] = useState(true); // Timer starts immediately

  useEffect(() => {
    let interval;
    if (isActive) {
      interval = setInterval(() => {
        setTime((prevTime) => {
          if (prevTime <= 0) {
            // Reset the timer to 30 minutes after it finishes
            return 30 * 60; // 30 minutes in seconds
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval); // Clear interval if timer is paused
    }

    return () => clearInterval(interval); // Clean up interval on unmount
  }, [isActive]);

  // Format time to HH:MM:SS
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600); // Hours
    const mins = Math.floor((seconds % 3600) / 60); // Minutes
    const secs = seconds % 60; // Seconds
    return `${hours < 10 ? "0" : ""}${hours}:${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="flex flex-col items-center p-6 max-w-lg mx-auto">
      <h1 className="text-4xl font-semibold mb-4">Next Delivery in:</h1>

      {/* Timer Display */}
      <div className="text-4xl font-bold text-blue-600 mb-6">
        {formatTime(time)}
      </div>

    </div>
  );
}
