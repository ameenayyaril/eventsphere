"use client";

import { motion } from "framer-motion";
import {
  Music2,
  BriefcaseBusiness,
  GraduationCap,
  Trophy,
  UtensilsCrossed,
  Palette,
  Mic2,
  HeartHandshake,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const categories = [
  {
    title: "Music",
    events: "320+ Events",
    icon: Music2,
    gradient: "from-pink-500 to-red-500",
  },
  {
    title: "Business",
    events: "210+ Events",
    icon: BriefcaseBusiness,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Education",
    events: "145+ Events",
    icon: GraduationCap,
    gradient: "from-violet-500 to-indigo-500",
  },
  {
    title: "Sports",
    events: "180+ Events",
    icon: Trophy,
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Food",
    events: "90+ Events",
    icon: UtensilsCrossed,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Art",
    events: "75+ Events",
    icon: Palette,
    gradient: "from-fuchsia-500 to-pink-500",
  },
  {
    title: "Conference",
    events: "260+ Events",
    icon: Mic2,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "Charity",
    events: "60+ Events",
    icon: HeartHandshake,
    gradient: "from-emerald-500 to-teal-500",
  },
];

export default function Categories() {
  return (
    <section className="relative overflow-hidden bg-[#030712] py-28">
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
            Browse Categories
          </div>

          <h2 className="mt-8 text-4xl font-black text-white md:text-5xl">
            Find Events That
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-red-400 bg-clip-text text-transparent">
              {" "}
              Match Your Passion
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Explore thousands of events across multiple categories—from
            conferences and concerts to food festivals, sports tournaments,
            educational workshops, and community gatherings.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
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
              <div
                className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${category.gradient}`}
              >
                <category.icon className="h-8 w-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white">
                {category.title}
              </h3>

              <p className="mt-2 text-slate-400">
                {category.events}
              </p>

              <button className="mt-8 flex items-center font-medium text-blue-400 transition-all duration-300 group-hover:translate-x-2">
                Explore Category
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>

              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-blue-500/10 to-red-500/10 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-24 overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-r from-blue-600/10 via-white/5 to-red-600/10 p-10 backdrop-blur-2xl"
        >
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-4xl font-black text-white">
                Can't Find The
                <span className="bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
                  {" "}
                  Perfect Event?
                </span>
              </h3>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                EventSphere continuously adds new experiences every day. Use
                powerful AI recommendations to discover trending events tailored
                to your interests and location.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-slate-200 backdrop-blur-xl">
                  🎵 Concerts
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-slate-200 backdrop-blur-xl">
                  💼 Conferences
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-slate-200 backdrop-blur-xl">
                  🍔 Food Festivals
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-slate-200 backdrop-blur-xl">
                  🎓 Workshops
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-slate-200 backdrop-blur-xl">
                  ⚽ Sports
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-slate-200 backdrop-blur-xl">
                  ❤️ Charity
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Categories
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  50+
                </h4>

                <p className="mt-3 text-slate-400">
                  Event categories available
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Cities
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  120+
                </h4>

                <p className="mt-3 text-slate-400">
                  Locations supported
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
                  Verified organizers
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Events
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  15K+
                </h4>

                <p className="mt-3 text-slate-400">
                  Active live events
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}