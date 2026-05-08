import { Booking } from './types';
// const api = process.env.API

const STORAGE_KEY = 'naija_bookings';

export function saveBooking(booking: Booking): void {
  // try {
    const stored = getAllBookings();
    stored.push(booking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  // }
  // catch (error) {
    // console.log(error)
  // }
}

export function getAllBookings(): Booking[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

export function getBooking(ticketId: string): Booking | undefined {
  return getAllBookings().find(b => b.ticketId === ticketId);
}

export function updateBookingStatus(ticketId: string, status: Booking['status']): boolean {
  const bookings = getAllBookings();
  const index = bookings.findIndex(b => b.ticketId === ticketId);
  if (index === -1) return false;
  bookings[index].status = status;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  return true;
}

export function validateTicket(ticketId: string): { success: boolean; message: string; booking?: Booking } {
  const booking = getBooking(ticketId);
  if (!booking) {
    return { success: false, message: 'Ticket not found. Invalid QR code.' };
  }
  if (booking.status === 'used') {
    return { success: false, message: 'This ticket has already been used.', booking };
  }
  if (booking.status === 'expired') {
    return { success: false, message: 'This ticket has expired.', booking };
  }
  // status === 'valid' → mark as used
  updateBookingStatus(ticketId, 'used');
  return { success: true, message: 'Ticket is valid. Access granted!', booking };
}

export function generateTicketId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'NB-';
  for (let i = 0; i < 8; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}
// ncpa.cpl