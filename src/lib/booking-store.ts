import { Booking } from './types';

// Simple in-memory store (replace with Supabase later)
const bookings: Booking[] = [];

export function saveBooking(booking: Booking): void {
  bookings.push(booking);
  // Also persist to localStorage
  const stored = JSON.parse(localStorage.getItem('naija_bookings') || '[]');
  stored.push(booking);
  localStorage.setItem('naija_bookings', JSON.stringify(stored));
}

export function getBooking(ticketId: string): Booking | undefined {
  const stored: Booking[] = JSON.parse(localStorage.getItem('naija_bookings') || '[]');
  return stored.find(b => b.ticketId === ticketId);
}

export function generateTicketId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'NB-';
  for (let i = 0; i < 8; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}
