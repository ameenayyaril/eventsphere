"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  BrainCircuit,
  ShieldCheck,
  Ticket,
  Zap,
  Globe2,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Recommendations",
    description:
      "Our intelligent recommendation engine suggests events based on your interests, location, and previous activity.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: ShieldCheck,
    title: "Trusted & Secure",
    description:
      "Every organizer is verified and every payment is protected with secure transaction processing.",
    gradient: "from-emerald-500 to-cyan-500",
  },
  {
    icon: Ticket,
    title: "Instant Digital Tickets",
    description:
      "Book your seat in seconds and receive digital tickets instantly without waiting.",
    gradient: "from-red-500 to-orange-500",
  },
  {
    icon: Globe2,
    title: "Events Everywhere",
    description:
      "Explore conferences, concerts, workshops, festivals, and networking events across multiple cities.",
    gradient: "from-violet-500 to-blue-500",
  },
];

const highlights = [
  "AI Smart Event Discovery",
  "Verified Event Organizers",
  "Fast & Secure Checkout",
  "Real-Time Notifications",
  "Instant QR Ticket Delivery",
  "24/7 Customer Support",
];

const stats = [
  {
    value: "1.2M+",
    label: "Active Users",
  },
  {
    value: "15K+",
    label: "Events",
  },
  {
    value: "8M+",
    label: "Tickets Sold",
  },
  {
    value: "99.9%",
    label: "Platform Uptime",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#030712] py-28">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-red-600/10 blur-[150px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm text-blue-300">
              <Sparkles className="h-4 w-4" />
              Why EventSphere
            </div>

            <h2 className="mt-8 text-4xl font-black text-white md:text-5xl">
              Built For Better
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-red-400 bg-clip-text text-transparent">
                {" "}
                Event Experiences
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              EventSphere combines AI, modern technology, and intuitive design
              to create an effortless event experience for attendees,
              organizers, and businesses.
            </p>

            <div className="mt-10 space-y-5">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-red-500">
                    <CheckCircle2 className="h-6 w-6 text-white" />
                  </div>

                  <span className="text-lg font-medium text-white">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Button className="mt-10 h-14 rounded-xl bg-gradient-to-r from-blue-600 to-red-500 px-8 text-base font-semibold hover:opacity-95">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  viewport={{ once: true }}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/30"
                >
                  <div
                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient}`}
                  >
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  viewport={{ once: true }}
                  className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.03] p-7 backdrop-blur-xl"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-red-500">
                    <Zap className="h-7 w-7 text-white" />
                  </div>

                  <h4 className="text-4xl font-black text-white">
                    {stat.value}
                  </h4>

                  <p className="mt-2 text-slate-400">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-r from-blue-600/10 via-white/5 to-red-600/10 p-8 backdrop-blur-2xl"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <h4 className="text-2xl font-bold text-white">
                    Trusted by Thousands
                  </h4>

                  <p className="mt-2 text-slate-400">
                    From local meetups to global conferences, EventSphere powers
                    unforgettable experiences for organizers and attendees.
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
                  <Users className="h-8 w-8 text-blue-400" />

                  <div>
                    <p className="text-2xl font-bold text-white">
                      1,200,000+
                    </p>

                    <p className="text-sm text-slate-400">
                      Community Members
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
