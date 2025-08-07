'use client';

import React, { useState } from 'react';
import DrawerNavigation from './DrawerNavigation'; // Assuming this is your sidebar component
import { contentData } from './contentData'; // Assuming this contains your dynamic content

export default function AdminPanel() {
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
