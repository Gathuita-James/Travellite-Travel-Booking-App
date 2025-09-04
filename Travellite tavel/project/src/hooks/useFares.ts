import { useState, useEffect } from 'react';
import { Fare } from '../types';
import { api } from '../services/api';

interface UseFaresReturn {
  fares: Fare[];
  loading: boolean;
  error: string | null;
}

export function useFares(scheduleId?: string): UseFaresReturn {
  const [fares, setFares] = useState<Fare[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!scheduleId) {
      setLoading(false);
      return;
    }

    async function fetchFares() {
      try {
        setLoading(true);
        setError(null);
        const faresData = await api.getFaresByScheduleId(scheduleId);
        setFares(faresData);
      } catch (err) {
        setError('Failed to load fares. Please try again.');
        console.error('Error fetching fares:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchFares();
  }, [scheduleId]);

  return { fares, loading, error };
}