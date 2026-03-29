export interface Bus {
  id: string;
  name: string;
  departure: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  totalSeats: number;
  availableSeats: number[];
}

export interface Booking {
  ticketId: string;
  busName: string;
  departure: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  travelDate: string;
  seatNumber: number;
  passengerName: string;
  email: string;
  phone: string;
  price: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface BookingFormData {
  departure: string;
  destination: string;
  travelDate: string;
}

export interface PassengerInfo {
  fullName: string;
  email: string;
  phone: string;
}
