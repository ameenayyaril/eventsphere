"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  Star,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const featuredEvents = [
  {
    title: "Global Tech Summit",
    category: "Technology",
    date: "28 July 2026",
    time: "10:00 AM",
    location: "Calicut Convention Center",
    attendees: "2,450",
    price: "₹999",
    rating: "4.9",
    organizer: "TechSphere",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    title: "Summer Music Festival",
    category: "Music",
    date: "03 August 2026",
    time: "6:30 PM",
    location: "Kozhikode Beach",
    attendees: "5,800",
    price: "₹799",
    rating: "4.8",
    organizer: "Live Nation",
    gradient: "from-pink-500 to-red-500",
  },
  {
    title: "Startup Networking Night",
    category: "Business",
    date: "12 August 2026",
    time: "7:00 PM",
    location: "Hilite Business Park",
    attendees: "950",
    price: "₹499",
    rating: "4.7",
    organizer: "Startup Hub",
    gradient: "from-violet-500 to-blue-500",
  },
  {
    title: "Food Carnival",
    category: "Food",
    date: "18 August 2026",
    time: "5:00 PM",
    location: "Mananchira Grounds",
    attendees: "3,200",
    price: "₹299",
    rating: "4.8",
    organizer: "Foodies Club",
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "AI & Data Conference",
    category: "Conference",
    date: "24 August 2026",
    time: "9:30 AM",
    location: "Cyber Park",
    attendees: "1,750",
    price: "₹1,299",
    rating: "5.0",
    organizer: "AI Society",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "Marathon Challenge",
    category: "Sports",
    date: "30 August 2026",
    time: "6:00 AM",
    location: "Marine Drive",
    attendees: "4,100",
    price: "₹699",
    rating: "4.9",
    organizer: "Run Kerala",
    gradient: "from-emerald-500 to-green-600",
  },
];

export default function FeaturedEvents() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-28">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[160px]" />

        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-red-600/10 blur-[160px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm text-blue-300">
            <Sparkles className="h-4 w-4" />
            Featured Events
          </div>

          <h2 className="mt-8 text-4xl font-black text-white md:text-5xl">
            Trending Events
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-red-400 bg-clip-text text-transparent">
              {" "}
              Happening Now
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Book your spot for the most popular events curated by EventSphere.
            Discover premium experiences across technology, music, business,
            sports, food, and more.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {featuredEvents.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/30"
            >
              <div
                className={`relative flex h-56 items-center justify-center bg-gradient-to-br ${event.gradient}`}
              >
                <div className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900">
                  {event.category}
                </div>

                <h3 className="px-8 text-center text-3xl font-black text-white">
                  {event.title}
                </h3>
              </div>

              <div className="p-7">
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-full bg-gradient-to-r from-blue-500 to-red-500 px-4 py-2 text-sm font-semibold text-white">
                    {event.price}
                  </span>

                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-white">
                      {event.rating}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-300">
                    <CalendarDays className="h-5 w-5 text-blue-400" />
                    {event.date}
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <Clock3 className="h-5 w-5 text-cyan-400" />
                    {event.time}
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <MapPin className="h-5 w-5 text-red-400" />
                    {event.location}
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <Users className="h-5 w-5 text-emerald-400" />
                    {event.attendees} Attendees
                  </div>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      Organized by
                    </p>

                    <p className="font-semibold text-white">
                      {event.organizer}
                    </p>
                  </div>

                  <Button className="rounded-xl bg-gradient-to-r from-blue-600 to-red-500 hover:opacity-95">
                    Book Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-24 rounded-[36px] border border-white/10 bg-gradient-to-r from-blue-600/10 via-white/5 to-red-600/10 p-10 backdrop-blur-2xl"
        >
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-4xl font-black text-white">
                Ready To Experience
                <span className="bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
                  {" "}
                  Something Amazing?
                </span>
              </h3>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                Join thousands of attendees discovering unforgettable events
                every day. From conferences and concerts to workshops and
                festivals, EventSphere helps you find your next great experience.
              </p>

              <Button className="mt-8 h-14 rounded-xl bg-gradient-to-r from-blue-600 to-red-500 px-8 text-base font-semibold hover:opacity-95">
                Browse All Events
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Live Events
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  15K+
                </h4>

                <p className="mt-3 text-slate-400">
                  Across multiple cities
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Happy Users
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  1.2M+
                </h4>

                <p className="mt-3 text-slate-400">
                  Active community members
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Organizers
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  8K+
                </h4>

                <p className="mt-3 text-slate-400">
                  Trusted event creators
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Tickets Sold
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  8M+
                </h4>

                <p className="mt-3 text-slate-400">
                  Secure bookings completed
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}