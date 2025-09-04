export interface Route {
  id: string;
  origin: string;
  destination: string;
  originCode: string;
  destinationCode: string;
}

export interface Operator {
  id: string;
  name: string;
  logo?: string;
  rating: number;
  busTypes: string[];
}

export interface Schedule {
  id: string;
  routeId: string;
  operatorId: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  busType: string;
  amenities: string[];
  availableSeats: number;
  totalSeats: number;
}

export interface Fare {
  id: string;
  scheduleId: string;
  seatClass: string;
  price: number;
  currency: string;
  policies: {
    cancellation: string;
    modification: string;
  };
}

export interface CartItem {
  id: string;
  schedule: Schedule;
  fare: Fare;
  operator: Operator;
  route: Route;
  passengers: number;
}

export interface SearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  passengers: number;
}

export interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface BookingReference {
  code: string;
  email: string;
  amount: number;
  currency: string;
}