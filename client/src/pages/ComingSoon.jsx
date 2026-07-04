import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Bell, CloudRain, Clock } from 'lucide-react';

export default function ComingSoon() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#050816] bg-mesh relative overflow-hidden flex items-center justify-center">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00C2FF] blur-[150px] opacity-10 pointer-events-none rounded-full"></div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-24 h-24 rounded-full bg-[#00C2FF]/10 flex items-center justify-center mx-auto mb-8 border border-[#00C2FF]/30 shadow-[0_0_30px_rgba(0,194,255,0.2)]"
        >
          <Smartphone size={40} className="text-[#00C2FF]" />
        </motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight"
        >
          Mobile App <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C2FF] to-blue-600">Coming Soon</span>
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto"
        >
          We are building a powerful mobile experience for iOS and Android. Soon you'll be able to control your farm irrigation and receive instant notifications right from your pocket.
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <div className="glass-card p-6 rounded-2xl flex flex-col items-center border border-white/5 w-full sm:w-48">
             <Bell size={28} className="text-[#1FD66B] mb-3" />
             <h3 className="text-white font-bold mb-1">Push Alerts</h3>
             <p className="text-xs text-gray-500">Instant soil status</p>
          </div>
          
          <div className="glass-card p-6 rounded-2xl flex flex-col items-center border border-white/5 w-full sm:w-48">
             <CloudRain size={28} className="text-[#00C2FF] mb-3" />
             <h3 className="text-white font-bold mb-1">Live Control</h3>
             <p className="text-xs text-gray-500">1-Tap Irrigation</p>
          </div>
          
          <div className="glass-card p-6 rounded-2xl flex flex-col items-center border border-white/5 w-full sm:w-48">
             <Clock size={28} className="text-purple-400 mb-3" />
             <h3 className="text-white font-bold mb-1">Automation</h3>
             <p className="text-xs text-gray-500">Smart Scheduling</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-16 inline-block"
        >
          <div className="flex items-center gap-2 text-sm text-gray-500 border border-white/10 px-4 py-2 rounded-full bg-white/5">
            <span className="w-2 h-2 rounded-full bg-[#1FD66B] animate-pulse"></span>
            Currently in Development
          </div>
        </motion.div>

      </div>
    </div>
  );
}
