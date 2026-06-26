"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Ticket, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner";

export default function EventDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/events/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          toast.error(data.error);
        } else {
          setEvent(data);
        }
        setLoading(false);
      });
  }, [params.id]);

  const handleBook = async () => {
    setBookingLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId: event._id, ticketsCount: 1 }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Failed to book");
      
      toast.success("Ticket booked successfully!");
      router.push("/dashboard/client");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;
  }

  if (!event) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Event not found</div>;
  }

  const isFull = event.attendees >= event.capacity;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-24">
      {/* Hero Image */}
      <div 
        className="w-full h-[40vh] bg-slate-200 relative bg-cover bg-center"
        style={{ backgroundImage: `url(${event.imageUrl})` }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent" />
        
        <div className="absolute top-8 left-6 lg:left-12 z-20">
          <Button asChild variant="ghost" className="text-white hover:bg-white/20 rounded-full">
            <Link href="/events">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Events
            </Link>
          </Button>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 lg:px-8 -mt-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 overflow-hidden border border-slate-100 p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row gap-12">
            
            {/* Left Col - Details */}
            <div className="flex-1">
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
                {event.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-foreground leading-tight">
                {event.title}
              </h1>
              
              <div className="mt-8 space-y-6">
                <h3 className="text-xl font-bold text-slate-800">About this event</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {event.description}
                </p>
              </div>
            </div>

            {/* Right Col - Card */}
            <div className="w-full md:w-[350px] shrink-0">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sticky top-32">
                
                <div className="text-center pb-6 border-b border-slate-200">
                  <p className="text-sm text-slate-500 font-medium">Ticket Price</p>
                  <p className="text-4xl font-black text-foreground mt-2">₹{event.price}</p>
                </div>

                <div className="py-6 space-y-5">
                  <div className="flex items-center gap-4 text-slate-700 font-medium">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                      <Calendar className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Date & Time</p>
                      <p>{new Date(event.date).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-slate-700 font-medium">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Location</p>
                      <p>{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-slate-700 font-medium">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                      <Users className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Availability</p>
                      <p>{event.capacity - event.attendees} tickets left</p>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handleBook}
                  disabled={isFull || bookingLoading}
                  className="w-full h-14 rounded-xl bg-gradient-to-r from-blue-600 to-red-500 text-white text-lg font-bold shadow-lg shadow-blue-500/20 hover:opacity-90 transition-opacity"
                >
                  {bookingLoading ? "Processing..." : isFull ? "Sold Out" : "Book Ticket"}
                  {!isFull && !bookingLoading && <Ticket className="ml-2 h-5 w-5" />}
                </Button>
                
                <p className="text-center text-xs text-slate-400 mt-4">
                  Secure checkout powered by EventSphere.
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}