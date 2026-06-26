"use client";

import Link from "next/link";
import {
  FaTwitter,
  FaInstagram,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200 bg-white">

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-1/4 top-0 h-[300px] w-[300px] bg-blue-500/10 blur-[120px]" />
        <div className="absolute right-1/4 bottom-0 h-[300px] w-[300px] bg-red-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">

        {/* GRID */}
        <div className="grid gap-12 md:grid-cols-4">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-red-500 shadow-lg shadow-blue-500/20">
                <Sparkles className="h-5 w-5 text-white" />
              </div>

              <span className="text-xl font-bold text-foreground">
                EventSphere
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-500 leading-relaxed">
              Discover amazing events, connect with people, and book tickets instantly on the world's most premium platform.
            </p>

            {/* SOCIALS */}
            <div className="mt-6 flex gap-4 text-slate-400 text-lg">
              <FaTwitter className="cursor-pointer hover:text-blue-500 transition-colors" />
              <FaInstagram className="cursor-pointer hover:text-red-500 transition-colors" />
              <FaGithub className="cursor-pointer hover:text-slate-900 transition-colors" />
              <FaLinkedin className="cursor-pointer hover:text-blue-700 transition-colors" />
            </div>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Platform</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-500 font-medium">
              <li><Link href="/events" className="hover:text-blue-600 transition-colors">Browse Events</Link></li>
              <li><Link href="/categories" className="hover:text-blue-600 transition-colors">Categories</Link></li>
              <li><Link href="/pricing" className="hover:text-blue-600 transition-colors">Pricing</Link></li>
              <li><Link href="/become-organiser" className="hover:text-blue-600 transition-colors">Become Organizer</Link></li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-500 font-medium">
              <li><Link href="/about" className="hover:text-blue-600 transition-colors">About</Link></li>
              <li><Link href="/careers" className="hover:text-blue-600 transition-colors">Careers</Link></li>
              <li><Link href="/blog" className="hover:text-blue-600 transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-blue-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Stay Updated</h3>

            <p className="mt-4 text-sm text-slate-500">
              Get updates on trending events near you.
            </p>

            <div className="mt-4 flex shadow-sm rounded-xl">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full rounded-l-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-blue-500 transition-colors"
              />

              <button className="rounded-r-xl bg-gradient-to-r from-blue-600 to-red-500 px-6 font-semibold text-sm text-white hover:opacity-90 transition-opacity">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-16 border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} EventSphere. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}