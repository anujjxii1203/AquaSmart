import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Live Dashboard', path: '/dashboard', isRoute: true },
    { name: 'Water Harvesting', path: '/water-harvesting', isRoute: true }
  ];

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-4 bg-[#050816]/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.1)]' : 'py-6 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white tracking-tighter hover:opacity-80 transition-opacity">
          <Droplet className="text-[#00C2FF]" fill="#00C2FF" />
          AquaSmart
        </Link>
        
        <nav className="hidden lg:flex gap-8">
          {navLinks.map(link => (
            link.isRoute ? (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-sm font-medium text-[#00C2FF] hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ) : (
              <a 
                key={link.name} 
                href={link.path}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            )
          ))}
        </nav>

        <Link to="/app" className="hidden md:block px-6 py-2 rounded-full bg-gradient-to-r from-[#00C2FF] to-blue-600 hover:shadow-[0_0_20px_rgba(0,194,255,0.4)] transition-all text-white text-sm font-semibold">
          Open App
        </Link>
      </div>
    </motion.header>
  );
}
