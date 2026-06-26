export type Booking = {
    id: string;
    title: string;
    date: string;
    location: string;
    price: number;
  };
  
  const STORAGE_KEY = "event_bookings";
  
  /* Get all bookings */
  export function getBookings(): Booking[] {
    if (typeof window === "undefined") return [];
  
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }
  
  /* Add new booking */
  export function addBooking(booking: Booking) {
    const existing = getBookings();
  
    const updated = [...existing, booking];
  
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  
  /* Clear all bookings */
  export function clearBookings() {
    localStorage.removeItem(STORAGE_KEY);
  }