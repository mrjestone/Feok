'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react'; // Import ChevronDown icon

const StaffMembers = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewType, setViewType] = useState('Latest Earnings');
  const [orders, setOrders] = useState([
    { username: 'wali_nyama', fullName: 'Wali Nyama', phoneNumber: '0786785498', cost: 'Tsh 1500', role: 'Cook' },
    { username: 'elisabeth_deus', fullName: 'Elizabeth Deus Buma', phoneNumber: '0786785495', cost: 'Tsh 2000', role: 'Driver' },
    { username: 'john_doe', fullName: 'John Doe', phoneNumber: '0786785497', cost: 'Tsh 1200', role: 'Supplier' },
    { username: 'mary_jane', fullName: 'Mary Jane', phoneNumber: '0786785496', cost: 'Tsh 1700', role: 'Cook' },
    { username: 'jane_smith', fullName: 'Jane Smith', phoneNumber: '0786785493', cost: 'Tsh 1600', role: 'Driver' },
    { username: 'peter_parker', fullName: 'Peter Parker', phoneNumber: '0786785492', cost: 'Tsh 1800', role: 'Cook' },
    { username: 'tony_stark', fullName: 'Tony Stark', phoneNumber: '0786785491', cost: 'Tsh 2000', role: 'Supplier' },
    { username: 'bruce_wayne', fullName: 'Bruce Wayne', phoneNumber: '0786785490', cost: 'Tsh 2500', role: 'Driver' },
    { username: 'clark_kent', fullName: 'Clark Kent', phoneNumber: '0786785489', cost: 'Tsh 2200', role: 'Supplier' },
    { username: 'steve_rogers', fullName: 'Steve Rogers', phoneNumber: '0786785488', cost: 'Tsh 2100', role: 'Cook' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility
  const [newStaff, setNewStaff] = useState({
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    role: 'Cook',
  });


  const handleCreateStaff = () => {
    console.log('New staff created:', newStaff);
    // Logic to create new staff member can go here
    setIsModalOpen(false); // Close modal after submission
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewStaff((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const filteredOrders = orders.filter(
    (order) => selectedCategory === 'All' || order.role === selectedCategory
  );

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-semibold text-center mb-6"> Staff Members</h1>

      {/* 'Create New Staff Member' Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setIsModalOpen(true)} // Show the modal when the button is clicked
          className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition duration-300"
        >
          Create New Staff Member
        </button>
      </div>

      {/* Modal for creating new staff */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="bg-gray-700 p-6 rounded-lg shadow-md max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4 text-white">Create New Staff Member</h2>
            <form>
              <div className="mb-4">
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-200">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={newStaff.fullName}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-200">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={newStaff.email}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="password" className="block text-sm font-medium text-gray-200">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={newStaff.password}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-200">Phone Number</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={newStaff.phoneNumber}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md focus:ring-blue-500 focus:border-blue-500"
                  inputMode="tel" // Triggers phone number keyboard
                />
              </div>
              <div className="mb-4">
                <label htmlFor="role" className="block text-sm font-medium text-gray-200">Role</label>
                <select
                  id="role"
                  name="role"
                  value={newStaff.role}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Cook">Cook</option>
                  <option value="Driver">Driver</option>
                  <option value="Supplier">Supplier</option>
                </select>
              </div>
              <div className="flex justify-center gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)} // Close modal without creating staff
                  className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateStaff} // Handle the staff creation logic
                  className="px-6 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800"
                >
                  Create Staff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* Orders table */}
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-00 dark:text-gray-400 hidden sm:table">
          <thead className="text-xs text-gray-700 uppercase bg-gray-700 dark:bg-gray-800 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Username</th>
              <th className="px-6 py-3">{viewType}</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order, index) => (
              <tr
                key={index}
                className="bg-gray-800 border-b dark:bg-gray-800 dark:border-gray-600 hover:bg-gray-700 dark:hover:bg-gray-700"
              >
                <td className="px-6 py-4 font-medium text-gray-200 dark:text-white">
                  <div>{order.username}</div>
                  <div className="text-sm text-gray-400 dark:text-gray-300">{order.fullName}</div>
                  <div className="text-xs text-gray-500">{order.phoneNumber}</div>
                </td>
                <td className="px-6 py-4">{order.cost}</td>
                <td className="px-6 py-4 text-center">
                  <button
                    className="bg-yellow-500 text-white p-2 rounded"
                    onClick={() => console.log(`Editing order: ${orders[index].username}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-blue-700 text-white p-2 rounded mx-2"
                    onClick={() => console.log(`Locking order: ${orders[index].username}`)}
                  >
                    Lock
                  </button>
                  <button
                    className="bg-red-600 text-white p-2 rounded"
                    onClick={() => console.log(`Deleting order: ${orders[index].username}`)}
                  >
                    Delete
                  </button>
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
              className="bg-gray-800 shadow-md rounded-lg mb-4 p-4 dark:bg-gray-700 dark:text-white"
            >
              <div className="flex justify-between mb-2">
                <strong>Username:</strong>
                <span>{order.username}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Full Name:</strong>
                <span>{order.fullName}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Phone:</strong>
                <span>{order.phoneNumber}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Amount Paid:</strong>
                <span>{order.cost}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Role:</strong>
                <span>{order.role}</span>
              </div>
              <div className="flex justify-between">
                <button
                  className="bg-yellow-500 text-white p-2 rounded"
                  onClick={() => console.log(`Editing order: ${orders[index].username}`)}
                >
                  Edit
                </button>
                <button
                  className="bg-blue-700 text-white p-2 rounded mx-2"
                  onClick={() => console.log(`Locking order: ${orders[index].username}`)}
                >
                  Lock
                </button>
                <button
                  className="bg-red-600 text-white p-2 rounded"
                  onClick={() => console.log(`Deleting order: ${orders[index].username}`)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StaffMembers;
