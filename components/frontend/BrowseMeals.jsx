// BrowseMeals.js
"use client";

import { useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import Layout from "./userHomepage/Layout";
import MealsDisplay from "./userHomepage/MealsDisplay";
import ToastNotification from "./userHomepage/ToastNotification ";
import FloatingActionButton from "./userHomepage/FloatingActionButton ";
import SpinningModal from "../SpinningModal";
import axios from "axios";
import { OrderContext } from "@/app/context/OrderContext";

export default function BrowseMeals({userName, userRole}) {
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showToast, setShowToast] = useState(false);
  const [isSpinnerVisible, setIsSpinnerVisible] = useState(false);
  const [showFAB, setShowFAB] = useState(false);
  const router = useRouter();
  const { cart, addToCart } = useContext(OrderContext); // Access cart and addToCart from the context

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get("/api/meals/allMeals");
        setMeals(response.data.meals);
      } catch (error) {
        console.error("Error fetching meals:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMeals();
  }, []);

  const handleAddToCart = (meal) => {
    addToCart(meal); // Use the addToCart function from the context
    setShowToast(true);
    setShowFAB(true);
  };

  const handleGoToCart = () => {
    setIsSpinnerVisible(true);
    router.push("/stepper");
  };

  //TEST - Display cart count to check if context is working
  if (isLoading) {
    return <SpinningModal isOpen={isLoading} />;
  }

  return (
    <Layout userRole={userRole} userName={userName}>
      
      <div className={isLoading ? "hidden" : ""}>
        <MealsDisplay
          meals={meals}
          onAddToCart={handleAddToCart}
          isLoading={isLoading}
        />

        {/* Toast Notification */}
        <div
          className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
            showToast ? "bottom-60" : "hidden"
          }`}
        >
          <ToastNotification
            showToast={showToast}
            setShowToast={setShowToast}
          />
        </div>

        {/* Floating Action Button */}
        <div
          className={`fixed bottom-24 sm:bottom-32 right-5 z-50 transition-all ease-in-out duration-300 ${
            showFAB ? "block" : "hidden"
          }`}
        >
          <button
            onClick={handleGoToCart}
            className="relative bg-primary rounded-full p-3 shadow-lg flex items-center justify-center transition-all duration-200 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            <FloatingActionButton showFAB={showFAB} />
            {cart.length > 0 && (
              <span className="absolute -top-32 right-8 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>
        </div>

        {/* Spinner when navigating to cart */}
        {isSpinnerVisible && (
          <SpinningModal
            isOpen={isSpinnerVisible}
            onClose={() => setIsSpinnerVisible(false)}
          />
        )}
      </div>
    </Layout>
  );
}
