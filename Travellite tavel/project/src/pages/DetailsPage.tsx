import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Users, Star, Shield, RotateCcw, Wifi, Zap } from 'lucide-react';
import { useSchedules } from '../hooks/useSchedules';
import { useFares } from '../hooks/useFares';
import { useCart } from '../store/CartContext';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { CartItem } from '../types';

export function DetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { schedules, routes, operators, loading: schedulesLoading } = useSchedules();
  const { fares, loading: faresLoading } = useFares(id);
  const { addItem } = useCart();

  const schedule = schedules.find(s => s.id === id);
  const route = schedule ? routes.find(r => r.id === schedule.routeId) : null;
  const operator = schedule ? operators.find(o => o.id === schedule.operatorId) : null;

  const loading = schedulesLoading || faresLoading;

  const handleAddToCart = (fareId: string) => {
    if (!schedule || !route || !operator) return;

    const fare = fares.find(f => f.id === fareId);
    if (!fare) return;

    const cartItem: CartItem = {
      id: `${schedule.id}-${fare.id}-${Date.now()}`,
      schedule,
      fare,
      operator,
      route,
      passengers: 1,
    };

    addItem(cartItem);
    navigate('/cart');
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi className="h-5 w-5 text-primary-600" />;
      case 'usb charging':
        return <Zap className="h-5 w-5 text-primary-600" />;
      default:
        return <span className="text-primary-600">✓</span>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
          <LoadingSkeleton className="h-8 w-32 mb-6" />
          <LoadingSkeleton className="h-64 mb-6" />
          <LoadingSkeleton className="h-48" />
        </div>
      </div>
    );
  }

  if (!schedule || !route || !operator) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-neutral-900 mb-4">Trip Not Found</h1>
          <p className="text-neutral-600 mb-6">The requested trip could not be found.</p>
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
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Results</span>
        </button>

        {/* Trip Overview */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-200 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                {route.origin} to {route.destination}
              </h1>
              <div className="flex items-center space-x-4 text-neutral-600">
                <span className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{schedule.duration}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{schedule.availableSeats} seats available</span>
                </span>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="text-2xl font-bold text-neutral-900">{operator.name}</div>
              <div className="flex items-center justify-center lg:justify-end space-x-1 text-sm text-neutral-600">
                <Star className="h-4 w-4 text-accent-500" />
                <span>{operator.rating} rating</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-neutral-50 rounded-lg">
              <div className="text-lg font-semibold text-neutral-900">Departure</div>
              <div className="text-2xl font-bold text-primary-600">{schedule.departureTime}</div>
              <div className="text-sm text-neutral-600">{route.origin}</div>
            </div>
            <div className="text-center p-4 bg-neutral-50 rounded-lg">
              <div className="text-lg font-semibold text-neutral-900">Duration</div>
              <div className="text-2xl font-bold text-neutral-900">{schedule.duration}</div>
              <div className="text-sm text-neutral-600">{schedule.busType}</div>
            </div>
            <div className="text-center p-4 bg-neutral-50 rounded-lg">
              <div className="text-lg font-semibold text-neutral-900">Arrival</div>
              <div className="text-2xl font-bold text-primary-600">{schedule.arrivalTime}</div>
              <div className="text-sm text-neutral-600">{route.destination}</div>
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-200 mb-8">
          <h2 className="text-xl font-semibold text-neutral-900 mb-4">Bus Amenities</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {schedule.amenities.map(amenity => (
              <div key={amenity} className="flex items-center space-x-2 text-neutral-700">
                {getAmenityIcon(amenity)}
                <span className="text-sm">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Seat Classes */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-200">
          <h2 className="text-xl font-semibold text-neutral-900 mb-6">Select Seat Class</h2>
          <div className="space-y-4">
            {fares.map(fare => (
              <div
                key={fare.id}
                className="border border-neutral-200 rounded-lg p-4 hover:border-primary-300 transition-colors duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1 mb-4 sm:mb-0">
                    <h3 className="text-lg font-semibold text-neutral-900 mb-2">{fare.seatClass}</h3>
                    <div className="space-y-2 text-sm text-neutral-600">
                      <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4" />
                        <span>{fare.policies.cancellation}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RotateCcw className="h-4 w-4" />
                        <span>{fare.policies.modification}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center sm:text-right">
                    <div className="text-2xl font-bold text-neutral-900 mb-2">
                      ${fare.price}
                    </div>
                    <button
                      onClick={() => handleAddToCart(fare.id)}
                      className="bg-secondary-600 text-white px-6 py-2 rounded-lg hover:bg-secondary-700 transition-colors duration-200"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}