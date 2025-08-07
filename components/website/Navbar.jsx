"use client";

import { useState } from "react";
import Link from "next/link";
import { useKindeAuth } from "@kinde-oss/kinde-auth-nextjs";
import { useRouter } from "next/navigation";
import {
  RegisterLink,
  LoginLink,
  LogoutLink,
} from "@kinde-oss/kinde-auth-nextjs/components";

export default function Navbar({user}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isBrowseLoading, setIsBrowseLoading] = useState(false);
  // const { user } = useKindeAuth();
  const router = useRouter();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleBrowseClick = async () => {
    setIsBrowseLoading(true);
    
    if (!user) {
      router.push("/api/auth/login");
    } else {
      router.push("/home");
    }
  };

  return (
    <nav className="bg-white border-gray-200 z-50 dark:bg-gray-900 fixed top-0 w-full">
     {isBrowseLoading && (
        <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-gray-900 z-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-orange-500 mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      )}
      
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img
            src="/logo_svgs/W_withoutSlogan.svg"
            className="h-12 w-12 rounded-full"
            alt="Feok Logo"
          />
        </Link>

        <button
          onClick={toggleMenu}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded={isOpen ? "true" : "false"}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        <div
          className={`w-full md:block md:w-auto ${isOpen ? "block" : "hidden"}`}
          id="navbar-default"
        >
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            <li>
              <Link
                href="/"
                className="block py-2 px-3 text-white rounded md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:hover:text-blue-700"
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <button
                onClick={handleBrowseClick}
                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
              >
                Browse
              </button>
            </li>
            <li>
              <Link
                href="/website/about"
                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                onClick={closeMenu}
              >
                About us
              </Link>
            </li>
            <li>
              <Link
                href="/website/contact"
                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                onClick={closeMenu}
              >
                Contact info
              </Link>
            </li>

            <li className="flex items-center">
              {user ? (
                <LogoutLink className="inline-block px-4 py-2 rounded-md text-white bg-orange-500 hover:bg-orange-400 active:bg-orange-700 dark:bg-orange-600 dark:hover:bg-orange-500 dark:active:bg-orange-800 transition-all mr-4">
                  Log out
                </LogoutLink>
              ) : (
                <>
                  <LoginLink className="inline-block px-4 py-2 rounded-md text-white bg-orange-500 hover:bg-orange-400 active:bg-orange-700 dark:bg-orange-600 dark:hover:bg-orange-500 dark:active:bg-orange-800 transition-all mr-4">
                    Sign in
                  </LoginLink>

                  <RegisterLink className="inline-block px-4 py-2 rounded-md text-white bg-orange-500 hover:bg-orange-400 active:bg-orange-700 dark:bg-orange-600 dark:hover:bg-orange-500 dark:active:bg-orange-800 transition-all">
                    Sign up
                  </RegisterLink>
                </>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}