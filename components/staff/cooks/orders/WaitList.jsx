'use client';

import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react'; // Import ChevronDown and Search icons

const ReceivedOrders = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Meals');
  const [orders, setOrders] = useState([
    {
      mealName: 'Ugali & Beef',
      numberOfOrders: 10,
      isCompleted: false,
      category: 'Category 1',
    },
    {
      mealName: 'Pilau & Chicken',
      numberOfOrders: 5,
      isCompleted: false,
      category: 'Category 2',
    },
    {
      mealName: 'Sushi',
      numberOfOrders: 3,
      isCompleted: false,
      category: 'Category 3',
    },
    {
      mealName: 'Pizza',
      numberOfOrders: 8,
      isCompleted: false,
      category: 'Category 1',
    },
    {
      mealName: 'Pasta',
      numberOfOrders: 6,
      isCompleted: false,
      category: 'Category 2',
    },
    {
      mealName: 'Burger & Fries',
      numberOfOrders: 12,
      isCompleted: false,
      category: 'Category 3',
    },
  ]);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectAll, setSelectAll] = useState(false); // Track if all orders are selected

  const handleComplete = (index) => {
    const updatedOrders = [...orders];
    updatedOrders[index].isCompleted = !updatedOrders[index].isCompleted;
    setOrders(updatedOrders);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setDropdownOpen(false); // Close the dropdown after selection
  };

  const handleMarkAllCompleted = () => {
    const updatedOrders = orders.map((order) => ({ ...order, isCompleted: true }));
    setOrders(updatedOrders);
    setSelectAll(true);
  };

  const handleUnmarkAllCompleted = () => {
    const updatedOrders = orders.map((order) => ({ ...order, isCompleted: false }));
    setOrders(updatedOrders);
    setSelectAll(false);
  };

  // Filter orders based on search query and selected category
  const filteredOrders = orders
    .filter(
      (order) =>
        order.mealName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(
      (order) => selectedCategory === 'All Meals' || order.category === selectedCategory
    );

  // Calculate the total number of orders
  const totalOrders = orders.reduce((total, order) => total + order.numberOfOrders, 0);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-semibold text-center mb-6">Received Orders</h1>

      {/* Dashboard Card */}
      <div className="flex justify-center items-center mb-6">
        <div className="bg-blue-500 text-white p-6 rounded-lg shadow-md text-center w-full max-w-md">
          <strong className="text-xl">Total Orders:</strong> 
          <span className="text-3xl block mt-2">{totalOrders}</span>
        </div>
      </div>

      {/* Search bar with categories */}
      <form className="max-w-lg mx-auto mb-6">
        <div className="flex items-center justify-center space-x-2">
          {/* Category Dropdown */}
          <div className="relative z-20">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-900 bg-gray-100 border border-gray-300 rounded-s-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 dark:text-white dark:border-gray-600"
            >
              <span className="truncate max-w-[100px]">{selectedCategory}</span>
              <ChevronDown className="w-4 h-4 ms-2" />
            </button>
            {dropdownOpen && (
              <div className="absolute bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 max-h-60 overflow-y-auto z-30">
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white w-full text-left truncate"
                      onClick={() => handleCategorySelect('All Meals')}
                    >
                      All Meals
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white w-full text-left truncate"
                      onClick={() => handleCategorySelect('Category 1')}
                    >
                      Category 1
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white w-full text-left truncate"
                      onClick={() => handleCategorySelect('Category 2')}
                    >
                      Category 2
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white w-full text-left truncate"
                      onClick={() => handleCategorySelect('Category 3')}
                    >
                      Category 3
                    </button>
                  </li>
                </ul>
              </div>
            )}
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
      </form>

      {/* Mark All as Complete / Unmark All */}
      <div className="flex justify-center mb-4">
        <button
          onClick={selectAll ? handleUnmarkAllCompleted : handleMarkAllCompleted}
          className={`${
            selectAll ? 'bg-red-500' : 'bg-green-500'
          } text-white p-2 rounded-md`}
        >
          {selectAll ? 'Unmark All as Complete' : 'Mark All as Complete'}
        </button>
      </div>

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
                    checked={order.isCompleted}
                    onChange={() => handleComplete(index)}
                    className="text-blue-500 focus:ring-2 focus:ring-blue-500"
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
                  checked={order.isCompleted}
                  onChange={() => handleComplete(index)}
                  className="text-blue-500 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReceivedOrders;