import { Booking } from "./booking.entity";

const bookings: Booking[] = [];

export const BookingRepository = {
  list: () => bookings,
  findById: (id: string) => bookings.find(b => b.id === id),
  create: (b: Booking) => { bookings.push(b); return b; },
  update: (id: string, patch: Partial<Booking>) => {
    const idx = bookings.findIndex(b => b.id === id);
    if (idx === -1) return null;
    bookings[idx] = { ...bookings[idx], ...patch };
    return bookings[idx];
  },
  remove: (id: string) => {
    const idx = bookings.findIndex(b => b.id === id);
    if (idx === -1) return false;
    bookings.splice(idx, 1);
    return true;
  }
};