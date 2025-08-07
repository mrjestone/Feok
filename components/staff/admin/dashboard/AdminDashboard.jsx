'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, Calendar } from 'lucide-react';

export default function AdminDashboard() {
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalSales, setTotalSales] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/orders/adminDashboard');
        
        if (!response.ok) {
          throw new Error('Failed to fetch admin stats');
        }
        
        const data = await response.json();
        setTotalOrders(data.totalOrders);
        setTotalSales(data.totalSales);
      } catch (error) {
        console.error("Error fetching admin stats:", error);
        // You might want to show an error message to the user here
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAdminStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       

        {/* Loading Modal */}
        {isLoading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-blue-500"></div>
          </div>
        )}

        {/* Stats Section */}
        <div className="grid grid-cols-1 lg:mt-24 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8 justify-center">
          {/* Total Orders Card */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-8 rounded-lg shadow-lg text-white text-center flex-grow min-w-[200px]">
            <p className="text-sm text-gray-100">Total Orders</p>
            <p className="text-3xl font-semibold">{totalOrders}</p>
          </div>

          {/* Total Sales Card */}
          <div className="bg-gradient-to-r from-green-500 to-teal-600 p-8 rounded-lg shadow-lg text-white text-center flex-grow min-w-[200px]">
            <p className="text-sm text-gray-100">Total Sales</p>
            <p className="text-3xl font-semibold">{totalSales.toLocaleString()}</p>
          </div>
        </div>

        {/* Meal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
          {/* Meal cards remain unchanged */}
        </div>
      </div>
    </div>
  );
}