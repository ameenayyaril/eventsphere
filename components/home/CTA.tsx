"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CalendarDays,
  Users,
  Ticket,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const highlights = [
  {
    icon: CalendarDays,
    title: "15K+ Events",
    description: "Hosted Successfully",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    title: "1.2M+ Users",
    description: "Growing Community",
    gradient: "from-violet-500 to-blue-500",
  },
  {
    icon: Ticket,
    title: "8M+ Tickets",
    description: "Booked Securely",
    gradient: "from-red-500 to-orange-500",
  },
  {
    icon: ShieldCheck,
    title: "100% Secure",
    description: "Verified Platform",
    gradient: "from-emerald-500 to-cyan-500",
  },
];

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#050816] py-28">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[170px]" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[170px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-blue-600/10 via-white/5 to-red-600/10 p-10 backdrop-blur-2xl lg:p-16"
        >
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm text-blue-300">
                <Sparkles className="h-4 w-4" />
                Join EventSphere Today
              </div>

              <h2 className="mt-8 text-4xl font-black leading-tight text-white md:text-5xl xl:text-6xl">
                Start Creating
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-red-400 bg-clip-text text-transparent">
                  {" "}
                  Extraordinary
                </span>
                <br />
                Events Today
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
                Whether you're planning a conference, concert, meetup,
                exhibition, workshop, or community gathering, EventSphere gives
                you all the tools you need to organize, promote, and manage
                successful events from one powerful platform.
              </p>

              <div className="mt-10 flex flex-wrap gap-5">
                <Button className="h-14 rounded-xl bg-gradient-to-r from-blue-600 to-red-500 px-8 text-base font-semibold hover:opacity-95">
                  Start Organizing
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  className="h-14 rounded-xl border-white/10 bg-white/5 px-8 text-white hover:bg-white/10"
                >
                  Explore Events
                </Button>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    y: 30,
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
                  className="group rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/30"
                >
                  <div
                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient}`}
                  >
                    <item.icon className="h-8 w-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
            </div>

<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, delay: 0.2 }}
  viewport={{ once: true }}
  className="mt-16 rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
>
  <div className="grid gap-8 md:grid-cols-3">
    <div className="text-center">
      <h3 className="text-5xl font-black text-white">
        15K+
      </h3>

      <p className="mt-3 text-slate-400">
        Events Successfully Hosted
      </p>
    </div>

    <div className="text-center">
      <h3 className="text-5xl font-black text-white">
        1.2M+
      </h3>

      <p className="mt-3 text-slate-400">
        Active Community Members
      </p>
    </div>

    <div className="text-center">
      <h3 className="text-5xl font-black text-white">
        8M+
      </h3>

      <p className="mt-3 text-slate-400">
        Tickets Securely Delivered
      </p>
    </div>
  </div>
</motion.div>
</motion.div>
</div>
</section>
);
}