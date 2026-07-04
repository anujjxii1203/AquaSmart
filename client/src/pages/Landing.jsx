import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Droplet, Cpu, Cloud, Smartphone, Database, Wind, 
  Thermometer, Zap, ShieldCheck, Activity, BarChart, Server 
} from 'lucide-react';
import Dashboard from '../components/Dashboard';

export default function Landing() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="overflow-hidden relative bg-mesh bg-fixed">
      {/* Background Blur Blobs */}
      <div className="blob bg-[#00C2FF] w-[500px] h-[500px] top-0 left-[-100px]"></div>
      <div className="blob bg-[#1FD66B] w-[400px] h-[400px] top-[40%] right-[-50px]" style={{ animationDelay: '2s' }}></div>
      <div className="blob bg-[#00C2FF] w-[600px] h-[600px] bottom-0 left-[20%]" style={{ animationDelay: '4s' }}></div>

      {/* --- 1. HERO SECTION --- */}
      <section className="min-h-screen pt-32 pb-20 relative flex items-center z-10">
        <div className="container mx-auto px-6 grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 text-sm text-[#00C2FF] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#1FD66B] animate-pulse"></span>
              Live IoT System Online
            </motion.div>
            <motion.h1 variants={item} className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
              Smart Irrigation <br />
              Powered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C2FF] to-[#1FD66B]">IoT</span>
            </motion.h1>
            <motion.p variants={item} className="text-gray-400 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
              Monitor your farm in real time, receive instant alerts, remotely control irrigation, and maximize water conservation through intelligent rainwater harvesting.
            </motion.p>
            <motion.div variants={item} className="flex flex-wrap gap-4">
              <Link to="/dashboard" className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform flex items-center gap-2">
                Open Dashboard <span className="text-lg">→</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Laptop Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden xl:block w-full p-8"
          >
            <div className="laptop-mockup">
              <div className="laptop-screen custom-scrollbar overflow-y-auto">
                <div className="transform scale-[0.65] origin-top-left w-[153%] h-[153%] pointer-events-none">
                  {/* We mount the actual dashboard here inside the laptop */}
                  <Dashboard />
                </div>
              </div>
              <div className="laptop-base"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- 2. STATISTICS --- */}
      <section className="py-20 bg-[#050816]/50 backdrop-blur-md relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">40%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Water Saved</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">24/7</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Live Telemetry</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">&lt;2s</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider font-semibold">System Latency</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Automated</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- 3. FEATURES --- */}
      <section className="py-32 relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for Modern Agriculture</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">A complete ecosystem integrating hardware, cloud, and beautiful software to bring farming into the 21st century.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="glass-card p-8 group hover:bg-white/5 transition-colors">
              <div className="w-14 h-14 bg-[#00C2FF]/20 rounded-2xl flex items-center justify-center mb-6 text-[#00C2FF] group-hover:scale-110 transition-transform">
                <Activity size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Live Telemetry</h3>
              <p className="text-gray-400 leading-relaxed">Real-time data streaming via WebSockets ensures you see soil moisture and tank levels exactly as they are, instantly.</p>
            </div>
            <div className="glass-card p-8 group hover:bg-white/5 transition-colors">
              <div className="w-14 h-14 bg-[#1FD66B]/20 rounded-2xl flex items-center justify-center mb-6 text-[#1FD66B] group-hover:scale-110 transition-transform">
                <Zap size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Relay Automation</h3>
              <p className="text-gray-400 leading-relaxed">The ESP32 microcontroller autonomously operates the water pump when moisture drops below threshold levels.</p>
            </div>
            <div className="glass-card p-8 group hover:bg-white/5 transition-colors">
              <div className="w-14 h-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
                <Cloud size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Cloud Integrated</h3>
              <p className="text-gray-400 leading-relaxed">Data is safely aggregated in the cloud, powering historical analytics and cross-device synchronization.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 4. HOW IT WORKS --- */}
      <section className="py-32 bg-[#050816]/80 relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">How It Works</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">A seamless flow of data and water.</p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 max-w-4xl mx-auto">
            <div className="glass-card p-6 w-full text-center">
              <Database className="mx-auto text-[#00C2FF] mb-4" size={32} />
              <h4 className="font-bold mb-2">1. Sense</h4>
              <p className="text-xs text-gray-400">Sensors read soil moisture</p>
            </div>
            <div className="hidden md:block text-gray-600">→</div>
            <div className="glass-card p-6 w-full text-center">
              <Cpu className="mx-auto text-[#1FD66B] mb-4" size={32} />
              <h4 className="font-bold mb-2">2. Process</h4>
              <p className="text-xs text-gray-400">ESP32 analyzes data locally</p>
            </div>
            <div className="hidden md:block text-gray-600">→</div>
            <div className="glass-card p-6 w-full text-center">
              <Cloud className="mx-auto text-purple-400 mb-4" size={32} />
              <h4 className="font-bold mb-2">3. Sync</h4>
              <p className="text-xs text-gray-400">WebSockets stream to UI</p>
            </div>
            <div className="hidden md:block text-gray-600">→</div>
            <div className="glass-card p-6 w-full text-center">
              <Droplet className="mx-auto text-blue-400 mb-4" size={32} />
              <h4 className="font-bold mb-2">4. Actuate</h4>
              <p className="text-xs text-gray-400">Pump waters the crops</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 8. WATER HARVESTING --- */}
      <section className="py-32 bg-[#050816]/80 relative z-10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="glass-card p-10 flex flex-col items-center justify-center text-center">
             <Droplet size={64} className="text-cyan-400 mb-6" />
             <h3 className="text-2xl font-bold mb-2">Rainwater Integration</h3>
             <p className="text-gray-400 text-sm">Automatically collects and filters rainwater to supply the primary irrigation tank, significantly reducing groundwater reliance.</p>
          </div>
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Sustainable Farming</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We go beyond just turning a pump on and off. Our system integrates directly with rainwater harvesting setups to ensure we use every drop of nature's water before relying on the grid.
            </p>
            <Link to="/water-harvesting" className="text-cyan-400 font-semibold hover:underline">See how harvesting works →</Link>
          </div>
        </div>
      </section>



    </div>  
  );  
} 
