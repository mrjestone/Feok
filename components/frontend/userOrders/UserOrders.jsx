'use client'

import { useState, useEffect, useContext } from 'react';
import { ChevronDown, Search, Calendar, Check, X, CircleDot } from 'lucide-react';
import { useRouter } from "next/navigation";
import { OrderContext } from '@/app/context/OrderContext';

const UserOrders = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDateFilter, setSelectedDateFilter] = useState('Overall');
  const [selectedDate, setSelectedDate] = useState('');
  const [orders, setOrders] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // Loading state
  
  const { setCart, setDeliveryAddress, setDeliveryTime, setRecipientPhone, setPaymentPhone, setRegPaymentPhoneName, setHasContainer, setContainerDetails } = useContext(OrderContext);
  const router = useRouter();

  // Fetch orders from the API
  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (searchQuery) queryParams.append("search", searchQuery);
      if (selectedDate) queryParams.append("date", selectedDate);
      if (selectedDateFilter !== 'Overall') queryParams.append("filter", selectedDateFilter);

      const res = await fetch(`/api/orders/userOrdersApi?${queryParams.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      } else {
        console.error("Failed to fetch orders");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Refetch orders when filters change
  useEffect(() => {
    fetchOrders();
  }, [searchQuery, selectedDate, selectedDateFilter]);

  // Handle date filter selection
  const handleDateFilterSelect = (filter) => {
    setSelectedDateFilter(filter);
    setDropdownOpen(false);
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  // Handle reuse order
  const handleReuseOrder = (order) => {
    setCart(order.meals.map(meal => ({
      mealId: meal.mealId,
      quantity: meal.quantity,
      name: meal.name,
      price: meal.price
    })));
    setDeliveryAddress(order.deliveryAddress);
    setDeliveryTime(order.deliveryTime);
    setRecipientPhone(order.recipientPhone);
    setPaymentPhone(order.paymentPhone);
    setRegPaymentPhoneName(order.regPaymentPhoneName);
    
    if (order.container && order.container.hasContainer) {
      setHasContainer(true);
      setContainerDetails({
        name: order.container.details.name,
        pictureUrl: order.container.details.pictureUrl,
        price: `Tsh ${order.container.details.price}`
      });
    } else {
      setHasContainer(false);
      setContainerDetails(null);
    }

    router.push('/reuseOrder');
  };

  // Handle order deletion
  const handleDeleteOrder = async (orderId) => {
    try {
      const res = await fetch('/api/orders/userOrdersApi', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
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

  // Loading modal component
  const LoadingModal = () => {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-blue-500"></div>
      </div>
    );
  };

  return (
    <div>
      {isLoading && <LoadingModal />} {/* Show loading modal while fetching */}
      <div className="container mx-auto p-6 dark:bg-gray-900 dark:text-white">
        {/* Desktop View - Table */}
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg hidden sm:block">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th className="px-6 py-3">Meals</th>
                <th className="px-6 py-3">Address</th>
                <th className="px-6 py-3">Cost</th>
                <th className="px-6 py-3">Time</th>
                <th className="px-6 py-3">Container</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center">
                    No orders found
                  </td>
                </tr>
              ) : (
                orders.map((order, index) => (
                  <tr key={index} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                    <td className="px-6 py-4">
                      {order.meals.map((meal, mealIndex) => (
                        <div key={mealIndex}>
                          {meal.name} ({meal.quantity})
                        </div>
                      ))}
                    </td>
                    <td className="px-6 py-4">
                      <div className="max-w-[100px] break-words">
                        {order.deliveryAddress}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-green-500 text-lg font-semibold">{order.totalPrice}</td>
                    <td className="px-6 py-4">{order.deliveryTime}</td>
                    <td className="px-6 py-4">
                      <div className="max-w-[100px] break-words">
                        {order.container.hasContainer ? (
                          `Container: ${order.container.details.name} (Tsh ${order.container.details.price})`
                        ) : (
                          "No container"
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-4 py-2 rounded-md ${getStatusColor(order)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleReuseOrder(order)} className="px-4 py-2 mr-2 rounded-md bg-blue-500 text-white">
                        Reuse
                      </button>
                      <button onClick={() => handleDeleteOrder(order._id)} className="px-4 py-2 rounded-md bg-red-500 text-white">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile View - Cards */}
        <div className="sm:hidden">
          {orders.length === 0 ? (
            <div className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white">
              <div className="text-center">No orders found</div>
            </div>
          ) : (
            orders.map((order, index) => (
              <div key={index} className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white">
                <div className="flex items-center justify-between mb-2">
                  <div><strong className="text-lg">Order Details</strong></div>
                  <div>
                    <span className={`px-4 py-2 rounded-md ${getStatusColor(order)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="flex items-center mb-2">
                  <CircleDot className="w-4 h-4 text-green-500 mr-2" />
                  <span>Meals:</span>
                </div>
                {order.meals.map((meal, mealIndex) => (
                  <div key={mealIndex} className="flex items-center mb-2 pl-6">
                    <span>{meal.name} ({meal.quantity})</span>
                  </div>
                ))}
                <div className="flex items-center mb-2">
                  <CircleDot className="w-4 h-4 text-green-500 mr-2" />
                  <span>Address: {order.deliveryAddress}</span>
                </div>
                <div className="flex items-center mb-2">
                  <CircleDot className="w-4 h-4 text-green-500 mr-2" />
                  <span>Cost: {order.totalPrice}</span>
                </div>
                <div className="flex items-center mb-2">
                  <CircleDot className="w-4 h-4 text-green-500 mr-2" />
                  <span>Time: {order.deliveryTime}</span>
                </div>
                <div className="flex items-center mb-2">
                  <span>Container: </span>
                  {order.container.hasContainer ? (
                    <span>{order.container.details.name} (Tsh {order.container.details.price})</span>
                  ) : (
                    <span>No container</span>
                  )}
                </div>
                <div className="flex items-center">
                  <button onClick={() => handleReuseOrder(order)} className="px-4 py-2 mr-2 rounded-md bg-blue-500 text-white">
                    Reuse
                  </button>
                  <button onClick={() => handleDeleteOrder(order._id)} className="px-4 py-2 rounded-md bg-red-500 text-white">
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

  function getStatusColor(order) {
    if (order.status === 'completed') return 'bg-green-500';
    if (order.status === 'approved') return 'bg-yellow-500';
    if (order.status === 'received') return 'bg-blue-500';
    if (order.status === 'declined') return 'bg-red-500';
    return 'bg-gray-500';
  }
};

export default UserOrders;