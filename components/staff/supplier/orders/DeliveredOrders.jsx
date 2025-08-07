'use client';

import { useState } from 'react';
import { ChevronDown, Search, Calendar } from 'lucide-react'; // Import ChevronDown, Search, and Calendar icons

const DeliveredOrders = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDateFilter, setSelectedDateFilter] = useState('Overall');
  const [selectedDate, setSelectedDate] = useState('');
  const [orders, setOrders] = useState([
    {
      username: 'JohnDoe',
      mealName: 'Ugali & Beef',
      numberOfMealsOrdered: 10,
      address: 'Block 1',
      phone: '123-456-7890',
      time: '1300 - 1330',
      container: 'Container 1',
      isCompleted: true, // All orders are completed by default
      date: '2023-10-01',
    },
    {
      username: 'JaneDoe',
      mealName: 'Rice & Chicken',
      numberOfMealsOrdered: 5,
      address: 'Block 2',
      phone: '987-654-3210',
      time: '1400 - 1430',
      container: 'Container 2',
      isCompleted: true, // All orders are completed by default
      date: '2023-10-02',
    },
    {
      username: 'AliceSmith',
      mealName: 'Pasta & Sauce',
      numberOfMealsOrdered: 3,
      address: 'Block 3',
      phone: '555-123-4567',
      time: '1500 - 1530',
      container: 'Container 3',
      isCompleted: true, // All orders are completed by default
      date: '2023-10-03',
    },
    {
      username: 'BobJohnson',
      mealName: 'Chapati & Beans',
      numberOfMealsOrdered: 7,
      address: 'Block 4',
      phone: '444-555-6666',
      time: '1600 - 1630',
      container: 'Container 4',
      isCompleted: true, // All orders are completed by default
      date: '2023-10-04',
    },
    {
      username: 'CharlieBrown',
      mealName: 'Pilau & Beef',
      numberOfMealsOrdered: 8,
      address: 'Block 5',
      phone: '777-888-9999',
      time: '1700 - 1730',
      container: 'Container 5',
      isCompleted: true, // All orders are completed by default
      date: '2023-10-05',
    },
    {
      username: 'EveAdams',
      mealName: 'Fish & Chips',
      numberOfMealsOrdered: 2,
      address: 'Block 6',
      phone: '111-222-3333',
      time: '1800 - 1830',
      container: '', // No container
      isCompleted: true, // All orders are completed by default
      date: '2023-10-06',
    },
    {
      username: 'FrankMiller',
      mealName: 'Vegetable Curry',
      numberOfMealsOrdered: 4,
      address: 'Block 7',
      phone: '999-888-7777',
      time: '1900 - 1930',
      container: '', // No container
      isCompleted: true, // All orders are completed by default
      date: '2023-10-07',
    },
    {
      username: 'GraceLee',
      mealName: 'Fried Rice',
      numberOfMealsOrdered: 6,
      address: 'Block 8',
      phone: '666-555-4444',
      time: '2000 - 2030',
      container: '', // No container
      isCompleted: true, // All orders are completed by default
      date: '2023-10-08',
    },
    {
      username: 'HenryFord',
      mealName: 'Beef Stew',
      numberOfMealsOrdered: 9,
      address: 'Block 9',
      phone: '333-222-1111',
      time: '2100 - 2130',
      container: '', // No container
      isCompleted: true, // All orders are completed by default
      date: '2023-10-09',
    },
    {
      username: 'IvyGreen',
      mealName: 'Chicken Salad',
      numberOfMealsOrdered: 1,
      address: 'Block 10',
      phone: '222-333-4444',
      time: '2200 - 2230',
      container: '', // No container
      isCompleted: true, // All orders are completed by default
      date: '2023-10-10',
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
        order.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.mealName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.time.toLowerCase().includes(searchQuery.toLowerCase())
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
    <div className="container mx-auto p-6 dark:bg-gray-900 dark:text-white">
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

      {/* Orders Table for Desktop */}
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg hidden sm:block">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Username</th>
              <th className="px-6 py-3">Meals</th>
              <th className="px-6 py-3">Address</th>
              <th className="px-6 py-3">Phone</th>
              <th className="px-6 py-3">Time</th>
              <th className="px-6 py-3">Container</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order, index) => (
              <tr
                key={index}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                <td className="px-6 py-4">{order.username}</td>
                <td className="px-6 py-4">{order.numberOfMealsOrdered}</td>
                <td className="px-6 py-4">{order.address}</td>
                <td className="px-6 py-4">{order.phone}</td>
                <td className="px-6 py-4">{order.time}</td>
                <td className="px-6 py-4">
                  {order.container && (
                    <input
                      type="checkbox"
                      checked={order.container !== ''}
                      disabled
                      className="accent-green-500" // Green checkbox for containers
                    />
                  )}
                  {order.container && <span className="ml-2">{order.container}</span>}
                </td>
                <td className="px-6 py-4">
                  <button
                    disabled
                    className="px-4 py-2 rounded-md bg-green-500 text-white cursor-not-allowed"
                  >
                    Completed
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile View as Cards */}
      <div className="sm:hidden">
        {filteredOrders.map((order, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white"
          >
            <div className="mb-2">
              <strong>Username:</strong> {order.username}
            </div>
            <div className="mb-2">
              <strong>Meals:</strong> {order.numberOfMealsOrdered}
            </div>
            <div className="mb-2">
              <strong>Address:</strong> {order.address}
            </div>
            <div className="mb-2">
              <strong>Phone:</strong> {order.phone}
            </div>
            <div className="mb-2">
              <strong>Time:</strong> {order.time}
            </div>
            {/* Only show Container field if the order has a container */}
            {order.container && (
              <div className="mb-2">
                <strong className="text-blue-500">Container:</strong>{" "}
                <span className="text-blue-500">{order.container}</span>
              </div>
            )}
            <div className="mb-2">
              <strong>Status:</strong>{" "}
              <button
                disabled
                className="px-4 py-2 rounded-md bg-green-500 text-white cursor-not-allowed"
              >
                Completed
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeliveredOrders;