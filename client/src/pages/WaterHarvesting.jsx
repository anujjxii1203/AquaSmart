import React from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Home, Filter, Database, Droplet, ArrowRight, ShieldCheck, Leaf, Coins, Sprout } from 'lucide-react';

export default function WaterHarvesting() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#050816] bg-mesh relative overflow-hidden">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Water Harvesting System</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">Integrating natural rainfall into our smart agriculture ecosystem to drastically reduce groundwater dependency.</p>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT: Animated Process Diagram */}
        <motion.div variants={container} initial="hidden" animate="show" className="glass-card p-12 relative flex flex-col items-center">
           
           <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 600">
             {/* Main Pipe */}
             <path d="M 200 100 L 200 500" stroke="rgba(0,194,255,0.2)" strokeWidth="6" fill="none" />
             {/* Animated Water Flow */}
             <path d="M 200 100 L 200 500" stroke="#00C2FF" strokeWidth="6" fill="none" strokeDasharray="15 30" className="animate-data-flow" style={{ filter: 'drop-shadow(0 0 10px #00C2FF)' }} />
           </svg>

           <div className="flex flex-col items-center gap-8 relative z-10 w-full">
             
             {/* Rain */}
             <motion.div variants={item} className="flex flex-col items-center w-full">
                <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mb-3">
                   <CloudRain size={40} className="text-blue-400" />
                </div>
                <span className="font-bold text-white text-lg">Rainfall</span>
             </motion.div>

             {/* Roof */}
             <motion.div variants={item} className="flex flex-col items-center w-full">
                <div className="w-20 h-20 bg-gray-500/20 rounded-xl flex items-center justify-center mb-3 border border-white/10">
                   <Home size={40} className="text-gray-300" />
                </div>
                <span className="font-bold text-white text-lg">Roof Catchment</span>
             </motion.div>

             {/* Filter */}
             <motion.div variants={item} className="flex flex-col items-center w-full">
                <div className="w-20 h-20 bg-purple-500/20 rounded-xl flex items-center justify-center mb-3 border border-white/10">
                   <Filter size={40} className="text-purple-400" />
                </div>
                <span className="font-bold text-white text-lg">Filtration Unit</span>
             </motion.div>

             {/* Tank */}
             <motion.div variants={item} className="flex flex-col items-center w-full">
                <div className="w-20 h-20 bg-[#00C2FF]/20 rounded-xl flex items-center justify-center mb-3 border border-white/10">
                   <Database size={40} className="text-[#00C2FF]" />
                </div>
                <span className="font-bold text-white text-lg">Storage Tank</span>
             </motion.div>

             {/* Farm */}
             <motion.div variants={item} className="flex flex-col items-center w-full">
                <div className="w-20 h-20 bg-[#1FD66B]/20 rounded-xl flex items-center justify-center mb-3 border border-white/10">
                   <Droplet size={40} className="text-[#1FD66B]" />
                </div>
                <span className="font-bold text-white text-lg">Farm Irrigation</span>
             </motion.div>

           </div>
        </motion.div>

        {/* RIGHT: Benefits Cards */}
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-6">
           <h2 className="text-3xl font-bold mb-4">Core Benefits</h2>
           
           <motion.div variants={item} className="glass-card p-6 flex gap-6 items-center hover:bg-white/5 transition-colors">
              <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                 <ShieldCheck size={32} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Saves Groundwater</h3>
                <p className="text-gray-400 leading-relaxed">By capturing rain during the monsoon, we drastically reduce our dependency on deep borewells.</p>
              </div>
           </motion.div>

           <motion.div variants={item} className="glass-card p-6 flex gap-6 items-center hover:bg-white/5 transition-colors">
              <div className="w-16 h-16 bg-[#1FD66B]/20 rounded-xl flex items-center justify-center shrink-0">
                 <Coins size={32} className="text-[#1FD66B]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Reduces Utility Bills</h3>
                <p className="text-gray-400 leading-relaxed">Less pumping from deep underground means significantly lower electricity consumption for the farm.</p>
              </div>
           </motion.div>

           <motion.div variants={item} className="glass-card p-6 flex gap-6 items-center hover:bg-white/5 transition-colors">
              <div className="w-16 h-16 bg-green-500/20 rounded-xl flex items-center justify-center shrink-0">
                 <Leaf size={32} className="text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Eco Friendly</h3>
                <p className="text-gray-400 leading-relaxed">Reduces soil erosion and prevents polluted runoff from entering the local water ecosystems.</p>
              </div>
           </motion.div>

           <motion.div variants={item} className="glass-card p-6 flex gap-6 items-center hover:bg-white/5 transition-colors">
              <div className="w-16 h-16 bg-purple-500/20 rounded-xl flex items-center justify-center shrink-0">
                 <Sprout size={32} className="text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Sustainable Farming</h3>
                <p className="text-gray-400 leading-relaxed">Creates a closed-loop system where nature provides the water, and IoT optimizes its distribution.</p>
              </div>
           </motion.div>

        </motion.div>
      </div>
    </div>
  );
}
