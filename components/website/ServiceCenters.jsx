import React from "react";

export default function ServiceCenters() {
  return (
    <div className="px-4 md:px-8 lg:px-16 max-w-screen-lg mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-6">
         Service Centers
      </h1>
      <p className="mt-3 text-gray-500 dark:text-gray-400">
        Feok is building a network of service centers designed to bring you fast, reliable, and efficient food delivery. We’re excited to expand and offer our services to even more locations soon.
      </p>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Service Center Locations
        </h2>
        <ul className="mt-2 text-gray-500 dark:text-gray-400 list-inside">
          <li>1. University of Dodoma (CIVE)</li>
          <li>2. Dodoma - Swaswa</li>
          <li>3. Dodoma - Mlimwa</li>
          <li>4. Mipango - Chuo chat Mipango</li>  
        </ul>
      </div>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          How Our Service Centers Operate
        </h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Each of our service centers is run by a  team that ensures smooth operations in your location. They are designed to provide the best possible service, from processing orders to handling deliveries. Our goal is to provide consistent, high-quality service at every center.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-4">
          <p className="mb-3 text-gray-500 dark:text-gray-400">
            <strong>Efficient Operations:</strong> Each service center is carefully managed to ensure fast order processing and timely deliveries.
          </p>
          <p className="mb-3 text-gray-500 dark:text-gray-400">
            <strong>Local Teams:</strong> Our teams are familiar with the local neighborhoods and communities, which means they know how to ensure the best and quickest delivery route.
          </p>
          <p className="mb-3 text-gray-500 dark:text-gray-400">
            <strong>Admin Oversight:</strong> Every service center is led by an experienced admin who manages operations, ensures customer satisfaction, and oversees the team.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          What Makes Our Service Centers Unique
        </h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Feok’s service centers are designed to give you a personalized, fast, and seamless food delivery experience. Here’s what makes them stand out:
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mt-4">
          <p className="mb-3 text-gray-500 dark:text-gray-400">
            <strong>Local Expertise:</strong> Our team members are part of your local community, and they know the best routes and neighborhoods to ensure your food arrives on time.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Join  Feok's Team at Our Service Centers
        </h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          We’re always looking for passionate and dedicated individuals to join our team at our service centers. If you're interested in contributing to our mission and working with our team, check out our Contact page to learn more about how we can be reached.
        </p>
      </div>
    </div>
  );
}
