'use client'
import { useState, useEffect } from 'react';
import { ChevronDown, Search, Calendar } from 'lucide-react';

const CompletedOrders = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/orders/getAllOrders?category=completed`);
      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }
      const data = await response.json();
      const completedOrders = data.filter(order => order.isCompleted);
      setOrders(completedOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const LoadingModal = () => {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-blue-500"></div>
      </div>
    );
  };

  return (
    <div>
      {isLoading && <LoadingModal />}
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-semibold text-center mb-6">Completed Orders</h1>

        {/* Mobile View - Cards */}
        <div className="sm:hidden">
          {orders.length === 0 ? (
            <div className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white">
              <div className="text-center">No orders found</div>
            </div>
          ) : (
            orders.map((order, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white"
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
                  <strong>Recipient Phone:</strong>
                  <span>{order.recipientPhone}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <strong>Amount Paid:</strong>
                  <span>{order.cost}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop View - Table */}
        <div className="hidden sm:block relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th className="px-6 py-3">Username</th>
                <th className="px-6 py-3">Amount Paid</th>
                <th className="px-6 py-3">Recipient Phone</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center">
                    No orders found
                  </td>
                </tr>
              ) : (
                orders.map((order, index) => (
                  <tr
                    key={index}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      <div>{order.username}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{order.fullName}</div>
                      <div className="text-xs text-gray-400">{order.phoneNumber}</div>
                    </td>
                    <td className="px-6 py-4">{order.cost}</td>
                    <td className="px-6 py-4">{order.recipientPhone}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompletedOrders;