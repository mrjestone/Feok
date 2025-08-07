import React from "react";

export default function ContactUs() {
  return (
    <div className="px-4 md:px-8 lg:px-16 max-w-screen-lg mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-6">
        Get in Touch with Us
      </h1>
      <p className="mt-3 text-gray-500 dark:text-gray-400">
        We love hearing from you! Whether you have questions, feedback, or
        suggestions, we're here to help. Below are the best ways to reach us:
      </p>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Customer Service & Support 
        </h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Have an issue with your order or need assistance? Our support team is
          available 7 days a week to ensure you get the help you need.
        </p>
        <ul className="mt-2 list-none space-y-1">
          <li>
            <strong>Phone:</strong> +255 741 980 461
          </li>
        </ul>
      </div>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Business Inquiries
        </h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          For partnership opportunities
          please reach out through our WhatsApp number.
        </p>
        <ul className="mt-2 list-none space-y-1">
          <li>
            <strong>WhatsApp:</strong> +255 749 482 622
          </li>
        </ul>
      </div>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Feedback
        </h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          We’re always looking for ways to improve our service. If you have
          feedback on how we can make your experience better, feel free to share
          it with us through the WhatsApp number above or directly through customer service & support number.
        </p>
      </div>
    </div>
  );
}
