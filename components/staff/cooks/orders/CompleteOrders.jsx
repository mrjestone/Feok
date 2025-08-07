'use client';

import { useState } from 'react';
import { ChevronDown, Search, Calendar } from 'lucide-react'; // Import ChevronDown, Search, and Calendar icons

const CompleteOrders = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDateFilter, setSelectedDateFilter] = useState('Overall');
  const [selectedDate, setSelectedDate] = useState('');
  const [orders, setOrders] = useState([
    {
      mealName: 'Ugali & Beef',
      numberOfOrders: 10,
      isCompleted: true, // All orders are completed by default
      category: 'Category 1',
      date: '2023-10-01',
    },
    {
      mealName: 'Pilau & Chicken',
      numberOfOrders: 5,
      isCompleted: true, // All orders are completed by default
      category: 'Category 2',
      date: '2023-10-02',
    },
    {
      mealName: 'Sushi',
      numberOfOrders: 3,
      isCompleted: true, // All orders are completed by default
      category: 'Category 3',
      date: '2023-10-03',
    },
    {
      mealName: 'Pizza',
      numberOfOrders: 8,
      isCompleted: true, // All orders are completed by default
      category: 'Category 1',
      date: '2023-10-04',
    },
    {
      mealName: 'Pasta',
      numberOfOrders: 6,
      isCompleted: true, // All orders are completed by default
      category: 'Category 2',
      date: '2023-10-05',
    },
    {
      mealName: 'Burger & Fries',
      numberOfOrders: 12,
      isCompleted: true, // All orders are completed by default
      category: 'Category 3',
      date: '2023-10-06',
    },
  ]);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleDateFilterSelect = (filter) => {
    setSelectedDateFilter(filter);
    setDropdownOpen(false); // Close the dropdown after selection
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  // Filter orders based on search query and selected date filter
  const filteredOrders = orders
    .filter(
      (order) =>
        order.mealName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((order) => {
      const orderDate = new Date(order.date);
      const today = new Date();
      const timeDiff = today - orderDate;
      const diffDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

      if (selectedDateFilter === 'Latest') {
        return diffDays <= 1; // Show orders from the last 24 hours
      } else if (selectedDateFilter === 'Last Week') {
        return diffDays <= 7; // Show orders from the last 7 days
      } else if (selectedDateFilter === 'Last Month') {
        return diffDays <= 30; // Show orders from the last 30 days
      } else if (selectedDateFilter === 'Last Year') {
        return diffDays <= 365; // Show orders from the last 365 days
      } else if (selectedDateFilter === 'Overall') {
        return true; // Show all orders
      }
      return true;
    })
    .filter((order) => {
      if (selectedDate) {
        return order.date === selectedDate; // Show orders for the selected date
      }
      return true;
    });

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-semibold text-center mb-6">Complete Orders</h1>

      {/* Search bar with date filter and date picker */}
      <form className="max-w-lg mx-auto mb-6">
        {/* Desktop View: Filters and Search in one row */}
        <div className="hidden sm:flex items-center justify-center space-x-2">
          {/* Date Filter Dropdown */}
          <div className="relative z-20">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-900 bg-gray-100 border border-gray-300 rounded-s-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 dark:text-white dark:border-gray-600"
            >
              <span className="truncate max-w-[100px]">{selectedDateFilter}</span>
              <ChevronDown className="w-4 h-4 ms-2" />
            </button>
            {dropdownOpen && (
              <div className="absolute bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 max-h-60 overflow-y-auto z-30">
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                  {['Latest', 'Last Week', 'Last Month', 'Last Year', 'Overall'].map((option) => (
                    <li key={option}>
                      <button
                        type="button"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white w-full text-left truncate"
                        onClick={() => handleDateFilterSelect(option)}
                      >
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Date Picker */}
          <div className="relative w-full sm:w-auto">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </div>
            <input
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>

          {/* Search Input */}
          <div className="relative w-full">
            <input
              type="search"
              id="search-dropdown"
              className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-e-lg border-s-gray-50 border-s-2 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-s-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:border-blue-500"
              placeholder="Search Orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              required
            />
            <button
              type="submit"
              className="absolute top-0 end-0 p-2.5 text-sm font-medium h-full text-white bg-blue-700 rounded-e-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              <Search className="w-4 h-4" />
              <span className="sr-only">Search</span>
            </button>
          </div>
        </div>

        {/* Mobile View: Filters and Search stacked */}
        <div className="sm:hidden space-y-4">
          {/* Date Filter Dropdown */}
          <div className="relative z-20">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-900 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 dark:text-white dark:border-gray-600 w-full"
            >
              <span className="truncate max-w-[100px]">{selectedDateFilter}</span>
              <ChevronDown className="w-4 h-4 ms-2" />
            </button>
            {dropdownOpen && (
              <div className="absolute bg-white divide-y divide-gray-100 rounded-lg shadow w-full dark:bg-gray-700 max-h-60 overflow-y-auto z-30">
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                  {['Latest', 'Last Week', 'Last Month', 'Last Year', 'Overall'].map((option) => (
                    <li key={option}>
                      <button
                        type="button"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white w-full text-left truncate"
                        onClick={() => handleDateFilterSelect(option)}
                      >
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Date Picker */}
          <div className="relative w-full">
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </div>
            <input
              type="date"
              value={selectedDate}
              onChange={handleDateChange}
              className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            />
          </div>

          {/* Search Input */}
          <div className="relative w-full">
            <input
              type="search"
              id="search-dropdown"
              className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:border-blue-500"
              placeholder="Search Orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              required
            />
            <button
              type="submit"
              className="absolute top-0 end-0 p-2.5 text-sm font-medium h-full text-white bg-blue-700 rounded-e-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              <Search className="w-4 h-4" />
              <span className="sr-only">Search</span>
            </button>
          </div>
        </div>
      </form>

      {/* Orders table */}
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 hidden sm:table">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Meal Name</th>
              <th className="px-6 py-3">Number of Orders</th>
              <th className="px-6 py-3">Mark as Complete</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order, index) => (
              <tr
                key={index}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                  {order.mealName}
                </td>
                <td className="px-6 py-4">{order.numberOfOrders}</td>
                <td className="px-6 py-4 text-center">
                  <input
                    type="checkbox"
                    checked={true} // Always checked
                    readOnly // Make it read-only
                    className="text-blue-500 focus:ring-2 focus:ring-blue-500 cursor-not-allowed"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile view as stacked cards */}
        <div className="sm:hidden">
          {filteredOrders.map((order, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white"
            >
              <div className="flex justify-between mb-2">
                <strong>Meal:</strong>
                <span>{order.mealName}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Orders:</strong>
                <span>{order.numberOfOrders}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Status:</strong>
                <span>{order.isCompleted ? 'Completed' : 'Pending'}</span>
              </div>
              <div className="flex justify-between">
                <input
                  type="checkbox"
                  checked={true} // Always checked
                  readOnly // Make it read-only
                  className="text-blue-500 focus:ring-2 focus:ring-blue-500 cursor-not-allowed"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompleteOrders;