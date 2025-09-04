import React from 'react';
import { SearchForm } from '../components/SearchForm';
import { MapPin, Clock, Shield, Star } from 'lucide-react';

export function HomePage() {
  const features = [
    {
      icon: MapPin,
      title: 'Wide Coverage',
      description: 'Travel to hundreds of destinations across the country with our extensive network.',
    },
    {
      icon: Clock,
      title: 'Real-time Updates',
      description: 'Get live updates on schedules, delays, and availability for better travel planning.',
    },
    {
      icon: Shield,
      title: 'Secure Booking',
      description: 'Your personal and payment information is protected with enterprise-grade security.',
    },
    {
      icon: Star,
      title: 'Premium Service',
      description: 'Experience comfort and convenience with our carefully selected operator partners.',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div 
          className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'multiply',
          }}
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up">
              Travel Made Simple
            </h1>
            <p className="text-xl sm:text-2xl text-primary-100 max-w-3xl mx-auto animate-slide-up">
              Book comfortable bus journeys to your favorite destinations with just a few clicks
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto animate-slide-up">
            <SearchForm />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Why Choose Travellite?</h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              We make bus travel convenient, comfortable, and affordable for everyone
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="text-center p-6 bg-white rounded-lg shadow-sm border border-neutral-200 hover:shadow-md transition-shadow duration-200 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <feature.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{feature.title}</h3>
                <p className="text-neutral-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Popular Routes</h2>
            <p className="text-xl text-neutral-600">Discover the most traveled destinations</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { from: 'New York', to: 'Washington D.C.', price: 'from $45', image: 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=600' },
              { from: 'Los Angeles', to: 'San Francisco', price: 'from $85', image: 'https://images.pexels.com/photos/315191/pexels-photo-315191.jpeg?auto=compress&cs=tinysrgb&w=600' },
              { from: 'Miami', to: 'Orlando', price: 'from $25', image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=600' },
            ].map((route, index) => (
              <div 
                key={`${route.from}-${route.to}`} 
                className="group cursor-pointer bg-white rounded-lg shadow-md border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-200 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div 
                  className="h-48 bg-gradient-to-r from-primary-400 to-primary-600 bg-cover bg-center"
                  style={{ backgroundImage: `url(${route.image})` }}
                ></div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    {route.from} → {route.to}
                  </h3>
                  <p className="text-accent-600 font-semibold">{route.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}