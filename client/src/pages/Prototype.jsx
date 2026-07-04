import React from 'react';
import { motion } from 'framer-motion';

export default function Prototype() {
  return (
    <div className="container mx-auto px-6 py-20 min-h-[80vh]">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">3D System Prototype</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Interactive block diagram of the IoT hardware setup.</p>
      </div>

      <div className="glass-card p-12 max-w-5xl mx-auto relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 relative z-10">
          
          <motion.div whileHover={{ y: -10 }} className="glass-card bg-[#00C2FF]/10 p-6 text-center w-40 border-[#00C2FF]/30">
            <div className="text-4xl mb-2">🌧</div>
            <div className="font-semibold text-sm">Rain Collection</div>
          </motion.div>
          
          <span className="text-[#00C2FF] text-2xl hidden md:block animate-pulse">→</span>
          
          <motion.div whileHover={{ y: -10 }} className="glass-card bg-[#00C2FF]/10 p-6 text-center w-40 border-[#00C2FF]/30">
            <div className="text-4xl mb-2">🛢️</div>
            <div className="font-semibold text-sm">Storage Tank</div>
          </motion.div>
          
          <span className="text-[#00C2FF] text-2xl hidden md:block animate-pulse">→</span>

          <motion.div whileHover={{ y: -10 }} className="glass-card bg-[#1FD66B]/10 p-6 text-center w-40 border-[#1FD66B]/30">
            <div className="text-4xl mb-2">⚙️</div>
            <div className="font-semibold text-sm">Water Pump</div>
          </motion.div>
          
          <span className="text-[#1FD66B] text-2xl hidden md:block animate-pulse">→</span>

          <motion.div whileHover={{ y: -10 }} className="glass-card bg-[#1FD66B]/10 p-6 text-center w-40 border-[#1FD66B]/30">
            <div className="text-4xl mb-2">🌾</div>
            <div className="font-semibold text-sm">Farm</div>
          </motion.div>
          
        </div>
        
        <div className="flex justify-center mt-12 pt-12 border-t border-white/10 relative z-10 gap-8">
           <motion.div whileHover={{ y: -10 }} className="glass-card p-6 text-center w-40">
            <div className="text-4xl mb-2">💻</div>
            <div className="font-semibold text-sm">ESP32 Core</div>
          </motion.div>
          
          <span className="text-white/50 text-2xl animate-pulse">↔</span>

           <motion.div whileHover={{ y: -10 }} className="glass-card p-6 text-center w-40">
            <div className="text-4xl mb-2">☁️</div>
            <div className="font-semibold text-sm">Cloud IoT</div>
          </motion.div>
        </div>

        {/* Decorative background blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00C2FF] rounded-full blur-[150px] opacity-10 z-0 pointer-events-none"></div>
      </div>
    </div>
  );
}
