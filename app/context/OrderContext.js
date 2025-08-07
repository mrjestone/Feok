// OrderContext.js
"use client";

import { createContext, useState, useEffect } from 'react';

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  // State variables to manage the order
  const [cart, setCart] = useState([]); // Array of {mealId, quantity, name, price, image}
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [paymentPhone, setPaymentPhone] = useState('');
  const [regPaymentPhoneName, setRegPaymentPhoneName] = useState('');
  const [hasContainer, setHasContainer] = useState(false);
  const [containerDetails, setContainerDetails] = useState(null); // {name, pictureUrl, price}
  const [totalPrice, setTotalPrice] = useState(0);

  // Function to add a meal to the cart
  const addToCart = (meal) => {
    // Check if the meal is already in the cart
    const existingMealIndex = cart.findIndex(item => item.mealId === meal.mealId);

    if (existingMealIndex > -1) {
      // If the meal exists, update the quantity
      const updatedCart = [...cart];
      updatedCart[existingMealIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      // If the meal doesn't exist, add it to the cart with a quantity of 1
      setCart([...cart, { ...meal, quantity: 1 }]);
    }
  };

  // Function to remove a meal from the cart
    const removeFromCart = (mealId) => {
        setCart(cart.filter(item => item.mealId !== mealId));
    };

  // Function to update the quantity of a meal in the cart
  const updateQuantity = (mealId, quantity) => {
    setCart(
      cart.map(item =>
        item.mealId === mealId ? { ...item, quantity: parseInt(quantity, 10) } : item
      )
    );
  };

  // Function to clear the cart
  const clearCart = () => {
    setCart([]);
  };

  // Function to calculate the total price
  useEffect(() => {
    const newTotalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    setTotalPrice(newTotalPrice);
  }, [cart]);

   // Address validation
   const validateAddress = () => {
    const addressParts = deliveryAddress.split(', ');
    const errors = [];
    
    if (addressParts.length !== 4) {
      errors.push("Invalid address format");
      return { isValid: false, errors };
    }
    
    const [blockPart, floorPart, sidePart, roomPart] = addressParts;
    
    if (!blockPart.startsWith('Block ') || !blockPart.replace('Block ', '').trim()) {
      errors.push("Block");
    }
    
    if (!floorPart || !floorPart.trim()) {
      errors.push("Floor");
    }
    
    if (!sidePart.startsWith('Side ') || !sidePart.replace('Side ', '').trim()) {
      errors.push("Side");
    }
    
    if (!roomPart.startsWith('Room ') || !roomPart.replace('Room ', '').trim()) {
      errors.push("Room");
    }

    return { isValid: errors.length === 0, errors };
  };

   // Order validation
   const validateOrder = () => {
    const errors = [];
    
    // Existing validations
    if (cart.length === 0) errors.push("Cart is empty");
    if (!deliveryTime) errors.push("Delivery Time");
    if (!recipientPhone) errors.push("Recipient Phone");
    if (!paymentPhone) errors.push("Payment Phone");
    if (!regPaymentPhoneName) errors.push("Registered Payment Phone Name");

    // Address validation
    const addressValidation = validateAddress();
    if (!addressValidation.isValid) {
      errors.push(...addressValidation.errors.map(field => `Address ${field}`));
    }

    return { isValid: errors.length === 0, errors };
  };

    //Provider Value
  const value = {
    cart,
    addToCart,
    setCart, // Add this line
    removeFromCart,
    updateQuantity,
    clearCart,
    deliveryAddress,
    setDeliveryAddress,
    deliveryTime,
    setDeliveryTime,
    recipientPhone,
    setRecipientPhone,
    paymentPhone,
    setPaymentPhone,
    regPaymentPhoneName,
    setRegPaymentPhoneName,
    hasContainer,
    setHasContainer,
    containerDetails,
    setContainerDetails,
    totalPrice,
    setTotalPrice,
    validateAddress,
    validateOrder
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};