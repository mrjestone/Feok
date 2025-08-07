'use client'
import { useState, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const ApprovedOrders = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/orders/getAllOrders?category=approved`);
      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }
      const data = await response.json();
      const activeOrders = data.filter(order => !order.isCompleted && order.isApproved);
      setOrders(activeOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisapprove = async (id) => {
    try {
      const response = await fetch(`/api/orders/${id}/disapprove`, {
        method: 'PATCH',
      });
      if (!response.ok) {
        throw new Error('Failed to disapprove order');
      }
      await fetchOrders();
    } catch (error) {
      console.error(error);
    }
  };

  const handleComplete = async (id) => {
    try {
      const response = await fetch(`/api/orders/${id}/complete`, {
        method: 'PATCH',
      });
      if (!response.ok) {
        throw new Error('Failed to complete order');
      }
      await fetchOrders();
    } catch (error) {
      console.error(error);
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
        <h1 className="text-2xl font-semibold text-center mb-6">Approved Orders</h1>

        {/* Orders table */}
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 hidden sm:table">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th className="px-6 py-3">Username</th>
                <th className="px-6 py-3">Amount Paid</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Disapprove</th>
                <th className="px-6 py-3">Complete</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center">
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
                      <div className="text-sm text-gray-600 dark:text-gray-400">{order.phoneNumber}</div>
                    </td>
                    <td className="px-6 py-4">{order.cost}</td>
                    <td className="px-6 py-4">
                      <span className={`px-4 py-2 rounded-md ${getStatusColor(order)}`}>
                        {getStatusText(order)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        className="bg-red-500 text-white p-2 rounded"
                        onClick={() => handleDisapprove(order._id)}
                        disabled={!order.isApproved}
                      >
                        Disapprove
                      </button>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        className={`bg-green-600 text-white p-2 rounded ${
                          order.isCompleted ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                        onClick={() => handleComplete(order._id)}
                        disabled={order.isCompleted}
                      >
                        Complete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Mobile view as stacked cards */}
          <div className="sm:hidden">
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
                  <div className="flex justify-between mb-2">
                    <strong>Username:</strong>
                    <span>{order.username}</span>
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
                    <strong>Status:</strong>
                    <span className={`px-4 py-2 rounded-md ${getStatusColor(order)}`}>
                      {getStatusText(order)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2"> {/* Use flex and gap for the buttons */}
                    <button
                      className="bg-red-500 text-white px-3 py-1.5 rounded text-sm flex-1"  // added px-3 py-1.5 rounded text-sm flex-1
                      onClick={() => handleDisapprove(order._id)}
                      disabled={!order.isApproved}
                    >
                      Disapprove
                    </button>
                    <button
                      className={`bg-green-600 text-white px-3 py-1.5 rounded text-sm flex-1 ${   // added px-3 py-1.5 rounded text-sm flex-1
                        order.isCompleted ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                      onClick={() => handleComplete(order._id)}
                      disabled={order.isCompleted}
                    >
                      Complete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );

  function getStatusColor(order) {
    if (order.isCompleted) return 'bg-green-500';
    if (order.isApproved) return 'bg-yellow-500';
    if (order.isDeclined) return 'bg-red-500';
    return 'bg-blue-500';
  }

  function getStatusText(order) {
    if (order.isCompleted) return 'Completed';
    if (order.isApproved) return 'Approved';
    if (order.isDeclined) return 'Declined';
    return 'Received';
  }
};

export default ApprovedOrders;