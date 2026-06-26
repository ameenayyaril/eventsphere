"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Ticket, MapPin, Calendar, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ClientDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bookings")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setBookings(data);
        } else {
          setBookings([]);
          toast.error(data?.error || "Failed to fetch bookings");
        }
        setLoading(false);
      })
      .catch((err) => {
        setBookings([]);
        setLoading(false);
        toast.error("Failed to fetch bookings");
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        <div className="mb-12">
          <h1 className="text-4xl font-black text-foreground">My Tickets</h1>
          <p className="mt-2 text-slate-500">View and manage all your event bookings.</p>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 rounded-3xl bg-slate-200 animate-pulse" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-slate-200 shadow-sm">
            <Ticket className="mx-auto h-16 w-16 text-slate-300 mb-4" />
            <h3 className="text-2xl font-bold text-slate-700">No tickets yet</h3>
            <p className="text-slate-500 mt-2 mb-8">You haven't booked any events yet. Explore events and book your first ticket!</p>
            <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 h-12 text-lg">
              <Link href="/events">Explore Events</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {bookings.map((booking, idx) => (
              <motion.div 
                key={booking._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col sm:flex-row rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-lg shadow-blue-900/5 group"
              >
                {/* Image Section */}
                <div 
                  className="w-full sm:w-48 h-48 sm:h-auto bg-slate-100 relative bg-cover bg-center shrink-0"
                  style={{ backgroundImage: `url(${booking.eventId?.imageUrl})` }}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                      {booking.status.toUpperCase()}
                    </span>
                    <span className="text-slate-500 font-medium text-sm">
                      {booking.ticketsCount} Ticket(s)
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-4 line-clamp-1">
                    {booking.eventId?.title}
                  </h3>

                  <div className="space-y-2 text-sm text-slate-600 font-medium mt-auto">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-blue-500" />
                      {new Date(booking.eventId?.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-red-500" />
                      <span className="truncate">{booking.eventId?.location}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400 font-medium uppercase">Total Paid</p>
                      <p className="text-lg font-black text-foreground">₹{booking.totalPrice}</p>
                    </div>
                    
                    <Button asChild variant="outline" size="sm" className="rounded-full text-blue-600 border-blue-200 hover:bg-blue-50">
                      <Link href={`/events/${booking.eventId?._id}`}>
                        View Event <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
