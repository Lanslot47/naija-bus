export interface Bus {
  _id: string;
  name: string;
  departureTime: string;
  arrivalTime: string;
  totalSeats: number;
  availableSeats: number; // ✅ number (backend)
  pricePerSeat: number;   // ✅ backend uses this
  route: {
    from: string;
    to: string;
  };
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
  status: 'valid' | 'used' | 'expired';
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
