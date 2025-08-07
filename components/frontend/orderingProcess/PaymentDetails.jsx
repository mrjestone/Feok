// PaymentDetails.js
"use client";

import React, { useContext } from 'react';
import { Phone } from 'lucide-react'; // Importing the Phone icon from Lucide
import { OrderContext } from '@/app/context/OrderContext';

export default function PaymentDetails() {
  const { paymentPhone, setPaymentPhone, regPaymentPhoneName, setRegPaymentPhoneName } = useContext(OrderContext);

  const handlePhoneChange = (event) => {
    setPaymentPhone(event.target.value);
  };

  const handleNameChange = (event) => {
    setRegPaymentPhoneName(event.target.value);
  };

  return (
    <div>
      {/* Phone Number Form */}
      <form className="max-w-sm mx-4">
        <label htmlFor="phone-input" className="block mb-2 text-sm font-medium lg:text-2xl text-gray-900 dark:text-white">
          Payment Phone number:
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 start-0 top-0 flex items-center ps-3.5 pointer-events-none">
            <Phone className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </div>
          <input
            type="tel" // "tel" allows for a number-based keyboard while also accepting a phone number format
            id="phone-input"
            aria-describedby="helper-text-explanation"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
            placeholder="07-8678-5495"
            required
            value={paymentPhone}
            onChange={handlePhoneChange}
          />
        </div>
        <p id="helper-text-explanation" className="mt-2 text-sm lg:text-lg text-gray-500 dark:text-gray-400">
          Phone number that'll be used to pay for this order.
        </p>
      </form>

      {/* Name Input Form */}
      <form className="max-w-sm mx-4 mt-6">
        <label htmlFor="name-input" className="block mb-2 text-sm font-medium lg:text-2xl text-gray-900 dark:text-white">
          Registered Name:
        </label>
        <div className="relative">
          <input
            type="text"
            id="name-input"
            aria-describedby="name-helper-text"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="eg. Elizabeth Deus Buma"
            required
            value={regPaymentPhoneName}
            onChange={handleNameChange}
          />
        </div>
        <p id="name-helper-text" className="mt-2 text-sm lg:text-lg text-gray-500 dark:text-gray-400">
          Full name registered with the above phone number
        </p>
      </form>
    </div>
  );
}