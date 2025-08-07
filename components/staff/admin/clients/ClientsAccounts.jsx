'use client';

import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react'; // Import ChevronDown and Search icons

const ClientsAccounts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Latest');
  const [clients, setClients] = useState([
    {
      username: 'wali_nyama',
      fullName: 'Wali Nyama',
      phoneNumber: '0786785498',
      orders: [
        { orderId: 1, date: '2025-01-01', cost: 'Tsh 1500' },
        { orderId: 2, date: '2025-01-05', cost: 'Tsh 1700' },
      ],
      isSuspended: false,
    },
    {
      username: 'elisabeth_deus',
      fullName: 'Elizabeth Deus Buma',
      phoneNumber: '0786785495',
      orders: [{ orderId: 1, date: '2025-01-10', cost: 'Tsh 2000' }],
      isSuspended: false,
    },
    {
      username: 'john_doe',
      fullName: 'John Doe',
      phoneNumber: '0786785497',
      orders: [
        { orderId: 1, date: '2025-01-03', cost: 'Tsh 1200' },
        { orderId: 2, date: '2025-01-12', cost: 'Tsh 1400' },
      ],
      isSuspended: false,
    },
    {
      username: 'mary_jane',
      fullName: 'Mary Jane',
      phoneNumber: '0786785496',
      orders: [{ orderId: 1, date: '2025-01-15', cost: 'Tsh 1700' }],
      isSuspended: false,
    },
  ]);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSuspend = (index) => {
    const updatedClients = [...clients];
    updatedClients[index].isSuspended = true;
    setClients(updatedClients);
  };

  const handleBlock = (index) => {
    const updatedClients = [...clients];
    updatedClients[index].isSuspended = false;
    setClients(updatedClients);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setDropdownOpen(false); // Close the dropdown after selection
  };

  // Filter clients based on search query and selected category
  const filteredClients = clients
    .filter(
      (client) =>
        client.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.fullName.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((client) =>
      selectedCategory === 'Latest'
        ? client.orders.length > 0 && new Date(client.orders[client.orders.length - 1].date) >= new Date('2025-01-01')
        : true
    );

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-semibold text-center mb-6">Client Accounts</h1>

      {/* Search bar with categories */}
      <form className="max-w-lg mx-auto mb-6">
        <div className="flex items-center space-x-2">
          {/* Category Dropdown */}
          <div className="relative z-20">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-900 bg-gray-100 border border-gray-300 rounded-s-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 dark:text-white dark:border-gray-600"
            >
              {selectedCategory}{' '}
              <ChevronDown className="w-4 h-4 ms-2" />
            </button>
            {dropdownOpen && (
              <div className="absolute bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 max-h-60 overflow-y-auto z-30">
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      onClick={() => handleCategorySelect('Latest')}
                    >
                      Latest
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      onClick={() => handleCategorySelect('Overall')}
                    >
                      Overall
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
              placeholder="Search Clients..."
              value={searchQuery}
              onChange={handleSearchChange}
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

      {/* Clients table */}
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 hidden sm:table">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Username</th>
              <th className="px-6 py-3">Number of Orders</th>
              <th className="px-6 py-3">Amount Paid</th>
              <th className="px-6 py-3">Suspend</th>
              <th className="px-6 py-3">Block</th>
            </tr>
          </thead>
          <tbody>
            {filteredClients.map((client, index) => (
              <tr
                key={index}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                  <div>{client.username}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{client.fullName}</div>
                  <div className="text-xs text-gray-400">{client.phoneNumber}</div>
                </td>
                <td className="px-6 py-4">{client.orders.length}</td>
                <td className="px-6 py-4">
                  {client.orders.reduce((acc, order) => acc + parseInt(order.cost.replace('Tsh ', '').replace(',', '')), 0)}
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    className={`${
                      client.isSuspended ? 'bg-gray-500' : 'bg-red-500'
                    } text-white p-2 rounded`}
                    onClick={() => handleSuspend(index)}
                    disabled={client.isSuspended}
                  >
                    Suspend
                  </button>
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    className="bg-gray-500 text-white p-2 rounded"
                    onClick={() => handleBlock(index)}
                  >
                    Block
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile view as stacked cards */}
        <div className="sm:hidden">
          {filteredClients.map((client, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white"
            >
              <div className="flex justify-between mb-2">
                <strong>Username:</strong>
                <span>{client.username}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Full Name:</strong>
                <span>{client.fullName}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Phone:</strong>
                <span>{client.phoneNumber}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Number of Orders:</strong>
                <span>{client.orders.length}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Status:</strong>
                <span>{client.isSuspended ? 'Suspended' : 'Active'}</span>
              </div>
              <div className="flex justify-between">
                <button
                  className={`${
                    client.isSuspended ? 'bg-gray-500' : 'bg-red-500'
                  } text-white p-2 rounded`}
                  onClick={() => handleSuspend(index)}
                  disabled={client.isSuspended}
                >
                  Suspend
                </button>
                <button
                  className="bg-gray-500 text-white p-2 rounded ml-2"
                  onClick={() => handleBlock(index)}
                >
                  Block
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientsAccounts;
