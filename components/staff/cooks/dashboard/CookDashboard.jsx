'use client';

import { useState } from 'react';
import { ChevronDown, Calendar, ShoppingBagIcon, DollarSign, Soup } from 'lucide-react';

export default function CookDashboard() {
  const [selectedFilter, setSelectedFilter] = useState('Latest results');
  const [selectedDate, setSelectedDate] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMealListVisible, setIsMealListVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newExpense, setNewExpense] = useState('');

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

  const toggleMealList = () => {
    setIsMealListVisible(!isMealListVisible);
  };


  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold text-gray-900 dark:text-white">Cook Dashboard</h1>
        </div>

        {/* Filter Section - Center on desktop */}
        <div className="flex flex-col sm:flex-row justify-center lg:mt-24 items-center space-y-6 sm:space-y-0 sm:space-x-6">
          <div className="relative inline-block w-full sm:w-auto">
            <button
              id="dropdownDefaultButton"
              onClick={toggleDropdown}
              className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center w-full sm:w-48 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              type="button"
            >
              {selectedFilter} <ChevronDown className="w-4 h-4 ms-2" />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="z-10 absolute bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-full sm:w-40 dark:bg-gray-700">
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2">Latest results</button></li>
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2">Last 7 days results</button></li>
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2">Last 30 days results</button></li>
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2">Last year results</button></li>
                  <li><button onClick={handleDropdownChange} className="block px-4 py-2">All time results</button></li>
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
              id="datepicker-autohide"
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Select date"
            />
          </div>
        </div>

        {/* Beautiful Cook Stats Card */}
        <div className="bg-gradient-to-r from-green-400 via-blue-500 to-indigo-600 p-6 sm:p-10 rounded-3xl shadow-xl text-white text-center flex flex-col sm:flex-row justify-between items-center mt-8 space-y-6 sm:space-y-0 sm:space-x-6">
          <div className="flex-1">
            <div className="flex items-center justify-center mb-4">
              <Soup className="w-6 h-6 mr-2 text-yellow-300" />
              <p className="text-xl font-semibold">Meals Prepared</p>
            </div>
            <p className="text-4xl font-bold">50</p>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-center mb-4">
              <ShoppingBagIcon className="w-6 h-6 mr-2 text-yellow-300" />
              <p className="text-xl font-semibold">Orders Served</p>
            </div>
            <p className="text-4xl font-bold">1000</p>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-center mb-4">
              <DollarSign className="w-6 h-6 mr-2 text-yellow-300" />
              <p className="text-xl font-semibold">Total Earnings</p>
            </div>
            <p className="text-5xl font-extrabold">5,500,000</p>
          </div>
        </div>

        {/* Meal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
          <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center flex-grow min-w-[200px]">
            <p className="text-sm text-gray-500 dark:text-gray-400">Meal 1</p>
            <div className="flex flex-col items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400">1</span>
              <p className="text-2xl font-semibold">50</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center flex-grow min-w-[200px]">
            <p className="text-sm text-gray-500 dark:text-gray-400">Meal 2</p>
            <div className="flex flex-col items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400">2</span>
              <p className="text-2xl font-semibold">70</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center flex-grow min-w-[200px]">
            <p className="text-sm text-gray-500 dark:text-gray-400">Meal 3</p>
            <div className="flex flex-col items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400">3</span>
              <p className="text-2xl font-semibold">90</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center flex-grow min-w-[200px]">
            <button 
              onClick={toggleMealList} 
              className="text-blue-500 dark:text-blue-400 hover:underline">
              View All
            </button>
          </div>
        </div>

        {/* Meals List (if View All is clicked) */}
        {isMealListVisible && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
            <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center flex-grow min-w-[200px]">
              <p className="text-sm text-gray-500 dark:text-gray-400">Meal 1</p>
              <div className="flex flex-col items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">1</span>
                <p className="text-2xl font-semibold">50</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center flex-grow min-w-[200px]">
              <p className="text-sm text-gray-500 dark:text-gray-400">Meal 2</p>
              <div className="flex flex-col items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">2</span>
                <p className="text-2xl font-semibold">70</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center flex-grow min-w-[200px]">
              <p className="text-sm text-gray-500 dark:text-gray-400">Meal 3</p>
              <div className="flex flex-col items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">3</span>
                <p className="text-2xl font-semibold">90</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center flex-grow min-w-[200px]">
              <p className="text-sm text-gray-500 dark:text-gray-400">Meal 4</p>
              <div className="flex flex-col items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400">4</span>
                <p className="text-2xl font-semibold">120</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal for Adding Expense */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-gray-700 p-6 rounded-lg shadow-lg max-w-sm mx-auto">
            <h3 className="text-xl font-semibold mb-4">Add Expense</h3>
            <input
              type="number"
              value={newExpense}
              onChange={(e) => setNewExpense(e.target.value)}
              className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 mb-4"
              placeholder="Enter amount"
            />
            <div className="flex justify-between">
              <button
                onClick={handleAddExpense}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Add
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
