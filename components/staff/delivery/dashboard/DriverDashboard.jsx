'use client';

import { useState } from 'react';
import { ChevronDown, Calendar } from 'lucide-react';

export default function DriverDashboard() {
  const [selectedFilter, setSelectedFilter] = useState('Latest results');
  const [selectedDate, setSelectedDate] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const deliveries = [
    {
      date: '2025-01-15',
      earnings: 500,
      mealsServed: 50,
      deliveryTime: '00:45:29',
    },
    {
      date: '2025-01-14',
      earnings: 300,
      mealsServed: 30,
      deliveryTime: '00:30:15',
    },
    {
      date: '2025-01-10',
      earnings: 400,
      mealsServed: 40,
      deliveryTime: '00:25:50',
    },
  ];

  const handleDropdownChange = (e) => {
    setSelectedFilter(e.target.textContent);
    setIsDropdownOpen(false); // Close dropdown after selection
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Function to calculate the time range based on the selected filter
  const getTimeRange = () => {
    if (selectedFilter === 'Latest results') {
      return 'Showing results for today';
    }
    if (selectedFilter === 'Last week') {
      return 'From: 2025-01-14 to 2025-01-20';
    }
    if (selectedFilter === 'Last month') {
      return 'From: 2025-12-01 to 2025-12-31';
    }
    if (selectedFilter === 'Last year') {
      return 'From: 2024-01-01 to 2024-12-31';
    }
    if (selectedFilter === 'Overall') {
      return 'All time results';
    }
    return selectedDate ? `Showing results for ${selectedDate}` : '';
  };

  // Calculate totals for number of deliveries, earnings, meals served, and total delivery time
  const getTotalStats = () => {
    const totalDeliveries = deliveries.length;
    const totalEarnings = deliveries.reduce((acc, delivery) => acc + delivery.earnings, 0);
    const totalMealsServed = deliveries.reduce((acc, delivery) => acc + delivery.mealsServed, 0);
    const totalTime = deliveries.reduce((acc, delivery) => {
      const [hours, minutes, seconds] = delivery.deliveryTime.split(':').map(Number);
      return acc + (hours * 3600 + minutes * 60 + seconds);
    }, 0);
    const totalTimeFormatted = new Date(totalTime * 1000).toISOString().substr(11, 8); // Convert total time to HH:mm:ss

    return {
      totalDeliveries,
      totalEarnings,
      totalMealsServed,
      totalTimeFormatted,
    };
  };

  const { totalDeliveries, totalEarnings, totalMealsServed, totalTimeFormatted } = getTotalStats();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold text-gray-900 dark:text-white">Driver Dashboard</h1>
        </div>

        {/* Filter Section */}
        <div className="flex flex-col sm:flex-row justify-center lg:mt-24 items-center space-y-6 sm:space-y-0 sm:space-x-6">
          <div className="relative inline-block w-full sm:w-auto">
            <button
              onClick={toggleDropdown}
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center w-full sm:w-48 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              {selectedFilter} <ChevronDown className="w-4 h-4 ms-2" />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="z-10 absolute bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-full sm:w-full dark:bg-gray-700">
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2 w-full">Latest results</button></li>
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2 w-full">Last week</button></li>
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2 w-full">Last month</button></li>
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2 w-full">Last year</button></li>
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2 w-full">Overall</button></li>
                </ul>
              </div>
            )}
          </div>

          {/* Date Picker */}
          <div className="relative max-w-sm w-full">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </div>
            <input
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Select date"
            />
          </div>
        </div>

        {/* Time Range Display */}
        <div className="mt-6 text-center">
          <p className="text-lg font-medium text-gray-700 dark:text-gray-300">{getTimeRange()}</p>
        </div>

        {/* Deliveries Card */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Total Deliveries Card */}
          <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 p-6 rounded-xl shadow-xl text-white text-center">
            <h3 className="text-2xl font-semibold mb-4">Deliveries Completed</h3>
            <p className="text-4xl font-extrabold">{totalDeliveries}</p>
          </div>

          {/* Earnings Card */}
          <div className="bg-gradient-to-r from-green-400 via-teal-500 to-blue-600 p-6 rounded-xl shadow-xl text-white text-center">
            <h3 className="text-2xl font-semibold mb-4">Total Earnings</h3>
            <p className="text-4xl font-extrabold">${totalEarnings}</p>
          </div>

          {/* Meals Served Card */}
          <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 p-6 rounded-xl shadow-xl text-white text-center">
            <h3 className="text-2xl font-semibold mb-4">Meals Served</h3>
            <p className="text-4xl font-extrabold">{totalMealsServed}</p>
          </div>
        </div>

        {/* Total Time Card */}
        <div className="mt-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 rounded-xl shadow-xl text-white text-center">
          <h3 className="text-2xl font-semibold mb-4">Total Time Spent on Deliveries</h3>
          <p className="text-4xl font-extrabold">{totalTimeFormatted}</p>
        </div>
      </div>
    </div>
  );
}
