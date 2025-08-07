'use client'
import { useState, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const DeclinedOrders = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/orders/getAllOrders?category=declined`);
      if (!response.ok) throw new Error('Failed to fetch orders');
      const data = await response.json();

      const declinedOrders = data.filter(order => order.isDeclined);
      setOrders(declinedOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      const response = await fetch(`/api/orders/${id}/approve`, {
        method: 'PATCH',
      });
      if (!response.ok) throw new Error('Failed to approve order');
      await fetchOrders();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteOrder = async (orderId) => {
    try {
      const res = await fetch(`/api/orders/deleteOrder/${orderId}`, { // Changed API endpoint here
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },

      });

      if (res.ok) {
        setOrders(orders.filter(order => order._id !== orderId));
      } else {
        console.error("Failed to delete order");
      }
    } catch (error) {
      console.error("Error deleting order:", error);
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
        <h1 className="text-2xl font-semibold text-center mb-6">Declined Orders</h1>

        {/* Desktop Table */}
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg hidden sm:block">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th className="px-6 py-3 w-1/3">Username</th>
                <th className="px-6 py-3 w-1/3">Amount Paid</th>
                <th className="px-6 py-3 w-1/3 text-center">Actions</th>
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
                orders.map((order) => (
                  <tr
                    key={order._id}
                    className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      <div>{order.username}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{order.fullName}</div>
                      <div className="text-xs text-gray-400">{order.phoneNumber}</div>
                    </td>
                    <td className="px-6 py-4">{order.cost}</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          className="bg-green-500 text-white px-3 py-1.5 rounded text-sm"
                          onClick={() => handleApprove(order._id)}
                        >
                          Approve
                        </button>
                        <button
                          className="bg-red-500 text-white px-3 py-1.5 rounded text-sm"
                          onClick={() => handleDeleteOrder(order._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="block sm:hidden">
          {orders.length === 0 ? (
            <div className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white">
              <div className="text-center">No orders found</div>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white"
              >
                <div className="mb-2">
                  <strong>Username:</strong>
                  <div>{order.username}</div>
                </div>
                <div className="mb-2">
                  <strong>Full Name:</strong>
                  <div>{order.fullName}</div>
                </div>
                <div className="mb-2">
                  <strong>Phone:</strong>
                  <div>{order.phoneNumber}</div>
                </div>
                <div className="mb-2">
                  <strong>Amount Paid:</strong>
                  <div>{order.cost}</div>
                </div>
                <div className="flex justify-between gap-2">
                  <button
                    className="bg-green-500 text-white p-2 rounded flex-1 text-sm"
                    onClick={() => handleApprove(order._id)}
                  >
                    Approve
                  </button>
                  <button
                    className="bg-red-500 text-white p-2 rounded flex-1 text-sm"
                    onClick={() => handleDeleteOrder(order._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DeclinedOrders;