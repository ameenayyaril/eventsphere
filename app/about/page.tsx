"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Users, Award, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6"
          >
            <Sparkles className="h-4 w-4" /> About EventSphere
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tight mb-6">
            Connecting People Through <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-red-500">
              Incredible Experiences
            </span>
          </h1>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed">
            EventSphere is the leading event discovery, ticketing, and management platform built to help people connect, share, and experience the world together.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid gap-8 md:grid-cols-3 mb-16">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Community First</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              We build spaces and opportunities for people to gather around shared interests and create lifelong memories.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center mb-6">
              <Award className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Our platform ensures seamless checkout, secure payments, and beautiful interfaces for both hosts and attendees.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center mb-6">
              <ShieldCheck className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Trusted Security</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              With end-to-end data encryption and strict organizer verification, we keep your bookings and information safe.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-blue-900/5 p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
          <div className="absolute left-0 bottom-0 w-32 h-32 bg-red-500/10 rounded-full blur-2xl" />
          
          <h2 className="text-3xl font-bold mb-4">Ready to start your journey?</h2>
          <p className="text-slate-500 max-w-xl mx-auto mb-8">
            Create an account today to browse trending events or host your own spectacular gathering.
          </p>
          
          <div className="flex justify-center gap-4">
            <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 h-12 font-bold shadow-lg shadow-blue-600/20">
              <Link href="/events">Explore Events</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-2 border-red-500 text-red-600 hover:bg-red-50 px-8 h-12 font-bold">
              <Link href="/register">Sign Up Free</Link>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
