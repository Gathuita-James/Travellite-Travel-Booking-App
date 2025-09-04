import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, ContactInfo, BookingReference } from '../types';

interface CartState {
  items: CartItem[];
  contactInfo: ContactInfo | null;
  bookingReference: BookingReference | null;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'CLEAR_CART' }
  | { type: 'UPDATE_CONTACT'; payload: ContactInfo }
  | { type: 'SET_BOOKING_REFERENCE'; payload: BookingReference };

const initialState: CartState = {
  items: [],
  contactInfo: null,
  bookingReference: null,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItemIndex = state.items.findIndex(item => item.id === action.payload.id);
      if (existingItemIndex >= 0) {
        return state;
      }
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      };
    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        contactInfo: null,
        bookingReference: null,
      };
    case 'UPDATE_CONTACT':
      return {
        ...state,
        contactInfo: action.payload,
      };
    case 'SET_BOOKING_REFERENCE':
      return {
        ...state,
        bookingReference: action.payload,
      };
    default:
      return state;
  }
}

interface CartContextType {
  state: CartState;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  updateContact: (contact: ContactInfo) => void;
  setBookingReference: (reference: BookingReference) => void;
  getTotalAmount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item: CartItem) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const updateContact = (contact: ContactInfo) => {
    dispatch({ type: 'UPDATE_CONTACT', payload: contact });
  };

  const setBookingReference = (reference: BookingReference) => {
    dispatch({ type: 'SET_BOOKING_REFERENCE', payload: reference });
  };

  const getTotalAmount = () => {
    return state.items.reduce((total, item) => total + (item.fare.price * item.passengers), 0);
  };

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        clearCart,
        updateContact,
        setBookingReference,
        getTotalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}