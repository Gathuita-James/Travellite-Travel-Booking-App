import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Users, ArrowLeftRight } from 'lucide-react';
import { SearchParams } from '../types';
import { format, addDays } from 'date-fns';

interface SearchFormProps {
  initialValues?: Partial<SearchParams>;
}

export function SearchForm({ initialValues }: SearchFormProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<SearchParams>({
    origin: initialValues?.origin || '',
    destination: initialValues?.destination || '',
    departureDate: initialValues?.departureDate || format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    passengers: initialValues?.passengers || 1,
  });

  const [errors, setErrors] = useState<Partial<SearchParams>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<SearchParams> = {};

    if (!formData.origin.trim()) {
      newErrors.origin = 'Origin is required';
    }

    if (!formData.destination.trim()) {
      newErrors.destination = 'Destination is required';
    }

    if (formData.origin.toLowerCase() === formData.destination.toLowerCase()) {
      newErrors.destination = 'Destination must be different from origin';
    }

    if (!formData.departureDate) {
      newErrors.departureDate = 'Departure date is required';
    }

    if (formData.passengers < 1 || formData.passengers > 10) {
      newErrors.passengers = 'Passengers must be between 1 and 10';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const searchParams = new URLSearchParams({
        origin: formData.origin,
        destination: formData.destination,
        date: formData.departureDate,
        passengers: formData.passengers.toString(),
      });
      
      navigate(`/results?${searchParams.toString()}`);
    }
  };

  const handleSwapLocations = () => {
    setFormData(prev => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin,
    }));
    setErrors(prev => ({
      ...prev,
      origin: '',
      destination: '',
    }));
  };

  const isFormValid = formData.origin && formData.destination && formData.departureDate && formData.passengers >= 1;

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border border-neutral-200">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="relative">
          <label htmlFor="origin" className="block text-sm font-medium text-neutral-700 mb-1">
            From
          </label>
          <input
            type="text"
            id="origin"
            value={formData.origin}
            onChange={(e) => {
              setFormData(prev => ({ ...prev, origin: e.target.value }));
              setErrors(prev => ({ ...prev, origin: '' }));
            }}
            placeholder="Origin city"
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${
              errors.origin ? 'border-red-300' : 'border-neutral-300'
            }`}
          />
          {errors.origin && <p className="text-red-500 text-xs mt-1">{errors.origin}</p>}
        </div>

        <div className="relative">
          <label htmlFor="destination" className="block text-sm font-medium text-neutral-700 mb-1">
            To
          </label>
          <div className="flex">
            <input
              type="text"
              id="destination"
              value={formData.destination}
              onChange={(e) => {
                setFormData(prev => ({ ...prev, destination: e.target.value }));
                setErrors(prev => ({ ...prev, destination: '' }));
              }}
              placeholder="Destination city"
              className={`w-full px-4 py-3 border rounded-l-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${
                errors.destination ? 'border-red-300' : 'border-neutral-300'
              }`}
            />
            <button
              type="button"
              onClick={handleSwapLocations}
              className="px-3 border border-l-0 border-neutral-300 rounded-r-lg bg-neutral-50 hover:bg-neutral-100 transition-colors duration-200"
              title="Swap origin and destination"
            >
              <ArrowLeftRight className="h-4 w-4 text-neutral-600" />
            </button>
          </div>
          {errors.destination && <p className="text-red-500 text-xs mt-1">{errors.destination}</p>}
        </div>

        <div>
          <label htmlFor="departureDate" className="block text-sm font-medium text-neutral-700 mb-1">
            Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 h-5 w-5 text-neutral-400 pointer-events-none" />
            <input
              type="date"
              id="departureDate"
              value={formData.departureDate}
              onChange={(e) => {
                setFormData(prev => ({ ...prev, departureDate: e.target.value }));
                setErrors(prev => ({ ...prev, departureDate: '' }));
              }}
              min={format(new Date(), 'yyyy-MM-dd')}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${
                errors.departureDate ? 'border-red-300' : 'border-neutral-300'
              }`}
            />
          </div>
          {errors.departureDate && <p className="text-red-500 text-xs mt-1">{errors.departureDate}</p>}
        </div>

        <div>
          <label htmlFor="passengers" className="block text-sm font-medium text-neutral-700 mb-1">
            Passengers
          </label>
          <div className="relative">
            <Users className="absolute left-3 top-3 h-5 w-5 text-neutral-400 pointer-events-none" />
            <select
              id="passengers"
              value={formData.passengers}
              onChange={(e) => {
                setFormData(prev => ({ ...prev, passengers: parseInt(e.target.value, 10) }));
                setErrors(prev => ({ ...prev, passengers: '' }));
              }}
              className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${
                errors.passengers ? 'border-red-300' : 'border-neutral-300'
              }`}
            >
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} {i + 1 === 1 ? 'Passenger' : 'Passengers'}
                </option>
              ))}
            </select>
          </div>
          {errors.passengers && <p className="text-red-500 text-xs mt-1">{errors.passengers}</p>}
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              isFormValid
                ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-md hover:shadow-lg'
                : 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
            }`}
          >
            <Search className="h-5 w-5" />
            <span>Search</span>
          </button>
        </div>
      </div>
    </form>
  );
}