import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useSocket } from './useSocket';

const API_URL = import.meta.env.PROD ? 'https://aquasmart-k7by.onrender.com/api' : 'http://localhost:3000/api';

export const useSensorData = () => {
  const { socket, isConnected } = useSocket();
  const [sensorData, setSensorData] = useState({
    moisture: 0,
    waterTank: 0,
    rainwaterTank: 0,
    temperature: 0,
    humidity: 0,
    pumpStatus: "Unknown",
    internetStatus: "Connecting..."
  });
  
  const [history, setHistory] = useState({
    moistureData: [],
    waterUsage: []
  });

  const lastGraphUpdateRef = useRef(Date.now());

  // Fetch initial history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get(`${API_URL}/history`);
        setHistory(response.data);
      } catch (error) {
        console.error("Error fetching history:", error);
      }
    };
    fetchHistory();
  }, []);

  // Listen for live updates
  useEffect(() => {
    if (socket) {
      socket.on('sensor_update', (data) => {
        setSensorData(data);
        
        // Update the graph every 2 minutes (120,000 ms)
        const now = Date.now();
        if (now - lastGraphUpdateRef.current >= 120000) {
          lastGraphUpdateRef.current = now;
          setHistory(prevHistory => {
            if (!prevHistory.moistureData || prevHistory.moistureData.length === 0) return prevHistory;
            
            const newMoistureData = [...prevHistory.moistureData];
            newMoistureData.shift(); // Remove the oldest data point
            newMoistureData.push(data.moisture); // Push the live moisture value
            
            return {
              ...prevHistory,
              moistureData: newMoistureData
            };
          });
        }
      });

      socket.on('history_update', (newHistory) => {
        setHistory(prev => ({
          ...prev,
          waterUsage: newHistory.waterUsage
        }));
      });
    }
  }, [socket]);

  return { sensorData, history, isConnected };
};
