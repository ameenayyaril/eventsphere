"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Sparkles,
  ShieldCheck,
  Ticket,
  Users,
} from "lucide-react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const features = [
  {
    icon: Ticket,
    title: "Instant Ticket Booking",
    description: "Book events securely in seconds.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Organizers",
    description: "Attend trusted and secure events.",
  },
  {
    icon: Users,
    title: "Thriving Community",
    description: "Join over 1.2 million members.",
  },
];

export default function AuthLayout({
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712]">
      {/* Background */}

      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[160px]" />

        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-red-600/20 blur-[160px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-12 lg:px-8">
        <div className="grid w-full overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-2xl lg:grid-cols-2">
          {/* Left Panel */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-red-600 p-10 lg:p-16"
          >
            <div className="absolute inset-0 bg-black/10" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xl">
                  <CalendarDays className="h-8 w-8 text-white" />
                </div>

                <span className="text-3xl font-black text-white">
                  EventSphere
                </span>
              </div>

              <div className="mt-14">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm text-white backdrop-blur-xl">
                  <Sparkles className="h-4 w-4" />
                  AI Powered Event Platform
                </div>

                <h1 className="mt-8 text-5xl font-black leading-tight text-white">
                  Welcome
                  <br />
                  Back.
                </h1>

                <p className="mt-6 max-w-md text-lg leading-8 text-white/80">
                  Discover amazing events, book tickets instantly, manage your
                  experiences, and connect with thousands of attendees across
                  the world.
                </p>
              </div>

              <div className="mt-14 space-y-5">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                      <feature.icon className="h-7 w-7 text-white" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {feature.title}
                      </h3>

                      <p className="text-sm text-white/70">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Panel */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className="flex items-center justify-center p-8 lg:p-16"
          >
            <div className="w-full max-w-md">
              <h2 className="text-4xl font-black text-white">
                {title}
              </h2>

              <p className="mt-4 text-slate-400">
                {subtitle}
              </p>

              <div className="mt-10">
                {children}
              </div>
            </div>
        
          </motion.div>
        </div>
      </div>
    </div>
  );
}