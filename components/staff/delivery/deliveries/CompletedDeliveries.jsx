'use client';

import { useState } from 'react';
import { ChevronDown, Calendar } from 'lucide-react';

export default function CompletedDeliveries() {
  const [selectedFilter, setSelectedFilter] = useState('Latest results');
  const [selectedDate, setSelectedDate] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [completedDeliveries, setCompletedDeliveries] = useState([
    {
      date: '2025-01-15',
      time: '12:30 PM',
      location: 'Block 4, Side, Room No. S11',
      mealsServed: 50,
      deliveryTime: '00:45:29',
    },
    {
      date: '2025-01-14',
      time: '02:10 PM',
      location: 'Block 2, Side, Room No. S5',
      mealsServed: 30,
      deliveryTime: '00:30:15',
    },
    {
      date: '2025-01-10',
      time: '10:00 AM',
      location: 'Block 3, Side, Room No. S12',
      mealsServed: 20,
      deliveryTime: '00:25:50',
    },
  ]);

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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold text-gray-900 dark:text-white">Completed Deliveries</h1>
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

        {/* Completed Deliveries List */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {completedDeliveries.map((delivery, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
                  <p className="text-xl font-semibold">{delivery.date}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Time</p>
                  <p className="text-xl font-semibold">{delivery.time}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">Destination Location</p>
                <p className="text-xl font-semibold">{delivery.location}</p>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">Meals Served</p>
                <p className="text-xl font-semibold">{delivery.mealsServed}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Delivery Time</p>
                <p className="text-xl font-semibold">{delivery.deliveryTime}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
