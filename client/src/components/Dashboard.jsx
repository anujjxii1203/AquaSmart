import React, { useEffect, useState } from 'react';
import { useSensorData } from '../hooks/useSensorData';
import { usePump } from '../hooks/usePump';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend
} from 'chart.js';
import { Droplet, Thermometer, Wind, Database, Bell, Sun, MapPin, CheckCircle2, AlertTriangle, Zap, CloudRain } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);
ChartJS.defaults.color = '#A0AEC0';

function AnimatedNumber({ value, suffix = "", decimals = 0 }) {
  const count = useMotionValue(0);
  const display = useTransform(count, (latest) => `${latest.toFixed(decimals)}${suffix}`);

  useEffect(() => {
    const controls = animate(count, value, { duration: 1, ease: "easeOut" });
    return controls.stop;
  }, [value]);

  return <motion.span>{display}</motion.span>;
}

export default function Dashboard() {
  const { sensorData, history, isConnected } = useSensorData();
  const { startPump, stopPump, isLoading } = usePump();
  const [notification, setNotification] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (sensorData.moisture < 30 && sensorData.pumpStatus === "Stopped") {
      setNotification({
        type: 'danger',
        message: 'Soil is Dry',
        action: 'Start Irrigation',
        onAction: startPump
      });
    } else if (sensorData.pumpStatus === "Running") {
      setNotification({
        type: 'info',
        message: 'Pump Running',
        action: 'Stop Pump',
        onAction: stopPump
      });
    } else if (sensorData.moisture >= 60 && sensorData.pumpStatus === "Stopped") {
      setNotification({
        type: 'success',
        message: 'Soil Moisture Restored',
        action: 'Dismiss',
        onAction: () => setNotification(null)
      });
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    } else {
      setNotification(null);
    }
  }, [sensorData.moisture, sensorData.pumpStatus]);

  const [moistureTimeRange, setMoistureTimeRange] = useState("24H");

  const mockTimeRanges = {
    "24H": {
      labels: ['12 AM', '4 AM', '8 AM', '12 PM', '4 PM', '8 PM'],
      data: history.moistureData.length > 0 ? history.moistureData : [0,0,0,0,0,0]
    },
    "1W": {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      data: [42, 45, 38, 55, 60, 52, 58]
    },
    "1M": {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      data: [35, 50, 48, 62]
    },
    "3M": {
      labels: ['April', 'May', 'June'],
      data: [30, 45, 58]
    }
  };

  const currentGraph = mockTimeRanges[moistureTimeRange];

  const lineChartData = {
    labels: currentGraph.labels,
    datasets: [{
      label: 'Moisture (%)',
      data: currentGraph.data,
      borderColor: '#1FD66B',
      backgroundColor: 'rgba(31, 214, 107, 0.1)',
      borderWidth: 3,
      tension: 0.4,
      fill: true
    }]
  };

  const barChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Water Used (L)',
      data: history.waterUsage.length > 0 ? history.waterUsage : [0,0,0,0,0,0,0],
      backgroundColor: '#00C2FF',
      borderRadius: 6
    }]
  };

  // Determine Farm Status
  const getSensorStatus = (baseMoisture, offset) => {
    const val = baseMoisture + offset;
    if (val > 60) return "text-[#1FD66B]"; // Green
    if (val > 30) return "text-yellow-400"; // Yellow
    return "text-red-500 animate-pulse"; // Red
  };

  return (
    <div className="p-6 md:p-8">
      {/* Top Bar with Weather Widget */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-4 border-b border-white/10 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Farm Dashboard</h2>
          <p className="text-sm text-gray-400">Live Telemetry & Control</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          {/* Weather Widget */}
          <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
            <div className="flex items-center gap-2">
               <Sun size={18} className="text-yellow-400" />
               <span className="text-sm font-semibold text-white">Faridabad</span>
            </div>
            <div className="w-px h-4 bg-white/10"></div>
            <span className="text-sm text-gray-300">{sensorData.temperature}°C</span>
            <span className="text-sm text-gray-300 flex items-center gap-1"><CloudRain size={14}/> {sensorData.humidity}%</span>
            <span className="text-sm text-gray-300 flex items-center gap-1"><Wind size={14}/> 8 km/h</span>
          </div>

          <div className="flex items-center gap-3 bg-white/5 px-4 py-2.5 rounded-full border border-white/10">
            <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-[#1FD66B] shadow-[0_0_10px_#1FD66B]' : 'bg-red-500'}`}></div>
            <span className="text-sm font-medium text-gray-300">{isConnected ? 'System Online' : 'Connecting...'}</span>
          </div>

          {/* Notification Bell Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors relative"
            >
              <Bell size={18} className="text-gray-300" />
              {notification && (
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-[1.5px] border-[#050816]"></span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }} 
                  animate={{ opacity: 1, y: 0, scale: 1 }} 
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-80 p-5 rounded-xl border border-white/10 bg-[#0a0f1e] shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-white font-bold">Notifications</h3>
                    {notification && <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">1 New</span>}
                  </div>

                  {notification ? (
                    <div className={`p-4 rounded-lg border-l-4 ${
                      notification.type === 'danger' ? 'bg-red-500/10 border-red-500' : 
                      notification.type === 'success' ? 'bg-[#1FD66B]/10 border-[#1FD66B]' : 
                      'bg-[#00C2FF]/10 border-[#00C2FF]'
                    }`}>
                      <h4 className="text-sm font-bold text-white mb-1">{notification.message}</h4>
                      <p className="text-gray-400 text-xs mb-3">IoT Automation System</p>
                      <button 
                        onClick={() => {
                          notification.onAction();
                          setShowNotifications(false);
                        }} 
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-xs font-semibold w-full"
                      >
                        {notification.action}
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Bell size={24} className="mx-auto mb-2 opacity-20" />
                      <p className="text-sm">No new notifications</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Stripe-style Premium Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        {/* Moisture Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#11131f] border border-white/5 rounded-2xl p-6 relative overflow-hidden group shadow-lg">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-2 text-gray-400">
              <Droplet size={18} className="text-[#1FD66B]" />
              <span className="text-xs font-bold uppercase tracking-wider">Soil Moisture</span>
            </div>
            {sensorData.moisture >= 40 ? (
              <span className="flex items-center gap-1 text-xs font-semibold text-[#1FD66B] bg-[#1FD66B]/10 px-2 py-1 rounded-full"><CheckCircle2 size={14}/> Healthy</span>
            ) : (
              <span className="flex items-center gap-1 text-xs font-semibold text-red-400 bg-red-400/10 px-2 py-1 rounded-full"><AlertTriangle size={14}/> Critical</span>
            )}
          </div>
          <div className="text-4xl font-black text-white mb-2 font-mono tracking-tight">
             <AnimatedNumber value={Math.min(sensorData.moisture, 100)} suffix="%" decimals={1} />
          </div>
          <div className="text-xs text-gray-400 font-medium mb-5">+12% Today</div>
          
          <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-700 ease-out ${sensorData.moisture >= 40 ? 'bg-[#1FD66B]' : 'bg-red-500'}`} style={{ width: `${Math.min(sensorData.moisture, 100)}%` }}></div>
          </div>
        </motion.div>

        {/* Water Tank Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#11131f] border border-white/5 rounded-2xl p-6 relative overflow-hidden group shadow-lg">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-2 text-gray-400">
              <Database size={18} className="text-[#00C2FF]" />
              <span className="text-xs font-bold uppercase tracking-wider">Water Tank</span>
            </div>
            {sensorData.waterTank > 20 ? (
              <span className="flex items-center gap-1 text-xs font-semibold text-[#00C2FF] bg-[#00C2FF]/10 px-2 py-1 rounded-full"><CheckCircle2 size={14}/> Sufficient</span>
            ) : (
              <span className="flex items-center gap-1 text-xs font-semibold text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-full"><AlertTriangle size={14}/> Low</span>
            )}
          </div>
          <div className="text-4xl font-black text-white mb-2 font-mono tracking-tight">
             <AnimatedNumber value={Math.min(sensorData.waterTank, 100)} suffix="%" decimals={1} />
          </div>
          <div className="text-xs text-gray-400 font-medium mb-5">
             <AnimatedNumber value={Math.min(sensorData.waterTank, 100) * 10} suffix="L Remaining" />
          </div>
          
          <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
            <div className="bg-[#00C2FF] h-full transition-all duration-700 ease-out" style={{ width: `${Math.min(sensorData.waterTank, 100)}%` }}></div>
          </div>
        </motion.div>

        {/* Rainwater Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#11131f] border border-white/5 rounded-2xl p-6 relative overflow-hidden group shadow-lg">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-2 text-gray-400">
              <Droplet size={18} className="text-cyan-400" />
              <span className="text-xs font-bold uppercase tracking-wider">Rainwater</span>
            </div>
             <span className="flex items-center gap-1 text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded-full">Harvesting</span>
          </div>
          <div className="text-4xl font-black text-white mb-2 font-mono tracking-tight">
             <AnimatedNumber value={Math.min(sensorData.rainwaterTank, 100)} suffix="%" decimals={1} />
          </div>
          <div className="text-xs text-cyan-400 font-medium mb-5">Ready to filter</div>
          
          <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
            <div className="bg-cyan-400 h-full transition-all duration-700 ease-out" style={{ width: `${Math.min(sensorData.rainwaterTank, 100)}%` }}></div>
          </div>
        </motion.div>

        {/* Pump Control Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#11131f] border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-lg">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-2 text-gray-400">
              <Zap size={18} className="text-purple-400" />
              <span className="text-xs font-bold uppercase tracking-wider">Pump Relay</span>
            </div>
            {sensorData.pumpStatus === "Running" ? (
               <span className="flex items-center gap-1 text-xs font-semibold text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full animate-pulse">Active</span>
            ) : (
               <span className="flex items-center gap-1 text-xs font-semibold text-gray-400 bg-gray-400/10 px-2 py-1 rounded-full">Standby</span>
            )}
          </div>
          
          <div className="mt-auto">
            {sensorData.pumpStatus === "Stopped" ? (
               <button onClick={startPump} disabled={isLoading} className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00C2FF] to-blue-600 text-white font-bold hover:shadow-[0_0_20px_rgba(0,194,255,0.4)] transition-all flex items-center justify-center gap-2 shadow-md">
                 <Droplet size={20} /> Start Irrigation
               </button>
            ) : (
               <button onClick={stopPump} disabled={isLoading} className="w-full py-4 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold hover:shadow-[0_0_20px_rgba(255,0,0,0.4)] transition-all flex items-center justify-center gap-2 shadow-md">
                 Stop Irrigation
               </button>
            )}
          </div>
        </motion.div>
      </div>


      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-[#11131f] border border-white/5 rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Moisture Trend</h3>
            <div className="flex bg-[#050816] rounded-lg p-1 border border-white/5">
              {["24H", "1W", "1M", "3M"].map(range => (
                <button 
                  key={range}
                  onClick={() => setMoistureTimeRange(range)}
                  className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${moistureTimeRange === range ? 'bg-white/10 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          <Line 
            data={lineChartData} 
            options={{ 
              responsive: true, 
              animation: { duration: 1500, easing: 'easeOutQuart' },
              plugins: { legend: { display: false } }, 
              scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } 
            }} 
          />
        </motion.div>
        
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="bg-[#11131f] border border-white/5 rounded-2xl p-6 shadow-lg">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">Water Usage (L)</h3>
          <Bar 
            data={barChartData} 
            options={{ 
              responsive: true, 
              animation: { duration: 1000 },
              plugins: { legend: { display: false } }, 
              scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } 
            }} 
          />
        </motion.div>
      </div>
    </div>
  );
}
