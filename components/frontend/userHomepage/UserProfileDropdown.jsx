import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { CircleUserRound } from "lucide-react";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs";


export default function UserProfileDropdown({ userName, userRole }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  // Close dropdown when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex items-center ms-3 relative">
      <div>
        <button
          ref={buttonRef}
          type="button"
          className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600"
          onClick={toggleDropdown}
          aria-expanded={isOpen ? "true" : "false"}
        >
          <span className="sr-only">Open user menu</span>
          <CircleUserRound className="w-8 h-8 rounded-full" />
        </button>
      </div>
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute right-0 z-50 mt-14 -mr-1 w-48 text-base list-none bg-white divide-y divide-gray-100 rounded shadow dark:bg-gray-700 dark:divide-gray-600"
        >
          <div className="flex items-center gap-4 px-4 py-3">
            <CircleUserRound className="w-8 h-8 rounded-full" />
            <p className="text-sm font-medium text-gray-900 truncate dark:text-gray-300">
              {userName}
            </p>
          </div>
          <ul className="py-1 flex flex-col items-center">
            <li>
              <LogoutLink>
                <span className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
                  Log out
                </span>
              </LogoutLink>
              {userRole === 'Admin' && (
                <Link href="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600 dark:hover:text-white">
                  Admin
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}