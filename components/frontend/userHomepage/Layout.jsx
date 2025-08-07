'use client';

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import BottomNavigation from "./BottomNavigation";
import UserProfileDropdown from "./UserProfileDropdown";


export default function Layout({ children, userName, userRole }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="px-3 py-3 lg:px-5 lg:pl-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start rtl:justify-end">
              <span className="flex ms-2 md:me-24">
                <img
                  src="/logo_svgs/rounded/cropped-W_withoutSlogan.svg"
                  className="h-8 me-3"
                  alt="Logo"
                />
                <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap dark:text-white">
                  Feok
                </span>
              </span>
            </div>
        <UserProfileDropdown userRole={userRole} userName={userName} />
          </div>
        </div>
      </nav>

      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar  isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        
        {/* Main content area */}
        <main className="flex-1 flex justify-center items-center p-4 dark:bg-gray-900 lg:ml-40 pt-16">
          {/* Add pt-16 for padding top to avoid overlap with navigation */}
          {children}
        </main>
      </div>

      <BottomNavigation />
    </div>
  );
}
