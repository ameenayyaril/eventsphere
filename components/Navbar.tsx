"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-600 to-red-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-foreground">EventSphere</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="/events" className="hover:text-blue-600 transition-colors">Events</Link>
          <Link href="/categories" className="hover:text-blue-600 transition-colors">Categories</Link>
          <Link href="/pricing" className="hover:text-blue-600 transition-colors">Pricing</Link>
          <Link href="/about" className="hover:text-blue-600 transition-colors">About</Link>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Button asChild variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 font-semibold">
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild className="bg-red-500 hover:bg-red-600 text-white rounded-full px-6 font-semibold shadow-lg shadow-red-500/30">
            <Link href="/register">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white p-6 flex flex-col gap-4 shadow-xl">
          <Link href="/events" className="text-slate-600 font-medium">Events</Link>
          <Link href="/categories" className="text-slate-600 font-medium">Categories</Link>
          <Link href="/pricing" className="text-slate-600 font-medium">Pricing</Link>
          <div className="h-px w-full bg-slate-100 my-2" />
          <Link href="/login" className="text-blue-600 font-semibold">Log in</Link>
          <Link href="/register" className="text-red-600 font-semibold">Get Started</Link>
        </div>
      )}
    </motion.nav>
  );
}