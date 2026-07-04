import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-white bg-[#050816]">
      {/* Global Background Elements */}
      <div className="fixed inset-0 z-[-2]" style={{
        background: `
          radial-gradient(circle at 15% 50%, rgba(0, 194, 255, 0.08), transparent 25%),
          radial-gradient(circle at 85% 30%, rgba(31, 214, 107, 0.05), transparent 25%)
        `
      }}></div>
      
      <Navbar />
      
      <main className="flex-grow pt-24">
        <Outlet />
      </main>
    </div>
  );
}
