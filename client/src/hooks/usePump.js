import axios from 'axios';
import { useState } from 'react';

const API_URL = import.meta.env.PROD ? 'https://aquasmart-k7by.onrender.com/api' : 'http://localhost:3000/api';

export const usePump = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const startPump = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await axios.post(`${API_URL}/pump/on`);
    } catch (err) {
      setError("Failed to start pump.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const stopPump = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await axios.post(`${API_URL}/pump/off`);
    } catch (err) {
      setError("Failed to stop pump.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return { startPump, stopPump, isLoading, error };
};
