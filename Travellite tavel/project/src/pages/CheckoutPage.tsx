import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, CreditCard } from 'lucide-react';
import { useCart } from '../store/CartContext';
import { ContactInfo } from '../types';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { state, updateContact, setBookingReference, getTotalAmount } = useCart();
  
  const [contactInfo, setContactInfoState] = useState<ContactInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  const [errors, setErrors] = useState<Partial<ContactInfo>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactInfo> = {};

    if (!contactInfo.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!contactInfo.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!contactInfo.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(contactInfo.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!contactInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateBookingReference = (): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from({ length: 8 }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate booking process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    updateContact(contactInfo);
    setBookingReference({
      code: generateBookingReference(),
      email: contactInfo.email,
      amount: getTotalAmount(),
      currency: 'USD',
    });

    navigate('/success');
  };

  const isFormValid = contactInfo.firstName && contactInfo.lastName && contactInfo.email && contactInfo.phone;

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-neutral-900 mb-4">No items in cart</h1>
          <p className="text-neutral-600 mb-6">Add items to your cart before proceeding to checkout.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            Start Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Cart</span>
        </button>

        <h1 className="text-3xl font-bold text-neutral-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md border border-neutral-200">
              <h2 className="text-xl font-semibold text-neutral-900 mb-6">Contact Information</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-neutral-700 mb-2">
                    First Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-neutral-400" />
                    <input
                      type="text"
                      id="firstName"
                      value={contactInfo.firstName}
                      onChange={(e) => {
                        setContactInfoState(prev => ({ ...prev, firstName: e.target.value }));
                        setErrors(prev => ({ ...prev, firstName: '' }));
                      }}
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${
                        errors.firstName ? 'border-red-300' : 'border-neutral-300'
                      }`}
                      placeholder="John"
                    />
                  </div>
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-neutral-700 mb-2">
                    Last Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-neutral-400" />
                    <input
                      type="text"
                      id="lastName"
                      value={contactInfo.lastName}
                      onChange={(e) => {
                        setContactInfoState(prev => ({ ...prev, lastName: e.target.value }));
                        setErrors(prev => ({ ...prev, lastName: '' }));
                      }}
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${
                        errors.lastName ? 'border-red-300' : 'border-neutral-300'
                      }`}
                      placeholder="Doe"
                    />
                  </div>
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-neutral-400" />
                  <input
                    type="email"
                    id="email"
                    value={contactInfo.email}
                    onChange={(e) => {
                      setContactInfoState(prev => ({ ...prev, email: e.target.value }));
                      setErrors(prev => ({ ...prev, email: '' }));
                    }}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${
                      errors.email ? 'border-red-300' : 'border-neutral-300'
                    }`}
                    placeholder="john@example.com"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div className="mb-6">
                <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-neutral-400" />
                  <input
                    type="tel"
                    id="phone"
                    value={contactInfo.phone}
                    onChange={(e) => {
                      setContactInfoState(prev => ({ ...prev, phone: e.target.value }));
                      setErrors(prev => ({ ...prev, phone: '' }));
                    }}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 ${
                      errors.phone ? 'border-red-300' : 'border-neutral-300'
                    }`}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className={`w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  isFormValid && !isSubmitting
                    ? 'bg-secondary-600 text-white hover:bg-secondary-700 shadow-md hover:shadow-lg'
                    : 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
                }`}
              >
                <CreditCard className="h-5 w-5" />
                <span>{isSubmitting ? 'Processing...' : 'Confirm Booking'}</span>
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-200 sticky top-4">
              <h2 className="text-xl font-semibold text-neutral-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {state.items.map((item) => (
                  <div key={item.id} className="border-b border-neutral-200 pb-4 last:border-b-0">
                    <div className="text-sm font-medium text-neutral-900 mb-1">
                      {item.route.origin} → {item.route.destination}
                    </div>
                    <div className="text-sm text-neutral-600 mb-2">
                      {item.operator.name} • {item.schedule.departureTime}
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>{item.fare.seatClass} × {item.passengers}</span>
                      <span className="font-medium">${item.fare.price * item.passengers}</span>
                    </div>
                  </div>
                ))}
                
                <div className="flex justify-between text-lg font-semibold pt-4">
                  <span>Total</span>
                  <span className="text-primary-600">${getTotalAmount()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}