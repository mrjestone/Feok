"use client";

import { useState } from "react";
import Cart from "./Cart";
import Address from "./Address";
import DeliveryTime from "./DeliveryTime";
import RecipientPhoneNumber from "./RecipeintPhoneNumber";
import PaymentDetails from "./PaymentDetails";
import HowToPay from "./HowToPay";
import Review from "./Review";


const Stepper = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    if (currentStep < 7) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleStepClick = (step) => {
    setCurrentStep(step);
  };

  const renderContent = () => {
    switch (currentStep) {
      case 1:
        return <Cart />;
      case 2:
        return <Address onNext={handleNext} />;
      case 3:
        return <DeliveryTime />;
      case 4:
        return <RecipientPhoneNumber />;
      case 5:
        return <PaymentDetails />;
      case 6:
        return <HowToPay />;
      case 7:
        return <Review />;
      default:
        return <div>Step 1: Personal Info</div>;
    }
  };

  return (
    <div className="stepper-container max-w-3xl mx-auto px-4 py-6">
      {/* Stepper Progress */}
      <ol className="flex gap-6 items-center w-full text-xl font-medium text-center text-gray-500 dark:text-gray-400 sm:text-2xl">
        {["Cart", "Address", "Time", "Phone", "Payments", "How To Pay", "Review"].map((label, index) => (
          <li
            key={index}
            className={`flex items-center cursor-pointer ${
              currentStep === index + 1
                ? "text-blue-600 lg:text-3xl dark:text-blue-500"
                : "text-gray-500 dark:text-gray-400"
            }`}
            onClick={() => handleStepClick(index + 1)}
          >
            {currentStep === index + 1 ? (
              <span className="flex flex-col items-center sm:after:hidden after:mx-2 after:text-gray-200 dark:after:text-gray-500">
                <span className="me-2">{index + 1}</span>
                {label}
              </span>
            ) : (
              <span className="flex items-center">{index + 1}</span>
            )}
          </li>
        ))}
      </ol>

      {/* Step Content */}
      <div className="step-content mt-6">{renderContent()}</div>

      {/* Next Button (Only Show if Not on Review Step) */}
      {currentStep !== 7 && currentStep !== 2 && (
  <div className="flex justify-center mt-6">
    <button
      onClick={handleNext}
      className={`w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 sm:px-4 sm:py-2 md:px-6 md:py-3 text-xl sm:text-lg`}
    >
      {currentStep === 6 ? "Review Order" : "Next"}
    </button>
  </div>
)}
    </div>
  );
};

export default Stepper;
