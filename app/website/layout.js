import BottomNavigation from '@/components/frontend/userHomepage/BottomNavigation';
import Footer from '@/components/website/Footer';
import Navbar from '@/components/website/Navbar';
import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className=" mt-24 flex-grow overflow-auto pb-16">{children}</main>
     <Footer />
    </div>
  );
}
