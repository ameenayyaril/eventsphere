"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const events = [
  {
    title: "AI Innovation Summit",
    location: "Bangalore",
    date: "Aug 12, 2026",
    attendees: "3.2K",
    rating: 4.8,
    price: "₹799",
  },
  {
    title: "Startup Connect 2026",
    location: "Mumbai",
    date: "Sep 05, 2026",
    attendees: "5.1K",
    rating: 4.9,
    price: "₹999",
  },
  {
    title: "Design & Tech Expo",
    location: "Delhi",
    date: "Oct 18, 2026",
    attendees: "4.6K",
    rating: 4.7,
    price: "₹599",
  },
];

export default function FeaturedEvents() {
  return (
    <section className="relative bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl font-black text-foreground md:text-5xl">
            Featured{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-red-600">
              Events
            </span>
          </h2>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
            Discover the most popular events happening around you. Join thousands of attendees and make memories that last a lifetime.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-300"
            >
              
              {/* Image Header Placeholder */}
              <div className="h-48 bg-slate-100 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <div className="absolute top-4 right-4 z-20">
                  <button className="rounded-full bg-white/20 backdrop-blur-md p-2 hover:bg-white/40 transition">
                    <Heart className="h-5 w-5 text-white" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="text-xl font-bold text-white shadow-sm">
                    {event.title}
                  </h3>
                </div>
                <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1 bg-white/20 backdrop-blur-md rounded-lg px-2 py-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-semibold text-white">{event.rating}</span>
                </div>
              </div>

              <div className="p-6">
                {/* Info */}
                <div className="space-y-4 text-sm font-medium text-slate-600">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
                      <MapPin className="h-4 w-4 text-red-600" />
                    </div>
                    {event.location}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                        <Calendar className="h-4 w-4 text-blue-600" />
                      </div>
                      {event.date}
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                        <Users className="h-4 w-4 text-slate-500" />
                      </div>
                      {event.attendees}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-8 flex items-center justify-between pt-6 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Starting from</p>
                    <p className="text-2xl font-black text-foreground">
                      {event.price}
                    </p>
                  </div>
                  <Button asChild className="rounded-full bg-gradient-to-r from-blue-600 to-red-500 text-white px-6 py-2 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-105 transition-all">
                    <Link href="/events">Book Now</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}