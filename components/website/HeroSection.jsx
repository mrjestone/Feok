"use client";

import { ChevronRight } from "lucide-react";
import React from "react";
import { useState } from "react";

import { useKindeAuth } from "@kinde-oss/kinde-auth-nextjs";
import { useRouter } from "next/navigation";

export default function HeroSection({ user }) {
  const [isBrowseLoading, setIsBrowseLoading] = useState(false);
  const router = useRouter();

  const handleBrowseClick = async () => {
    setIsBrowseLoading(true);

    if (!user) {
      router.push("/api/auth/login");
    } else {
      router.push("/home");
    }
  };

  return (
    <div className="mt-20">
      {isBrowseLoading && (
        <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-gray-900 z-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-orange-500 mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      )}

      <section className="bg-center bg-no-repeat bg-[url('/hero.jpg')] bg-gray-500 bg-blend-multiply h-screen">
        <div className="px-4 mx-auto max-w-screen-xl text-center py-24 lg:py-56">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl lg:text-6xl">
            We take care of your meals
          </h1>
          <p className="mb-8 text-lg font-normal text-gray-300 lg:text-xl sm:px-16 lg:px-48">
            Simply place your order and it'll be delivered at the
            <strong> time of your choice. No delivery fees</strong> and{" "}
            <strong>freedom</strong> to focus on your day
          </p>
          <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0">
            <button
              onClick={handleBrowseClick}
              className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900"
            >
              Order Now
              <ChevronRight className="w-3.5 h-3.5 ms-2 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
