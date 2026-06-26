"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Cpu, Music, Building, Paintbrush, Utensils, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  { name: "Tech", label: "Technology & AI", desc: "Discover next-gen tech summits, hackathons, and AI meetups.", icon: Cpu, color: "text-blue-600", bg: "bg-blue-50" },
  { name: "Music", label: "Music & Concerts", desc: "Experience live music concerts, festivals, and orchestral events.", icon: Music, color: "text-red-600", bg: "bg-red-50" },
  { name: "Business", label: "Business & Startup", desc: "Join networking events, pitch nights, and leadership forums.", icon: Building, color: "text-amber-600", bg: "bg-amber-50" },
  { name: "Design", label: "Design & Arts", desc: "Explore creative expos, graphic design workshops, and galleries.", icon: Paintbrush, color: "text-purple-600", bg: "bg-purple-50" },
  { name: "Food", label: "Food & Drinks", desc: "Tasting tours, masterclasses by chefs, and food truck expos.", icon: Utensils, color: "text-emerald-600", bg: "bg-emerald-50" },
  { name: "Sports", label: "Sports & Wellness", desc: "Marathons, yoga camps, and indoor sports matches near you.", icon: Award, color: "text-indigo-600", bg: "bg-indigo-50" },
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
            <Sparkles className="h-4 w-4" /> Browse Categories
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tight mb-6">
            Find Your Passion <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-red-500">
              By Category
            </span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Browse through curated events matching your interests. Start learning, networking, or celebrating.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-2xl ${cat.bg} flex items-center justify-center mb-6`}>
                    <Icon className={`h-6 w-6 ${cat.color}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{cat.label}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{cat.desc}</p>
                </div>

                <Button asChild className="w-full rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">
                  <Link href={`/events?category=${cat.name}`}>
                    Explore {cat.name}
                  </Link>
                </Button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
