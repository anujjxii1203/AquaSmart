import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import DashboardPage from './pages/DashboardPage';
import WaterHarvesting from './pages/WaterHarvesting';
import ComingSoon from './pages/ComingSoon';
import Preloader from './components/Preloader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial system load time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // 2.5 seconds loading screen
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <AnimatePresence>
        {loading && <Preloader key="preloader" />}
      </AnimatePresence>

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="water-harvesting" element={<WaterHarvesting />} />
          <Route path="app" element={<ComingSoon />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
