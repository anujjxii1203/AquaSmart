import React from 'react';
import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-[#050816] flex flex-col items-center justify-center"
    >
      <div className="relative">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute inset-0 bg-[#00C2FF] rounded-full blur-[30px] opacity-20"
        />
        
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="relative z-10 w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,194,255,0.2)]"
        >
          <Droplet size={32} className="text-[#00C2FF]" />
        </motion.div>
      </div>

      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="mt-8 text-white font-semibold tracking-[0.2em] text-sm uppercase flex flex-col items-center gap-2"
      >
        <span>Initializing System</span>
        <div className="flex gap-1">
          <motion.div 
            animate={{ scale: [1, 1.5, 1] }} 
            transition={{ duration: 1, repeat: Infinity, delay: 0 }} 
            className="w-1 h-1 rounded-full bg-[#1FD66B]" 
          />
          <motion.div 
            animate={{ scale: [1, 1.5, 1] }} 
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} 
            className="w-1 h-1 rounded-full bg-[#1FD66B]" 
          />
          <motion.div 
            animate={{ scale: [1, 1.5, 1] }} 
            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} 
            className="w-1 h-1 rounded-full bg-[#1FD66B]" 
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
