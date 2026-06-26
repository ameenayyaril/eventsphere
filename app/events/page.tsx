"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner";

function EventsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "All";

  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);
    const url = categoryParam !== "All" 
      ? `/api/events?category=${encodeURIComponent(categoryParam)}` 
      : "/api/events";

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setEvents(data);
        } else {
          setEvents([]);
          toast.error(data?.error || "Failed to fetch events");
        }
        setLoading(false);
      })
      .catch((err) => {
        setEvents([]);
        setLoading(false);
        toast.error("Failed to fetch events");
      });
  }, [categoryParam]);

  const filteredEvents = Array.isArray(events) ? events.filter((e) =>
    e?.title?.toLowerCase().includes(search.toLowerCase())
  ) : [];

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-foreground">
              {categoryParam !== "All" ? `${categoryParam} Events` : "Explore Events"}
            </h1>
            <p className="mt-2 text-slate-500">
              {categoryParam !== "All" 
                ? `Showing best ${categoryParam} events happening near you.` 
                : "Find the best experiences happening near you."}
            </p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search events..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow shadow-sm"
              />
            </div>
            {categoryParam !== "All" && (
              <Button asChild variant="outline" className="rounded-xl border-slate-200 text-slate-600 h-10 px-4">
                <Link href="/events">Clear Category</Link>
              </Button>
            )}
          </div>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-96 rounded-3xl bg-slate-200 animate-pulse" />
            ))}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-700">No events found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your search criteria or clear the filters</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-300 flex flex-col"
              >
                {/* Image Placeholder */}
                <div 
                  className="h-48 bg-slate-100 relative bg-cover bg-center"
                  style={{ backgroundImage: `url(${event.imageUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&auto=format&fit=crop&q=60'})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold text-white">
                      {event.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 z-20">
                    <h3 className="text-xl font-bold text-white shadow-sm line-clamp-1">
                      {event.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-3 text-sm font-medium text-slate-600 flex-1">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
                        <MapPin className="h-4 w-4 text-red-600" />
                      </div>
                      <span className="truncate">{event.location}</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                        <Calendar className="h-4 w-4 text-blue-600" />
                      </div>
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                        <Users className="h-4 w-4 text-slate-500" />
                      </div>
                      <span>{event.attendees || 0} / {event.capacity} Attending</span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between pt-6 border-t border-slate-100">
                    <div>
                      <p className="text-xl font-black text-foreground">₹{event.price}</p>
                    </div>
                    <Button asChild className="rounded-full bg-gradient-to-r from-blue-600 to-red-500 text-white px-6 py-2 shadow-md hover:shadow-blue-500/20 hover:scale-105 transition-all">
                      <Link href={`/events/${event._id}`}>Details</Link>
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

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading Events...</div>}>
      <EventsContent />
    </Suspense>
  );
}