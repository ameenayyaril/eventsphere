"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  CalendarDays,
  Ticket,
  ShieldCheck,
  MapPinned,
  BellRing,
  Users,
  BrainCircuit,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Event Discovery",
    description:
      "Receive personalized event recommendations based on your interests, location, and previous bookings.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Ticket,
    title: "Instant Ticket Booking",
    description:
      "Book tickets within seconds using a seamless and secure checkout experience.",
    gradient: "from-red-500 to-orange-500",
  },
  {
    icon: CalendarDays,
    title: "Smart Event Planning",
    description:
      "Create and manage events with scheduling, attendee tracking, and analytics in one place.",
    gradient: "from-violet-500 to-blue-500",
  },
  {
    icon: ShieldCheck,
    title: "Verified Organizers",
    description:
      "Attend events hosted only by trusted and verified organizers for maximum confidence.",
    gradient: "from-emerald-500 to-cyan-500",
  },
  {
    icon: MapPinned,
    title: "Nearby Experiences",
    description:
      "Discover concerts, workshops, conferences, and meetups happening around you.",
    gradient: "from-pink-500 to-red-500",
  },
  {
    icon: BellRing,
    title: "Real-Time Updates",
    description:
      "Stay informed with instant notifications about schedule changes, reminders, and announcements.",
    gradient: "from-cyan-500 to-blue-600",
  },
];

const highlights = [
  "AI Powered Recommendations",
  "Secure Online Payments",
  "Verified Event Hosts",
  "Real-Time Notifications",
];

export default function Features() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-28">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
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
            Powerful Features
          </div>

          <h2 className="mt-8 text-4xl font-black text-white md:text-5xl">
            Everything You Need To
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-red-400 bg-clip-text text-transparent">
              {" "}
              Manage Events
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Whether you're attending an event or organizing one, EventSphere
            provides modern tools powered by AI to make every experience simple,
            fast, and unforgettable.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.08,
                duration: 0.6,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/30"
            >
              <div
                className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient}`}
              >
                <feature.icon className="h-8 w-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {feature.description}
              </p>

              <div className="mt-8 flex items-center text-blue-400 transition-all group-hover:translate-x-2">
                Learn More
                <ArrowRight className="ml-2 h-5 w-5" />
              </div>

              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/10 to-red-500/10 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
        <div className="mt-24 grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-black text-white">
              Why Thousands Choose
              <span className="bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
                {" "}
                EventSphere
              </span>
            </h3>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              We combine modern technology, AI-driven recommendations, secure
              ticketing, and an intuitive experience to help attendees discover
              amazing events while giving organizers powerful management tools.
            </p>

            <div className="mt-10 space-y-5">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-red-500">
                    <ShieldCheck className="h-6 w-6 text-white" />
                  </div>

                  <span className="text-lg font-medium text-white">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Button className="mt-10 h-14 rounded-xl bg-gradient-to-r from-blue-600 to-red-500 px-8 text-base font-semibold hover:opacity-95">
              Explore Platform
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
              <div className="space-y-6">
                <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400">Active Users</p>
                      <h4 className="mt-2 text-4xl font-black text-white">
                        1.2M+
                      </h4>
                    </div>

                    <Users className="h-10 w-10 text-blue-400" />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400">Monthly Events</p>
                      <h4 className="mt-2 text-4xl font-black text-white">
                        15,000+
                      </h4>
                    </div>

                    <CalendarDays className="h-10 w-10 text-red-400" />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400">Tickets Booked</p>
                      <h4 className="mt-2 text-4xl font-black text-white">
                        8 Million+
                      </h4>
                    </div>

                    <Ticket className="h-10 w-10 text-cyan-400" />
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -left-10 top-12 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl"
            >
              <div className="flex items-center gap-4">
                <BrainCircuit className="h-8 w-8 text-blue-400" />

                <div>
                  <p className="font-semibold text-white">
                    AI Recommendations
                  </p>

                  <p className="text-sm text-slate-400">
                    Personalized For You
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute -right-8 bottom-16 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl"
            >
              <div className="flex items-center gap-4">
                <Sparkles className="h-8 w-8 text-red-400" />

                <div>
                  <p className="font-semibold text-white">
                    Premium Experience
                  </p>

                  <p className="text-sm text-slate-400">
                    Fast • Secure • Reliable
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}