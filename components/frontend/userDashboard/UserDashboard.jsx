'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, Calendar } from 'lucide-react';

export default function UserDashboard() {
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalSpendings, setTotalSpendings] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/orders/userDashboard');
        const data = await response.json();
        setTotalOrders(data.totalOrders);
        setTotalSpendings(data.totalSpendings);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      {/* Main container for centering content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dashboard Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-gray-900 dark:text-white">Your Dashboard</h1>
        </div>

        {/* Loading Modal */}
        {isLoading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-blue-500"></div>
          </div>
        )}

        {/* Stats Section */}
        <div className="grid grid-cols-1 lg:mt-24 sm:grid-cols-2 lg:grid-cols-2 gap-8 mt-8 justify-center">
          <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Orders</p>
            <p className="text-3xl font-semibold">{totalOrders}</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Spendings</p>
            <p className="text-4xl font-semibold">{totalSpendings.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}