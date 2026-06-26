"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background pt-20">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-red-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
            Discover the Best Events
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-foreground tracking-tight leading-tight">
            Experience the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-red-600">
              Extraordinary
            </span>
          </h1>
          
          <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">
            Join the ultimate platform for discovering, booking, and hosting incredible events around the globe. Your next great experience starts here.
          </p>
          
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 h-14 text-lg font-semibold shadow-lg shadow-blue-600/30">
              <Link href="/events">Explore Events</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-2 border-red-500 text-red-600 hover:bg-red-50 h-14 px-8 text-lg font-semibold">
              <Link href="/dashboard/admin/events">Host an Event</Link>
            </Button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 text-sm font-medium text-slate-500">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-foreground">10k+</span>
              <span>Active Events</span>
            </div>
            <div className="w-px h-12 bg-slate-200"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-foreground">50k+</span>
              <span>Happy Users</span>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Visuals */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          {/* Main Card */}
          <div className="relative z-20 w-full max-w-md rounded-3xl border border-slate-200 bg-white/80 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Featured Event</p>
                <h2 className="mt-1 text-2xl font-bold text-foreground">Global Tech Expo 2026</h2>
              </div>
              <div className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600">LIVE</div>
            </div>

            <div className="mt-6 h-48 rounded-2xl bg-gradient-to-br from-blue-50 to-red-50 flex items-center justify-center border border-slate-100 overflow-hidden relative group">
              <div className="absolute inset-0 bg-blue-600/5 group-hover:bg-blue-600/10 transition-colors"></div>
              <Calendar className="h-16 w-16 text-blue-500 opacity-80 group-hover:scale-110 transition-transform duration-500" />
            </div>

            <div className="mt-6 space-y-4 text-sm font-medium text-slate-600">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600"><Calendar className="h-4 w-4" /></div>
                July 28, 2026
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-50 text-red-600"><MapPin className="h-4 w-4" /></div>
                Calicut Convention Centre
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-100 text-slate-600"><Users className="h-4 w-4" /></div>
                5,000+ Attendees
              </div>
            </div>

            <Button asChild className="mt-8 w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-red-500 text-white font-bold shadow-lg shadow-blue-500/25 hover:opacity-90 transition-opacity">
              <Link href="/events">Book Tickets Now</Link>
            </Button>
          </div>
          
          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }} 
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 z-10 h-32 w-32 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 blur-2xl opacity-40"
          />
          <motion.div 
            animate={{ y: [0, 20, 0] }} 
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 z-10 h-40 w-40 rounded-full bg-gradient-to-br from-red-400 to-red-600 blur-2xl opacity-30"
          />
        </motion.div>

      </div>
    </section>
  );
}