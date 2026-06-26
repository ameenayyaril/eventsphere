"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Star,
  Quote,
} from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Event Manager",
    company: "TechSphere",
    rating: 5,
    review:
      "EventSphere completely transformed the way we organize conferences. Ticket management, attendee tracking, and analytics are incredibly smooth.",
  },
  {
    name: "Michael Davis",
    role: "Startup Founder",
    company: "LaunchHub",
    rating: 5,
    review:
      "The AI recommendations helped our attendees discover relevant sessions, resulting in significantly higher engagement throughout the event.",
  },
  {
    name: "Emma Wilson",
    role: "Marketing Lead",
    company: "Creative Studio",
    rating: 5,
    review:
      "Beautiful interface, fast booking experience, and excellent organizer tools. Everything feels polished and easy to use.",
  },
  {
    name: "Daniel Thomas",
    role: "Community Organizer",
    company: "MeetUp Kerala",
    rating: 5,
    review:
      "Managing registrations used to take hours. With EventSphere everything is automated and attendees love the digital ticket experience.",
  },
  {
    name: "Sophia Brown",
    role: "Music Festival Director",
    company: "Live Nation",
    rating: 5,
    review:
      "The platform handled thousands of ticket bookings without any issues. Highly recommended for large-scale events.",
  },
  {
    name: "James Anderson",
    role: "Conference Host",
    company: "Future Summit",
    rating: 5,
    review:
      "A premium platform with premium support. Our attendees constantly compliment the booking process and overall experience.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-28">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-red-600/10 blur-[150px]" />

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
            Testimonials
          </div>

          <h2 className="mt-8 text-4xl font-black text-white md:text-5xl">
            Loved By
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-red-400 bg-clip-text text-transparent">
              {" "}
              Organizers & Attendees
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Thousands of people trust EventSphere to discover, organize, and
            manage memorable events with confidence.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/30"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-white/10" />

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-red-500 text-xl font-bold text-white">
                  {testimonial.name.charAt(0)}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">
                    {testimonial.name}
                  </h3>

                  <p className="text-sm text-slate-400">
                    {testimonial.role}
                  </p>

                  <p className="text-sm text-blue-400">
                    {testimonial.company}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="mt-6 leading-8 text-slate-300">
                "{testimonial.review}"
              </p>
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
                Join A Growing
                <span className="bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
                  {" "}
                  Community
                </span>
              </h3>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                Whether you're organizing a global conference, a music festival,
                a startup meetup, or a local workshop, EventSphere gives you
                everything you need to create unforgettable experiences.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">
                  <p className="text-lg font-bold text-white">98%</p>
                  <p className="text-sm text-slate-400">
                    Customer Satisfaction
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">
                  <p className="text-lg font-bold text-white">4.9/5</p>
                  <p className="text-sm text-slate-400">
                    Average Rating
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">
                  <p className="text-lg font-bold text-white">1.2M+</p>
                  <p className="text-sm text-slate-400">
                    Happy Users
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      Events Hosted
                    </p>

                    <h4 className="mt-2 text-4xl font-black text-white">
                      15,000+
                    </h4>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-red-500 p-4">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      Tickets Sold
                    </p>

                    <h4 className="mt-2 text-4xl font-black text-white">
                      8 Million+
                    </h4>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 p-4">
                    <Star className="h-8 w-8 fill-white text-white" />
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      Trusted Organizers
                    </p>

                    <h4 className="mt-2 text-4xl font-black text-white">
                      8,000+
                    </h4>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 p-4">
                    <Quote className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}