"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";

const PendingOrders = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState({
    address: "All",
    meal: "All",
    category: "All",
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [nestedDropdownOpen, setNestedDropdownOpen] = useState({
    address: false,
    meal: false,
    category: false,
  });

  const [orders, setOrders] = useState([
    {
      username: "JohnDoe",
      mealName: "Ugali & Beef",
      numberOfMealsOrdered: 10,
      address: "Block 1",
      phone: "123-456-7890",
      time: "1300 - 1330",
      container: "Container 1",
      isCompleted: false,
    },
    {
      username: "JaneDoe",
      mealName: "Rice & Chicken",
      numberOfMealsOrdered: 5,
      address: "Block 2",
      phone: "987-654-3210",
      time: "1400 - 1430",
      container: "Container 2",
      isCompleted: false,
    },
    {
      username: "AliceSmith",
      mealName: "Pasta & Sauce",
      numberOfMealsOrdered: 3,
      address: "Block 3",
      phone: "555-123-4567",
      time: "1500 - 1530",
      container: "Container 3",
      isCompleted: false,
    },
    {
      username: "BobJohnson",
      mealName: "Chapati & Beans",
      numberOfMealsOrdered: 7,
      address: "Block 4",
      phone: "444-555-6666",
      time: "1600 - 1630",
      container: "Container 4",
      isCompleted: false,
    },
    {
      username: "CharlieBrown",
      mealName: "Pilau & Beef",
      numberOfMealsOrdered: 8,
      address: "Block 5",
      phone: "777-888-9999",
      time: "1700 - 1730",
      container: "Container 5",
      isCompleted: false,
    },
    {
      username: "EveAdams",
      mealName: "Fish & Chips",
      numberOfMealsOrdered: 2,
      address: "Block 6",
      phone: "111-222-3333",
      time: "1800 - 1830",
      container: "", // No container
      isCompleted: false,
    },
    {
      username: "FrankMiller",
      mealName: "Vegetable Curry",
      numberOfMealsOrdered: 4,
      address: "Block 7",
      phone: "999-888-7777",
      time: "1900 - 1930",
      container: "", // No container
      isCompleted: false,
    },
    {
      username: "GraceLee",
      mealName: "Fried Rice",
      numberOfMealsOrdered: 6,
      address: "Block 8",
      phone: "666-555-4444",
      time: "2000 - 2030",
      container: "", // No container
      isCompleted: false,
    },
    {
      username: "HenryFord",
      mealName: "Beef Stew",
      numberOfMealsOrdered: 9,
      address: "Block 9",
      phone: "333-222-1111",
      time: "2100 - 2130",
      container: "", // No container
      isCompleted: false,
    },
    {
      username: "IvyGreen",
      mealName: "Chicken Salad",
      numberOfMealsOrdered: 1,
      address: "Block 10",
      phone: "222-333-4444",
      time: "2200 - 2230",
      container: "", // No container
      isCompleted: false,
    },
  ]);

  const handleComplete = (index) => {
    const updatedOrders = [...orders];
    updatedOrders[index].isCompleted = !updatedOrders[index].isCompleted;
    setOrders(updatedOrders);
  };

  const handleFilterSelect = (filterType, value) => {
    setSelectedFilter({ ...selectedFilter, [filterType]: value });
    setNestedDropdownOpen({ ...nestedDropdownOpen, [filterType]: false });
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleNestedDropdown = (filterType) => {
    setNestedDropdownOpen({
      ...nestedDropdownOpen,
      [filterType]: !nestedDropdownOpen[filterType],
    });
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.mealName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.time.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto p-6 dark:bg-gray-900 dark:text-white">
      <h1 className="text-2xl font-semibold text-center mb-6">
        Pending Orders
      </h1>

      {/* Search and Dropdown */}
      <form
        className="max-w-lg mx-auto mb-6"
        onSubmit={(e) => e.preventDefault()} // Prevent form submission
      >
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-2">
          {/* Single Dropdown with Nested Options */}
          <div className="relative w-full sm:w-auto">
            <button
              type="button" // Prevent form submission
              onClick={toggleDropdown}
              className="flex items-center justify-between w-full sm:w-44 py-2.5 px-4 text-sm font-medium text-white bg-gray-700 border border-gray-600 rounded-lg hover:bg-gray-600 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-800"
            >
              <span>Filters</span>
              <ChevronDown className="w-4 h-4 ms-2" />
            </button>
            {dropdownOpen && (
              <div className="absolute z-10 bg-gray-700 divide-y divide-gray-600 rounded-lg shadow w-full sm:w-44 mt-1 dark:bg-gray-700">
                <ul className="py-2 text-sm text-gray-200">
                  {/* Address Filter */}
                  <li>
                    <button
                      type="button" // Prevent form submission
                      onClick={() => toggleNestedDropdown("address")}
                      className="flex items-center justify-between w-full px-4 py-2 hover:bg-gray-600"
                    >
                      Address
                      <ChevronDown className="w-4 h-4 ms-2" />
                    </button>
                    {nestedDropdownOpen.address && (
                      <div className="absolute z-20 bg-gray-700 divide-y divide-gray-600 rounded-lg shadow w-full sm:w-44 left-0 sm:left-full top-0 mt-0 sm:mt-1 dark:bg-gray-700">
                        <ul className="py-2 text-sm text-gray-200">
                          {["Block 1", "Block 2", "Block 3", "All"].map(
                            (address) => (
                              <li key={address}>
                                <button
                                  type="button" // Prevent form submission
                                  className="block px-4 py-2 w-full text-left hover:bg-gray-600"
                                  onClick={() =>
                                    handleFilterSelect("address", address)
                                  }
                                >
                                  {address}
                                </button>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                  </li>

                  {/* Meal Filter */}
                  <li>
                    <button
                      type="button" // Prevent form submission
                      onClick={() => toggleNestedDropdown("meal")}
                      className="flex items-center justify-between w-full px-4 py-2 hover:bg-gray-600"
                    >
                      Meal
                      <ChevronDown className="w-4 h-4 ms-2" />
                    </button>
                    {nestedDropdownOpen.meal && (
                      <div className="absolute z-20 bg-gray-700 divide-y divide-gray-600 rounded-lg shadow w-full sm:w-44 left-0 sm:left-full top-0 mt-0 sm:mt-1 dark:bg-gray-700">
                        <ul className="py-2 text-sm text-gray-200">
                          {["Meal 1", "Meal 2", "Meal 3", "All"].map((meal) => (
                            <li key={meal}>
                              <button
                                type="button" // Prevent form submission
                                className="block px-4 py-2 w-full text-left hover:bg-gray-600"
                                onClick={() => handleFilterSelect("meal", meal)}
                              >
                                {meal}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>

                  {/* Category Filter */}
                  <li>
                    <button
                      type="button" // Prevent form submission
                      onClick={() => toggleNestedDropdown("category")}
                      className="flex items-center justify-between w-full px-4 py-2 hover:bg-gray-600"
                    >
                      Category
                      <ChevronDown className="w-4 h-4 ms-2" />
                    </button>
                    {nestedDropdownOpen.category && (
                      <div className="absolute z-20 bg-gray-700 divide-y divide-gray-600 rounded-lg shadow w-full sm:w-44 left-0 sm:left-full top-0 mt-0 sm:mt-1 dark:bg-gray-700">
                        <ul className="py-2 text-sm text-gray-200">
                          {[
                            "Category 1",
                            "Category 2",
                            "Category 3",
                            "All",
                          ].map((category) => (
                            <li key={category}>
                              <button
                                type="button" // Prevent form submission
                                className="block px-4 py-2 w-full text-left hover:bg-gray-600"
                                onClick={() =>
                                  handleFilterSelect("category", category)
                                }
                              >
                                {category}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Search Input */}
          <div className="relative w-full">
            <input
              type="search"
              className="block p-2.5 w-full text-sm text-white bg-gray-700 border border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Search Orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="absolute top-0 end-0 p-2.5 text-sm font-medium h-full text-white bg-blue-700 rounded-e-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              <Search className="w-4 h-4" />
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
              <th className="px-6 py-3">Complete</th>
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
                      checked={order.container !== ""}
                      disabled
                    />
                  )}
                  {order.container && (
                    <span className="ml-2">{order.container}</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleComplete(index)}
                    className={`px-4 py-2 rounded-md ${
                      order.isCompleted ? "bg-green-500" : "bg-red-500"
                    } text-white`}
                  >
                    {order.isCompleted ? "Completed" : "Complete"}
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
              {order.isCompleted ? "Completed" : "Pending"}
            </div>
            <div>
              <button
                className={`w-full py-2 rounded-md ${
                  order.isCompleted ? "bg-green-500" : "bg-red-500"
                } text-white`}
                onClick={() => handleComplete(index)}
              >
                {order.isCompleted ? "Completed" : "Complete"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PendingOrders;
