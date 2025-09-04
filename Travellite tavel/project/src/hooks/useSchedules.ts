import { useState, useEffect } from 'react';
import { Schedule, Route, Operator, SearchParams } from '../types';
import { api } from '../services/api';

interface UseSchedulesReturn {
  schedules: Schedule[];
  routes: Route[];
  operators: Operator[];
  loading: boolean;
  error: string | null;
}

export function useSchedules(searchParams?: SearchParams): UseSchedulesReturn {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [operators, setOperators] = useState<Operator[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        
        const [schedulesData, routesData, operatorsData] = await Promise.all([
          api.getSchedules(),
          api.getRoutes(),
          api.getOperators(),
        ]);

        let filteredSchedules = schedulesData;

        if (searchParams?.origin && searchParams?.destination) {
          const route = routesData.find(
            r => r.origin.toLowerCase() === searchParams.origin.toLowerCase() &&
                 r.destination.toLowerCase() === searchParams.destination.toLowerCase()
          );
          
          if (route) {
            filteredSchedules = schedulesData.filter(s => s.routeId === route.id);
          } else {
            filteredSchedules = [];
          }
        }

        setSchedules(filteredSchedules);
        setRoutes(routesData);
        setOperators(operatorsData);
      } catch (err) {
        setError('Failed to load schedules. Please try again.');
        console.error('Error fetching schedules:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [searchParams?.origin, searchParams?.destination]);

  return {
    schedules,
    routes,
    operators,
    loading,
    error,
  };
}