// Review.js
"use client";
import React, { useState, useEffect, useContext } from "react";
import Cart from "./Cart";
import Address from "./Address";
import DeliveryTime from "./DeliveryTime";
import RecipientPhoneNumber from "./RecipeintPhoneNumber";
import { CheckCircle } from "lucide-react";
import PaymentDetails from "./PaymentDetails";
import { OrderContext } from "@/app/context/OrderContext";
import axios from "axios";
import { useRouter } from "next/navigation";

const Review = () => {
  const {
    cart,
    deliveryAddress,
    deliveryTime,
    recipientPhone,
    paymentPhone,
    regPaymentPhoneName,
    hasContainer,
    containerDetails,
    setHasContainer,
    setContainerDetails,
    clearCart,
    validateAddress,
  } = useContext(OrderContext);

  const [isValidationModalOpen, setIsValidationModalOpen] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isCarouselModalOpen, setIsCarouselModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCheckboxChecked1, setIsCheckboxChecked1] = useState(false);
  const [isCheckboxChecked2, setIsCheckboxChecked2] = useState(hasContainer || false);
  const [containerQuantity, setContainerQuantity] = useState(1); // New state for container quantity
  const router = useRouter();

  const images = [
    {
      src: "/chombo1.jpeg",
      alt: "chombo1",
      price: "Tsh 1500",
      name: "Pilau Container",
    },
    {
      src: "/chombo2.jpeg",
      alt: "chombo2",
      price: "Tsh 2000",
      name: "Wali Container",
    },
    {
      src: "/chombo3.jpeg",
      alt: "chombo3",
      price: "Tsh 1000",
      name: "Tambi Container",
    },
  ];

  const handleRemoveContainer = () => {
    setHasContainer(false);
    setContainerDetails(null);
    setIsCheckboxChecked2(false);
    setContainerQuantity(1); // Reset quantity when container is removed
  };

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  const handleCheckboxChange = (event) => {
    const { id } = event.target;
    if (id === "default-checkbox-1") {
      setIsCheckboxChecked1(!isCheckboxChecked1);
    }
    if (id === "default-checkbox-2") {
      setIsCarouselModalOpen(!isCarouselModalOpen);
      setIsCheckboxChecked2(!isCarouselModalOpen);
      setHasContainer(!isCarouselModalOpen);
      if (!isCarouselModalOpen) {
        setContainerQuantity(1); // Reset quantity when container is added
      }
    }
  };

  useEffect(() => {
    setHasContainer(isCheckboxChecked2);
  }, [isCheckboxChecked2]);

  useEffect(() => {
    if (!isCarouselModalOpen) {
      if (activeIndex === 0) {
        setContainerDetails({
          name: "chombo1",
          pictureUrl: "/chombo1.jpeg",
          price: "Tsh 1500",
        });
      }
      if (activeIndex === 1) {
        setContainerDetails({
          name: "chombo2",
          pictureUrl: "/chombo2.jpeg",
          price: "Tsh 2000",
        });
      }
      if (activeIndex === 2) {
        setContainerDetails({
          name: "chombo3",
          pictureUrl: "/chombo3.jpeg",
          price: "Tsh 1000",
        });
      }
    }
  }, [isCarouselModalOpen]);

  const handleImageSelect = (index) => {
    setSelectedItem(images[index]);
    setIsCarouselModalOpen(false);
    setIsCheckboxChecked2(true);
    setHasContainer(true);
    setContainerQuantity(1); // Reset quantity when selecting a new container
  };

  const handleEditClick = (item) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
    setIsCarouselModalOpen(false);
  };

  const renderContent = () => {
    switch (selectedItem) {
      case "Cart":
        return <Cart />;
      case "Address":
        return <Address isInEditMode={true} />;
      case "DeliveryTime":
        return <DeliveryTime />;
      case "RecipientPhoneNumber":
        return <RecipientPhoneNumber />;
      case "PaymentDetails":
        return <PaymentDetails />;
      default:
        return null;
    }
  };

  const validateOrder = () => {
    const errors = [];

    if (cart.length === 0) errors.push("Cart is empty");
    if (!deliveryTime) errors.push("Delivery Time");
    if (!recipientPhone) errors.push("Recipient Phone");
    if (!paymentPhone) errors.push("Payment Phone");
    if (!regPaymentPhoneName) errors.push("Registered Payment Phone Name");

    const addressValidation = validateAddress();
    if (!addressValidation.isValid) {
      errors.push(
        ...addressValidation.errors.map((field) => `Address ${field}`)
      );
    }

    return { isValid: errors.length === 0, errors };
  };

  const handleSubmitOrder = async () => {
    const { isValid, errors } = validateOrder();

    if (!isValid) {
      setValidationErrors(errors);
      setIsValidationModalOpen(true);
      return;
    }

    setIsModalOpen(true);

    const orderData = {
      meals: cart.map((item) => ({
        mealId: item.mealId,
        quantity: item.quantity,
        name: item.name,
        price: item.price,
      })),
      container: hasContainer
        ? {
            hasContainer: true,
            details: {
              name: containerDetails.name,
              price: parseFloat(containerDetails.price.replace("Tsh ", "")),
              quantity: containerQuantity,
            },
          }
        : { hasContainer: false },
      deliveryAddress: deliveryAddress,
      deliveryTime: deliveryTime,
      recipientPhone: recipientPhone,
      paymentPhone: paymentPhone,
      regPaymentPhoneName: regPaymentPhoneName,
      totalPrice: calculateTotalPrice(),
    };

    try {
      const response = await axios.post(
        "/api/orders/createNewOrder",
        orderData
      );

      if (response.status === 200 || response.status === 201) {
        console.log("Order submitted successfully!");
        clearCart();
        setIsRedirecting(true);
        router.push("/home");
      } else {
        console.error("Error submitting order:", response.status);
        alert("There was an error submitting your order. Please try again.");
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error("Error submitting order:", error);
      alert("There was an error submitting your order. Please try again.");
      setIsModalOpen(false);
    }
  };

  const handleOkClick = () => {
    setIsRedirecting(true);
    router.push("/home");
  };

  useEffect(() => {
    if (isRedirecting) {
      router.push("/home");
    }
  }, [isRedirecting, router]);

  const handleContainerSelect = (index) => {
    setActiveIndex(index);
    setHasContainer(true);
    setIsCheckboxChecked2(true);
    setContainerDetails({
      name: images[index].name,
      pictureUrl: images[index].src,
      price: images[index].price,
    });
    setIsCarouselModalOpen(false);
    setContainerQuantity(1); // Reset quantity when selecting a new container
  };

  const calculateTotalPrice = () => {
    let mealCost = cart.reduce(
      (acc, item) => {
        if (typeof item.price === 'number' && typeof item.quantity === 'number') {
          return acc + item.price * item.quantity;
        }
        return acc;
      },
      0
    );
    
    let containerCost = 0;
    if (hasContainer && containerDetails && typeof containerDetails.price === 'string') {
      const price = parseFloat(containerDetails.price.replace("Tsh ", ""));
      containerCost = price * containerQuantity;
    }
    
    return mealCost + containerCost;
  };

  const handleQuantityChange = (type) => {
    if (type === 'increment') {
      setContainerQuantity(prev => prev + 1);
    } else if (type === 'decrement' && containerQuantity > 1) {
      setContainerQuantity(prev => prev - 1);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-semibold text-center mb-6">
        Review and Submit Order
      </h1>

      {/* Desktop View (Table) */}
      <div className="hidden sm:block">
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <tbody>
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td
                  className="px-6 py-4 font-medium text-gray-900 dark:text-white break-words"
                  style={{ width: "30%" }}
                >
                  Items
                </td>
                <td className="px-6 py-4" style={{ width: "70%" }}>
                  {cart.map((item) => (
                    <div key={item.mealId}>
                      {item.name} (Amount: {item.quantity}, Cost: Tsh{" "}{item.price * item.quantity})
                    </div>
                  ))}
                </td>
                 <td className="px-6 py-4 text-right">
                  <button
                    className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                    onClick={() => handleEditClick("Cart")}
                  >
                    Edit
                  </button>
                </td>
              </tr>
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td
                  className="px-6 py-4 font-medium text-gray-900 dark:text-white break-words"
                  style={{ width: "30%" }}
                >
                  Delivery Address
                </td>
                <td className="px-6 py-4" style={{ width: "70%" }}>
                  {deliveryAddress || "No address selected"}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                    onClick={() => handleEditClick("Address")}
                  >
                    Edit
                  </button>
                </td>
              </tr>
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td
                  className="px-6 py-4 font-medium text-gray-900 dark:text-white break-words"
                  style={{ width: "30%" }}
                >
                  Delivery Time
                </td>
                <td className="px-6 py-4" style={{ width: "70%" }}>
                  {deliveryTime || "No time selected"}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                    onClick={() => handleEditClick("DeliveryTime")}
                  >
                    Edit
                  </button>
                </td>
              </tr>
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td
                  className="px-6 py-4 font-medium text-gray-900 dark:text-white break-words"
                  style={{ width: "30%" }}
                >
                  Recipient's contact
                </td>
                <td className="px-6 py-4" style={{ width: "70%" }}>
                  {recipientPhone || "No phone number provided"}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                    onClick={() => handleEditClick("RecipientPhoneNumber")}
                  >
                    Edit
                  </button>
                </td>
              </tr>
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td
                  className="px-6 py-4 font-medium text-gray-900 dark:text-white break-words"
                  style={{ width: "30%" }}
                >
                  Payment Number (PN)
                </td>
                <td className="px-6 py-4" style={{ width: "70%" }}>
                  {paymentPhone || "No payment number provided"}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                    onClick={() => handleEditClick("PaymentDetails")}
                  >
                    Edit
                  </button>
                </td>
              </tr>
              <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td
                  className="px-6 py-4 font-medium text-gray-900 dark:text-white break-words"
                  style={{ width: "30%" }}
                >
                  PN's registered name
                </td>
                <td className="px-6 py-4" style={{ width: "70%" }}>
                  {regPaymentPhoneName || "No registered name provided"}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                    onClick={() => handleEditClick("PaymentDetails")}
                  >
                    Edit
                  </button>
                </td>
              </tr>
              {hasContainer && containerDetails && (
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                  <td
                    className="px-6 py-4 font-medium text-gray-900 dark:text-white break-words"
                    style={{ width: "30%" }}
                  >
                    Container
                  </td>
                  <td className="px-6 py-4" style={{ width: "70%" }}>
                    {containerDetails.name} (Price: {containerDetails.price})
                  </td>
                  <td className="px-6 py-4 text-right ">
                    <button
                      className="font-medium text-blue-600 dark:text-blue-500 hover:underline mr-2"
                      onClick={() => setIsCarouselModalOpen(true)}
                    >
                      Edit
                    </button>
                    <button
                      className="font-medium text-red-600 dark:text-red-500 hover:underline"
                      onClick={handleRemoveContainer}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile View (Stacked Cards) */}
      <div className="sm:hidden">
        <div className="bg-white shadow-lg rounded-lg mb-4 p-6 dark:bg-gray-700 dark:text-white">
          <div className="flex justify-between mb-4">
            <strong>Items:</strong>
            <div>
              {cart.map((item) => (
                <div key={item.mealId}>
                  {item.name} (Amount: {item.quantity}, Cost: Tsh{" "}{item.price * item.quantity})
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
          <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 w-full"
              onClick={() => handleEditClick("Cart")}
            >
              Edit
            </button>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg mb-4 p-6 dark:bg-gray-700 dark:text-white">
          <div className="flex justify-between mb-4">
            <strong>Delivery Address:</strong>
            <span>{deliveryAddress || "No address selected"}</span>
          </div>
          <div className="flex justify-center">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 w-full"
              onClick={() => handleEditClick("Address")}
            >
              Edit
            </button>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg mb-4 p-6 dark:bg-gray-700 dark:text-white">
          <div className="flex justify-between mb-4">
            <strong>Delivery Time:</strong>
            <span>{deliveryTime || "No time selected"}</span>
          </div>
          <div className="flex justify-center">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 w-full"
              onClick={() => handleEditClick("DeliveryTime")}
            >
              Edit
            </button>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg mb-4 p-6 dark:bg-gray-700 dark:text-white">
          <div className="flex justify-between mb-4">
            <strong>Recipient's Contact:</strong>
            <span>{recipientPhone || "No phone number provided"}</span>
          </div>
          <div className="flex justify-center">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 w-full"
              onClick={() => handleEditClick("RecipientPhoneNumber")}
            >
              Edit
            </button>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg mb-4 p-6 dark:bg-gray-700 dark:text-white">
          <div className="flex justify-between mb-4">
            <strong>Payment Number (PN):</strong>
            <span>{paymentPhone || "No payment number provided"}</span>
          </div>
          <div className="flex justify-center">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 w-full"
              onClick={() => handleEditClick("PaymentDetails")}
            >
              Edit
            </button>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg mb-4 p-6 dark:bg-gray-700 dark:text-white">
          <div className="flex justify-between mb-4">
            <strong>PN's Registered Name:</strong>
            <span>{regPaymentPhoneName || "No registered name provided"}</span>
          </div>
          <div className="flex justify-center">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 w-full"
              onClick={() => handleEditClick("PaymentDetails")}
            >
              Edit
            </button>
          </div>
        </div>
        {hasContainer && containerDetails && (
          <div className="bg-white shadow-lg rounded-lg mb-4 p-6 dark:bg-gray-700 dark:text-white">
            <div className="flex justify-between mb-4">
              <strong>Container:</strong>
              <span>
                {containerDetails.name} (Price: {containerDetails.price})
              </span>
            </div>
            <div className="flex justify-center space-x-2">
              {" "}
              {/* Add space-x-2 for horizontal spacing */}
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-300 w-full"
                onClick={() => setIsCarouselModalOpen(true)}
              >
                Edit
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition duration-300 w-full"
                onClick={handleRemoveContainer}
              >
                Remove
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Checkboxes */}
      <div className="mt-4 flex justify-center items-center space-x-12">
        <div className="flex items-center">
        </div>
        <div className="flex items-center">
          <input
            id="default-checkbox-2"
            type="checkbox"
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
            checked={isCheckboxChecked2}
            onChange={handleCheckboxChange}
          />
          <label
            htmlFor="default-checkbox-2"
            className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
          >
            Add Container
          </label>
        </div>
      </div>

      {/* Carousel Modal */}
      {isCarouselModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-md sm:max-w-lg md:max-w-xl bg-gray-500 rounded-lg p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Carousel */}
            <div className="relative w-full h-96 overflow-hidden">
              {images.map((image, index) => (
                <div
                  key={index}
                  className={`${activeIndex === index ? "block" : "hidden"}`}
                >
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg z-20">
                    {image.price}
                  </div>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-[350px] object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Carousel Controls */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-4">
              <button
                onClick={prevSlide}
                className="bg-white text-gray-900 rounded-full p-2 shadow-lg hover:bg-gray-200"
              >
                Prev
              </button>
              <button
                onClick={nextSlide}
                className="bg-white text-gray-900 rounded-full p-2 shadow-lg hover:bg-gray-200"
              >
                Next
              </button>
            </div>

            {/* Choose This Container Checkbox */}
            <div className="flex items-center justify-center mb-16">
              <input
                type="radio"
                id="choose-this-container"
                name="choose-this-container"
                className="mr-2"
                onChange={() => handleContainerSelect(activeIndex)}
              />
              <label
                htmlFor="choose-this-container"
                className="text-sm font-medium"
              >
                Choose this container
            
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Validation Modal */}
      {isValidationModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="relative w-full max-w-md bg-gray-800 text-white rounded-lg p-6 sm:p-8 overflow-hidden">
            <div className="flex flex-col items-center">
              <h2 className="text-2xl font-semibold mt-4">
                Please fill in the required fields:
              </h2>
              <ul className="mt-4">
                {validationErrors.map((error, index) => (
                  <li key={index} className="mb-2">
                    {error}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => {
                    setIsValidationModalOpen(false);
                    setValidationErrors([]);
                  }}
                  className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-md"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Total Display Section */}
      <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
        {hasContainer && containerDetails && (
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-gray-900 dark:text-white">
              Container:
            </span>
            <div className="flex items-center">
              <img
                src={containerDetails.pictureUrl}
                alt={containerDetails.name}
                className="w-8 h-8 mr-2 rounded-full"
              />
              <span className="text-gray-900 dark:text-white">
                {containerDetails.name} ({containerDetails.price} x {containerQuantity})
              </span>
            </div>
          </div>
        )}
        
        {hasContainer && containerDetails && (
          <div className="flex justify-end items-center space-x-2">
            <button
              className="font-medium text-blue-600 dark:text-blue-500 hover:underline mr-2"
              onClick={() => setIsCarouselModalOpen(true)}
            >
              Edit
            </button>
            <button
              className="font-medium text-red-600 dark:text-red-500 hover:underline"
              onClick={handleRemoveContainer}
            >
              Remove Container
            </button>
            
            {/* Quantity controls */}
            <div className="flex items-center ml-4">
              <button
                onClick={() => handleQuantityChange('decrement')}
                className="px-2 py-1 bg-blue-500 rounded-l hover:bg-gray-300"
              >
                -
              </button>
              <span className="px-2 py-1 bg-gray-500">{containerQuantity}</span>
              <button
                onClick={() => handleQuantityChange('increment')}
                className="px-2 py-1 bg-blue-500 rounded-r hover:bg-gray-300"
              >
                +
              </button>
            </div>
          </div>
        )}
        
        <h3 className="font-semibold text-xl dark:text-white mt-2">
          Total: Tsh {calculateTotalPrice()}
        </h3>
      </div>

      {/* Submit button */}
      <div className="container mx-auto p-6">
        <div className="flex justify-center mt-4">
          <button
            onClick={handleSubmitOrder}
            className="px-6 py-3 bg-blue-600 text-white rounded-md"
          >
            SUBMIT ORDER
          </button>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
            <div className="relative w-full max-w-md bg-gray-800 text-white rounded-lg p-6 sm:p-8 overflow-hidden">
              <div className="flex flex-col items-center">
                <CheckCircle className="text-green-500 w-16 h-16 animate-pulse" />
                <h2 className="text-2xl font-semibold mt-4">
                  Order successfully submitted
                </h2>

                <div className="mt-6 flex justify-center">
                  <button
                    onClick={handleOkClick}
                    className="w-full sm:w-auto px-8 py-3 bg-green-600 text-white rounded-md"
                  >
                    OK
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Editing Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl bg-gray-700 rounded-lg p-6 sm:p-8 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {renderContent()}

            <div className="flex justify-center mt-6">
              <button
                onClick={closeModal}
                className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-md"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Review;