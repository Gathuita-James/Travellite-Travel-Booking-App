import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Download, Mail, Home } from 'lucide-react';
import { useCart } from '../store/CartContext';

export function SuccessPage() {
  const navigate = useNavigate();
  const { state, clearCart } = useCart();

  useEffect(() => {
    // Auto-clear cart after successful booking
    const timer = setTimeout(() => {
      clearCart();
    }, 10000); // Clear after 10 seconds

    return () => clearTimeout(timer);
  }, [clearCart]);

  if (!state.bookingReference) {
    navigate('/');
    return null;
  }

  const { bookingReference, contactInfo, items } = state;

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
      <div className="max-w-2xl mx-auto p-8 animate-fade-in">
        <div className="bg-white p-8 rounded-lg shadow-md border border-neutral-200 text-center">
          <CheckCircle className="h-16 w-16 text-secondary-600 mx-auto mb-6 animate-bounce-subtle" />
          
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">Booking Confirmed!</h1>
          <p className="text-neutral-600 mb-8">
            Your travel booking has been successfully confirmed. A confirmation email has been sent to{' '}
            <span className="font-medium">{contactInfo?.email}</span>.
          </p>

          {/* Booking Details */}
          <div className="bg-neutral-50 p-6 rounded-lg mb-8 text-left">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-neutral-700">Booking Reference:</span>
                <div className="text-lg font-bold text-primary-600 mt-1">
                  {bookingReference.code}
                </div>
              </div>
              <div>
                <span className="font-medium text-neutral-700">Total Amount:</span>
                <div className="text-lg font-bold text-secondary-600 mt-1">
                  ${bookingReference.amount}
                </div>
              </div>
            </div>
          </div>

          {/* Trip Summary */}
          <div className="text-left mb-8">
            <h2 className="text-lg font-semibold text-neutral-900 mb-4">Trip Details</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-start p-3 bg-neutral-50 rounded-lg">
                  <div>
                    <div className="font-medium text-neutral-900">
                      {item.route.origin} → {item.route.destination}
                    </div>
                    <div className="text-sm text-neutral-600">
                      {item.operator.name} • {item.schedule.departureTime} • {item.fare.seatClass}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-neutral-900">${item.fare.price * item.passengers}</div>
                    <div className="text-sm text-neutral-600">{item.passengers} passenger(s)</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.print()}
              className="flex items-center justify-center space-x-2 bg-neutral-100 text-neutral-700 px-6 py-3 rounded-lg hover:bg-neutral-200 transition-colors duration-200"
            >
              <Download className="h-5 w-5" />
              <span>Download Receipt</span>
            </button>
            
            <button
              onClick={() => navigate('/')}
              className="flex items-center justify-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors duration-200"
            >
              <Home className="h-5 w-5" />
              <span>Book Another Trip</span>
            </button>
          </div>

          <div className="mt-8 p-4 bg-accent-50 border border-accent-200 rounded-lg">
            <div className="flex items-center justify-center space-x-2 text-accent-800">
              <Mail className="h-5 w-5" />
              <span className="text-sm font-medium">
                Confirmation email sent to {contactInfo?.email}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}