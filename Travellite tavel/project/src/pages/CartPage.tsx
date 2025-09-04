import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../store/CartContext';

export function CartPage() {
  const navigate = useNavigate();
  const { state, removeItem, getTotalAmount } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center p-8">
          <ShoppingCart className="h-16 w-16 text-neutral-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-neutral-900 mb-2">Your cart is empty</h1>
          <p className="text-neutral-600 mb-6">
            Start planning your journey by searching for routes
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            Find Routes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <h1 className="text-3xl font-bold text-neutral-900 mb-8">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {state.items.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                onRemove={() => removeItem(item.id)}
              />
            ))}
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-200 sticky top-4">
              <h2 className="text-xl font-semibold text-neutral-900 mb-6">Booking Summary</h2>
              
              <div className="space-y-4 mb-6">
                {state.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-neutral-600">
                      {item.route.origin} → {item.route.destination} ({item.passengers}x)
                    </span>
                    <span className="font-medium text-neutral-900">
                      ${item.fare.price * item.passengers}
                    </span>
                  </div>
                ))}
                <hr className="border-neutral-200" />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-primary-600">${getTotalAmount()}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-secondary-600 text-white px-6 py-3 rounded-lg hover:bg-secondary-700 transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CartItemCardProps {
  item: CartItem;
  onRemove: () => void;
}

function CartItemCard({ item, onRemove }: CartItemCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-neutral-200">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-neutral-900 mb-1">
            {item.route.origin} → {item.route.destination}
          </h3>
          <p className="text-neutral-600 mb-2">{item.operator.name} • {item.schedule.busType}</p>
          <div className="flex items-center space-x-4 text-sm text-neutral-600">
            <span>Departure: {item.schedule.departureTime}</span>
            <span>•</span>
            <span>Duration: {item.schedule.duration}</span>
          </div>
        </div>
        <button
          onClick={onRemove}
          className="mt-4 sm:mt-0 p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors duration-200"
          title="Remove from cart"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>

      <div className="border-t border-neutral-200 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="mb-4 sm:mb-0">
            <span className="text-sm font-medium text-neutral-900">{item.fare.seatClass} Class</span>
            <p className="text-sm text-neutral-600">{item.passengers} passenger(s)</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-neutral-900">
              ${item.fare.price * item.passengers}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}