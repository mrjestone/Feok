// Cart.js
"use client";

import React, { useContext } from "react";
import { Plus, Minus } from "lucide-react"; // Import the icons
import { OrderContext } from "@/app/context/OrderContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart } = useContext(OrderContext);

  // Calculate the total cost of the cart
  const totalCost = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="relative shadow-md sm:rounded-lg">
      <div className="overflow-x-auto sm:overflow-x-visible">
        <div className="w-full">
          {cart.map((item) => (
            <div key={item.mealId} className="bg-white dark:bg-gray-900 border-b dark:border-gray-700 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="relative sm:w-20 sm:h-20 w-10 h-10 mr-3">
                    <img
                      src={item.image || "/chips.jpg"} // Use item.image or a default
                      alt={item.name}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900 dark:text-white">{item.name}</span>
                    <span className="text-gray-500 dark:text-gray-400">{item.price}</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.mealId, Math.max(item.quantity - 1, 0))}
                    disabled={item.quantity <= 1}
                    className="bg-gray-100 ml-5 dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600 hover:bg-gray-200 border border-gray-300 rounded-s-lg p-3 h-11 focus:ring-gray-100 dark:focus:ring-gray-700 focus:ring-2 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Minus className="w-3 h-3 text-gray-900 dark:text-white" />
                  </button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => {
                      const value = e.target.value;
                      const quantity = value ? parseInt(value, 10) : 0;
                      updateQuantity(item.mealId, Math.max(quantity, 0));
                    }}
                    className="bg-gray-50 border-x-0 border-gray-300 h-11 text-center text-gray-900 text-sm focus:ring-blue-500 focus:border-blue-500 block w-8 lg:w-24 py-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    inputMode="numeric"
                    pattern="[0-9]*"
                  />
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.mealId, item.quantity + 1)}
                    className="bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600 hover:bg-gray-200 border border-gray-300 rounded-e-lg p-3 h-11 focus:ring-gray-100 dark:focus:ring-gray-700 focus:ring-2 focus:outline-none"
                  >
                    <Plus className="w-3 h-3 text-gray-900 dark:text-white" />
                  </button>
                </div>
                <div className="flex items-center ml-5"> {/* Added margin-left to create space */}
                  <button
                    className="font-medium text-red-600 dark:text-red-500 hover:underline"
                    onClick={() => removeFromCart(item.mealId)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4 flex text-green-500 justify-end font-bold text-lg">
        Total Cost: Ths {totalCost.toFixed(2)}
      </div>
    </div>
  );
}