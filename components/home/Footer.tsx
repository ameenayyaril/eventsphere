"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const quickLinks = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Browse Events",
    href: "/events",
  },
  {
    title: "Categories",
    href: "/categories",
  },
  {
    title: "Pricing",
    href: "/pricing",
  },
];

const companyLinks = [
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Careers",
    href: "/careers",
  },
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

const supportLinks = [
  {
    title: "Help Center",
    href: "/help",
  },
  {
    title: "Privacy Policy",
    href: "/privacy",
  },
  {
    title: "Terms of Service",
    href: "/terms",
  },
  {
    title: "FAQs",
    href: "/faq",
  },
];

const socialLinks = [
  {
    icon: FaFacebookF,
    href: "#",
  },
  {
    icon: FaInstagram,
    href: "#",
  },
  {
    icon: FaXTwitter,
    href: "#",
  },
  {
    icon: FaLinkedinIn,
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#030712]">
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[350px] w-[350px] rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-red-600/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Link
              href="/"
              className="flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-red-500">
                <CalendarDays className="h-7 w-7 text-white" />
              </div>

              <span className="text-3xl font-black text-white">
                EventSphere
              </span>
            </Link>

            <p className="mt-8 max-w-md leading-8 text-slate-400">
              EventSphere is an AI-powered event management platform helping
              people discover, organize, and experience unforgettable events
              with seamless ticketing and modern event tools.
            </p>

            <div className="mt-10 flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ y: -5 }}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-blue-500/30 hover:text-white"
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="h-5 w-5 text-blue-400" />
                support@eventsphere.com
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="h-5 w-5 text-red-400" />
                +91 98765 43210
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="h-5 w-5 text-cyan-400" />
                Kozhikode, Kerala, India
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white">
              Quick Links
            </h3>

            <div className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="block text-slate-400 transition-colors hover:text-blue-400"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white">
              Company
            </h3>

            <div className="mt-6 space-y-4">
              {companyLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="block text-slate-400 transition-colors hover:text-blue-400"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white">
              Stay Updated
            </h3>

            <p className="mt-6 text-slate-400">
              Subscribe to receive the latest event updates and news.
            </p>

            <div className="mt-6 space-y-4">
              <Input
                placeholder="Enter your email"
                className="h-12 border-white/10 bg-white/5 text-white placeholder:text-slate-500"
              />

              <Button className="h-12 w-full bg-gradient-to-r from-blue-600 to-red-500 hover:opacity-95">
                Subscribe
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>
          </div>

<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mt-16 border-t border-white/10 pt-8"
>
  <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
    <p className="text-center text-slate-400 md:text-left">
      © {new Date().getFullYear()} EventSphere. All rights reserved.
    </p>

    <div className="flex flex-wrap items-center justify-center gap-6">
      {supportLinks.map((link) => (
        <Link
          key={link.title}
          href={link.href}
          className="text-sm text-slate-400 transition-colors hover:text-blue-400"
        >
          {link.title}
        </Link>
      ))}
    </div>
  </div>
</motion.div>
</div>
</footer>
);
}