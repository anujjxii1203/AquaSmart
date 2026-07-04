import React from 'react';
import { motion } from 'framer-motion';
import Dashboard from '../components/Dashboard';

export default function DashboardPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full pt-28 pb-12 px-4 lg:px-8 bg-[#02040a] min-h-screen"
    >
      <Dashboard />
    </motion.div>
  );
}
