import React from "react";

export default function CommingSoon({
  image_url,
  meal_name,
  meal_description,
}) {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
      <div>
        <img
          className="rounded-t-lg w-full"
          src={image_url || "/pilau.jpg"}
          alt={meal_name || "Meal Image"}
        />
      </div>
      <div className="p-5 flex flex-col h-full">
        <div>
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {meal_name || "name"}
          </h5>
        </div>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 flex-grow overflow-hidden">
          {meal_description || "Description of the meal."}
        </p>
      </div>
    </div>
  );
}
