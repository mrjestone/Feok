"use client";

import React, { useState } from "react";
import DrawerNavigation from "./DrawerNavigation";
import { contentData } from "./contentData";

export default function CookPanel() {
  const [activeContent, setActiveContent] = useState(contentData.dashboard); // Default content

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Drawer Navigation - Sidebar */}
      <DrawerNavigation setActiveContent={setActiveContent} />

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto lg:ml-64">  {/* Added margin-left to push content right */}
        <div className="mt-4 text-gray-700 dark:text-gray-300">
          {activeContent.content}
        </div>
      </main>
    </div>
  );
}
