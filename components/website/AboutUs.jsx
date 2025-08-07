import React from "react";

export default function AboutUs() {
  return (
    <div className="px-4 md:px-8 lg:px-16 max-w-screen-lg mx-auto">
      <p className="mt-3 text-gray-500 dark:text-gray-400 first-line:uppercase first-line:tracking-widest first-letter:text-7xl first-letter:font-bold first-letter:text-gray-900 dark:first-letter:text-gray-100 first-letter:me-3 first-letter:float-start">
      Feok is dedicated to personalize food delivery for people with busy schedules. Whether you're a student, a professional, or anyone with little time to spare, our mission is simple: to make food delivery seamless, flexible, and reliable. We focus solely on what matters most,getting your food to you at the time that works for you, without hidden delivery fees.
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-6">
        <p className="mb-3 text-gray-500 dark:text-gray-400">
          Feok operates through an online experience through our app where you can easily place an order, choose your delivery time, and have your food delivered straight to your door. Unlike traditional food delivery services, we don't own any restaurants, nor do we partner with them directly. We are 100% focused on ensuring that food reaches you on time.
        </p>
        <p className="mb-3 text-gray-500 dark:text-gray-400">
          No Delivery Charges: At Feok, we believe that delivery should be straightforward, and that means no hidden fees. We're able to provide such an experience by cutting unnecessary complexities that comes with partnering with local restaurants. Most delivery services are hightly constful due to additional delviery Charges.
        </p>
        <p className="mb-3 text-gray-500 dark:text-gray-400">
          Flexible Delivery Times: We understand the value of your time. That's why we let you choose when you want your food delivered.
        </p>
        <p className="mb-3 text-gray-500 dark:text-gray-400">
          Local Service Units: Feok operates through service centers led by our dedicated teams, ensuring efficient operations and timely deliveries in your area.
        </p>
      </div>
      <p className="mb-3 text-gray-500 dark:text-gray-400">
        We’re here to give you the convenience of food delivery, minus the extra costs and complexities. At Feok, your satisfaction is our top priority, and we are constantly improving our services to serve you better.
      </p>
    </div>
  );
}
