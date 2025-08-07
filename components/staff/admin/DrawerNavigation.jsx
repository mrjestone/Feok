"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation"; // Importing Next.js Router
import {
  LayoutDashboard,
  ChevronDown,
  X,
  Menu,
  UserRoundCog,
  ShoppingBag,
  UsersRound,
  LogOut,
  CircleUserRoundIcon,
  Timer,
  Soup,
} from "lucide-react";
import { contentData } from "./contentData";
import {
  RegisterLink,
  LoginLink,
  LogoutLink,
} from "@kinde-oss/kinde-auth-nextjs/components";

const DrawerNavigation = ({ setActiveContent }) => {
  const [isOpen, setIsOpen] = useState(false); // Drawer state
  const [isOrdersOpen, setIsOrdersOpen] = useState(false); // Orders dropdown
  const [isMobile, setIsMobile] = useState(false); // Track if the screen is mobile
  const drawerRef = useRef(null); // Ref for the drawer
  const menuIconRef = useRef(null); // Ref for the menu icon
  const router = useRouter(); // Initialize the Next.js router for redirection

  // Handle drawer visibility based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(true); // Open drawer by default on desktop
        setIsMobile(false); // Not mobile
      } else {
        setIsOpen(false); // Close drawer by default on mobile
        setIsMobile(true); // Mobile
      }
    };

    handleResize(); // Set initial state
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleDrawer = () => setIsOpen(!isOpen);

  const toggleOrdersDropdown = () => {
    setIsOrdersOpen(!isOrdersOpen);
  };

  const handleButtonClick = (contentKey) => {
    setActiveContent(contentData[contentKey]); // Ensure contentKey matches the keys in contentData
    if (isMobile) {
      setIsOpen(false);
    }
  };

  const handleDropdownClick = (section, contentKey) => {
    setActiveContent(contentData[section].dropdown[contentKey]); // Ensure section and contentKey match the structure
    if (isMobile) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Menu icon for mobile (only visible when drawer is closed) */}
      {isMobile && !isOpen && (
        <button
          ref={menuIconRef}
          className="fixed top-0 left-0 z-50 text-gray-500 rounded-lg hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
          onClick={toggleDrawer}
        >
          <Menu className="w-7 h-7 m-1" />
        </button>
      )}

      {/* Drawer component */}
      <div
        ref={drawerRef}
        className={`fixed top-0 left-0 z-40 h-screen p-4 overflow-y-auto transition-transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } bg-white w-64 dark:bg-gray-800 md:translate-x-0`}
        tabIndex="-1"
        aria-labelledby="drawer-navigation-label"
      >
        <h5
          id="drawer-navigation-label"
          className="text-base font-semibold text-gray-500 uppercase dark:text-gray-400"
        >
          Admin Panel
        </h5>

        {/* Close icon for mobile (only visible when drawer is open) */}
        {isMobile && isOpen && (
          <button
            type="button"
            className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 absolute top-2.5 right-2.5 inline-flex items-center justify-center dark:hover:bg-gray-600 dark:hover:text-white"
            onClick={toggleDrawer}
          >
            <X className="w-5 h-5" />
            <span className="sr-only">Close menu</span>
          </button>
        )}

        <div className="py-4 overflow-y-auto">
          <ul className="space-y-2 font-medium">
            {/* Dashboard */}
            <li>
              <button
                onClick={() => handleButtonClick("dashboard")}
                className="flex items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <LayoutDashboard className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                <span className="ms-3 ">Dashboard</span>
              </button>
            </li>

            {/* Orders dropdown */}
            <li>
              <button
                type="button"
                className="flex items-center w-full p-2 text-base text-gray-900 transition duration-75 rounded-lg group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                onClick={toggleOrdersDropdown}
              >
                <ShoppingBag className="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white" />
                <span className="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">
                  Orders
                </span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${
                    isOrdersOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {/* Orders Dropdown content */}
              {isOrdersOpen && (
                <ul className="py-2 space-y-2">
                  <li>
                    <button
                      onClick={() =>
                        handleDropdownClick("orders", "recievedOrders")
                      }
                      className="flex items-center w-full p-2 text-gray-900 transition duration-75 rounded-lg pl-11 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >
                      Recieved
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() =>
                        handleDropdownClick("orders", "approvedOrders")
                      }
                      className="flex items-center w-full p-2 text-gray-900 transition duration-75 rounded-lg pl-11 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >
                      Approved
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() =>
                        handleDropdownClick("orders", "completedOrders")
                      }
                      className="flex items-center w-full p-2 text-gray-900 transition duration-75 rounded-lg pl-11 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >
                      Completed
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() =>
                        handleDropdownClick("orders", "declinedOrders")
                      }
                      className="flex items-center w-full p-2 text-gray-900 transition duration-75 rounded-lg pl-11 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
                    >
                      Declined
                    </button>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <button
                onClick={() => handleButtonClick("staff")}
                className="flex items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <UserRoundCog className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                <span className="ms-3 ">Staff</span>
              </button>
            </li>

            <li>
              <button
                onClick={() => handleButtonClick("clients")}
                className="flex items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <UsersRound className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                <span className="ms-3 ">Clients</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => handleButtonClick("sessions")}
                className="flex items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <Timer className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                <span className="ms-3 ">Sessions</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => handleButtonClick("meals")}
                className="flex items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <Soup className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                <span className="ms-3 ">Meals</span>
              </button>
            </li>

            {/* Profile button without dropdown */}
            <li>
              <button
                onClick={() => handleButtonClick("profile")}
                className="flex items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              >
                <CircleUserRoundIcon className="flex-shrink-0 w-5 h-5 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white" />
                <span className="ms-3 ">Profile</span>
              </button>
            </li>

            {/* Log out button */}
            <li>
              <LogoutLink>
                <span className="flex mt-16 items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group">
                  <LogOut className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                  <span className="ms-3 ">Log out</span>
                </span>
              </LogoutLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default DrawerNavigation;
