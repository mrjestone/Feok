import React from "react";
import TimeToNextDelivery from "./TimeToNextDelivery";

export default function NextDeliverySection() {
  return (
    <div className=" mt-8 w-full p-4 text-center bg-white sm:p-8 dark:bg-gray-800 dark:border-gray-700">
      <TimeToNextDelivery />
    </div>
  );
}
