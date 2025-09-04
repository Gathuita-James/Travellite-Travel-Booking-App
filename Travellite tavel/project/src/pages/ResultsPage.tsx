import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Filter, SortAsc, Clock, Users, MapPin, Wifi, Zap } from 'lucide-react';
import { useSchedules } from '../hooks/useSchedules';
import { ScheduleCardSkeleton } from '../components/LoadingSkeleton';
import { SearchParams, Schedule, Operator, Route } from '../types';

export function ResultsPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const searchData: SearchParams = {
    origin: searchParams.get('origin') || '',
    destination: searchParams.get('destination') || '',
    departureDate: searchParams.get('date') || '',
    passengers: parseInt(searchParams.get('passengers') || '1', 10),
  };

  const { schedules, routes, operators, loading, error } = useSchedules(searchData);
  
  const [filters, setFilters] = useState({
    operator: '',
    timeSlot: '',
    busType: '',
  });
  
  const [sortBy, setSortBy] = useState<'price' | 'time' | 'duration'>('time');

  // Filter and sort schedules
  const filteredAndSortedSchedules = useMemo(() => {
    let filtered = schedules.filter(schedule => {
      if (filters.operator && schedule.operatorId !== filters.operator) return false;
      if (filters.busType && schedule.busType !== filters.busType) return false;
      if (filters.timeSlot) {
        const hour = parseInt(schedule.departureTime.split(':')[0], 10);
        switch (filters.timeSlot) {
          case 'morning':
            if (hour < 6 || hour >= 12) return false;
            break;
          case 'afternoon':
            if (hour < 12 || hour >= 18) return false;
            break;
          case 'evening':
            if (hour < 18) return false;
            break;
        }
      }
      return true;
    });

    // Sort schedules
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'time':
          return a.departureTime.localeCompare(b.departureTime);
        case 'duration':
          const aDuration = parseInt(a.duration.split('h')[0]) * 60 + parseInt(a.duration.split('h')[1]?.split('m')[0] || '0');
          const bDuration = parseInt(b.duration.split('h')[0]) * 60 + parseInt(b.duration.split('h')[1]?.split('m')[0] || '0');
          return aDuration - bDuration;
        case 'price':
          return 0; // Price sorting would require fare data
        default:
          return 0;
      }
    });

    return filtered;
  }, [schedules, filters, sortBy]);

  const getOperatorName = (operatorId: string): string => {
    return operators.find(op => op.id === operatorId)?.name || 'Unknown Operator';
  };

  const getOperatorRating = (operatorId: string): number => {
    return operators.find(op => op.id === operatorId)?.rating || 0;
  };

  const getRouteName = (routeId: string): string => {
    const route = routes.find(r => r.id === routeId);
    return route ? `${route.origin} → ${route.destination}` : 'Unknown Route';
  };

  const busTypes = [...new Set(schedules.map(s => s.busType))];
  const timeSlots = [
    { value: 'morning', label: 'Morning (6AM - 12PM)' },
    { value: 'afternoon', label: 'Afternoon (12PM - 6PM)' },
    { value: 'evening', label: 'Evening (6PM onwards)' },
  ];

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-neutral-900 mb-4">Error Loading Results</h1>
          <p className="text-neutral-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Summary */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-200 mb-8">
          <h1 className="text-2xl font-bold text-neutral-900 mb-4">
            {searchData.origin} to {searchData.destination}
          </h1>
          <p className="text-neutral-600">
            {searchData.departureDate} • {searchData.passengers} {searchData.passengers === 1 ? 'passenger' : 'passengers'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-200 sticky top-4">
              <div className="flex items-center space-x-2 mb-6">
                <Filter className="h-5 w-5 text-neutral-600" />
                <h2 className="text-lg font-semibold text-neutral-900">Filters</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Operator
                  </label>
                  <select
                    value={filters.operator}
                    onChange={(e) => setFilters(prev => ({ ...prev, operator: e.target.value }))}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">All Operators</option>
                    {operators.map(operator => (
                      <option key={operator.id} value={operator.id}>
                        {operator.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Departure Time
                  </label>
                  <select
                    value={filters.timeSlot}
                    onChange={(e) => setFilters(prev => ({ ...prev, timeSlot: e.target.value }))}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Any Time</option>
                    {timeSlots.map(slot => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Bus Type
                  </label>
                  <select
                    value={filters.busType}
                    onChange={(e) => setFilters(prev => ({ ...prev, busType: e.target.value }))}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">All Types</option>
                    {busTypes.map(type => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => setFilters({ operator: '', timeSlot: '', busType: '' })}
                  className="w-full text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors duration-200"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <h2 className="text-xl font-semibold text-neutral-900 mb-4 sm:mb-0">
                {loading ? 'Loading...' : `${filteredAndSortedSchedules.length} results found`}
              </h2>
              
              <div className="flex items-center space-x-2">
                <SortAsc className="h-5 w-5 text-neutral-600" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'price' | 'time' | 'duration')}
                  className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="time">Sort by Time</option>
                  <option value="duration">Sort by Duration</option>
                  <option value="price">Sort by Price</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {loading ? (
                Array.from({ length: 3 }, (_, i) => (
                  <ScheduleCardSkeleton key={i} />
                ))
              ) : filteredAndSortedSchedules.length === 0 ? (
                <div className="text-center py-16">
                  <MapPin className="h-16 w-16 text-neutral-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">No routes found</h3>
                  <p className="text-neutral-600 mb-6">
                    Try adjusting your search criteria or filters
                  </p>
                  <button
                    onClick={() => navigate('/')}
                    className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-200"
                  >
                    New Search
                  </button>
                </div>
              ) : (
                filteredAndSortedSchedules.map((schedule, index) => (
                  <ScheduleCard 
                    key={schedule.id} 
                    schedule={schedule}
                    operator={operators.find(op => op.id === schedule.operatorId)!}
                    route={routes.find(r => r.id === schedule.routeId)!}
                    animationDelay={index * 0.1}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ScheduleCardProps {
  schedule: Schedule;
  operator: Operator;
  route: Route;
  animationDelay: number;
}

function ScheduleCard({ schedule, operator, route, animationDelay }: ScheduleCardProps) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/details/${schedule.id}`);
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi className="h-4 w-4" />;
      case 'usb charging':
        return <Zap className="h-4 w-4" />;
      default:
        return <span className="text-xs">•</span>;
    }
  };

  return (
    <div 
      className="bg-white p-6 rounded-lg shadow-md border border-neutral-200 hover:shadow-lg transition-all duration-200 animate-slide-up"
      style={{ animationDelay: `${animationDelay}s` }}
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-neutral-900">{operator.name}</h3>
              <div className="flex items-center space-x-1 text-sm text-neutral-600">
                <span>⭐ {operator.rating}</span>
                <span>•</span>
                <span>{schedule.busType}</span>
              </div>
            </div>
            <div className="text-right sm:ml-4">
              <div className="flex items-center space-x-2 text-sm text-neutral-600">
                <Users className="h-4 w-4" />
                <span>{schedule.availableSeats} seats left</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-8 mb-4">
            <div className="flex items-center space-x-4 mb-2 sm:mb-0">
              <div className="text-center">
                <div className="text-xl font-bold text-neutral-900">{schedule.departureTime}</div>
                <div className="text-sm text-neutral-600">{route.originCode}</div>
              </div>
              <div className="flex-1 text-center">
                <div className="text-sm text-neutral-600 mb-1">{schedule.duration}</div>
                <div className="h-px bg-neutral-300 relative">
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary-600 rounded-full h-2 w-2"></div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-neutral-900">{schedule.arrivalTime}</div>
                <div className="text-sm text-neutral-600">{route.destinationCode}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            {schedule.amenities.map(amenity => (
              <div key={amenity} className="flex items-center space-x-1 bg-neutral-100 px-2 py-1 rounded text-xs text-neutral-600">
                {getAmenityIcon(amenity)}
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:ml-8 text-center lg:text-right">
          <div className="text-2xl font-bold text-neutral-900 mb-2">from $45</div>
          <button
            onClick={handleViewDetails}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}