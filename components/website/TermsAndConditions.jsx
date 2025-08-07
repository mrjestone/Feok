import React from "react";

export default function TermsAndConditions() {
  return (
    <div className="px-4 md:px-8 lg:px-16 max-w-screen-lg mx-auto">
      <p className="mt-3 text-gray-500 dark:text-gray-400 first-line:uppercase first-line:tracking-widest first-letter:text-7xl first-letter:font-bold first-letter:text-gray-900 dark:first-letter:text-gray-100 first-letter:me-3 first-letter:float-start">
        Welcome to Feok! By accessing or using Feok, you agree to be bound by these Terms and Conditions. Please read them carefully.
      </p>

      <div className="mt-8">
        {/* Section 1: Introduction */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">1. Overview</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          Feok is a food delivery service that provides flexible, on-demand food delivery solutions with no hidden delivery charges. By using our platform, you agree to the following terms regarding our services, payment, and delivery.
        </p>

        {/* Section 2: User Eligibility */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">2. User Eligibility</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          You must be at least 18 years old to use our services. By using Feok, you confirm that you meet this requirement.
        </p>

        {/* Section 3: Account Registration */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">3. Account Registration</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          You may need to create an account to place an order. You are responsible for ensuring your account information is accurate and up-to-date.
        </p>

        {/* Section 4: Payment */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">4. Payment</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          Payment must be made in full before your food is prepared and delivered. Feok accepts various forms of payment, and by completing the payment, you authorize us to charge your selected method.
        </p>

        {/* Section 5: Delivery */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">5. Delivery</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          Feok strives to provide timely deliveries, but we cannot guarantee exact delivery times due to factors such as traffic or weather. It is your responsibility to provide accurate delivery information.
        </p>

        {/* Section 6: Service Modifications */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">6. Service Modifications</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          Feok reserves the right to modify or discontinue our services at any time, without prior notice. We may also update these Terms, and such updates will take effect immediately upon posting.
        </p>

        {/* Section 7: Limitation of Liability */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">7. Limitation of Liability</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          Feok is not liable for damages resulting from delays or missed deliveries. Our liability is limited to the amount paid for your order.
        </p>

        {/* Section 8: Governing Law */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">8. Governing Law</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          These Terms are governed by the laws of the jurisdiction in which Feok operates, and any disputes will be resolved in the courts of that jurisdiction.
        </p>

        {/* Section 9: Contact Information */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">9. Contact Us</h2>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          If you have any questions or concerns, feel free to contact us at [support@feok.com]. By using our services, you acknowledge that you have read and agreed to these Terms and Conditions.
        </p>
      </div>
    </div>
  );
}
