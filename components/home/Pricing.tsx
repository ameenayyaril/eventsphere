"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Check,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "/month",
    description:
      "Perfect for discovering events and booking tickets.",
    button: "Get Started",
    featured: false,
    features: [
      "Browse Unlimited Events",
      "Book Event Tickets",
      "AI Event Recommendations",
      "Digital QR Tickets",
      "Email Notifications",
    ],
  },
  {
    name: "Pro Organizer",
    price: "₹999",
    period: "/month",
    description:
      "Everything needed to organize successful events.",
    button: "Start Free Trial",
    featured: true,
    features: [
      "Unlimited Event Creation",
      "Online Ticket Sales",
      "Analytics Dashboard",
      "Attendee Management",
      "Custom Branding",
      "Priority Support",
      "Marketing Tools",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description:
      "Advanced solutions for large organizations.",
    button: "Contact Sales",
    featured: false,
    features: [
      "Unlimited Everything",
      "Dedicated Account Manager",
      "Advanced Analytics",
      "API Access",
      "Custom Integrations",
      "Enterprise Security",
      "24/7 Premium Support",
    ],
  },
];

export default function Pricing() {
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
            Pricing Plans
          </div>

          <h2 className="mt-8 text-4xl font-black text-white md:text-5xl">
            Simple &
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-red-400 bg-clip-text text-transparent">
              {" "}
              Transparent Pricing
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Choose a plan that fits your needs. Whether you're attending events,
            organizing conferences, or managing enterprise experiences,
            EventSphere has you covered.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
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
              className={`relative overflow-hidden rounded-[32px] border p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 ${
                plan.featured
                  ? "border-blue-500/40 bg-gradient-to-b from-blue-600/10 via-white/5 to-red-600/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {plan.featured && (
                <div className="absolute right-6 top-6 rounded-full bg-gradient-to-r from-blue-600 to-red-500 px-4 py-2 text-sm font-semibold text-white">
                  Most Popular
                </div>
              )}

              <h3 className="text-3xl font-black text-white">
                {plan.name}
              </h3>

              <p className="mt-4 text-slate-400">
                {plan.description}
              </p>

              <div className="mt-8 flex items-end gap-2">
                <span className="text-5xl font-black text-white">
                  {plan.price}
                </span>

                <span className="pb-2 text-slate-400">
                  {plan.period}
                </span>
              </div>

              <div className="mt-10 space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-red-500">
                      <Check className="h-4 w-4 text-white" />
                    </div>

                    <span className="text-slate-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
              <Button
                className={`mt-10 h-14 w-full rounded-xl text-base font-semibold transition-all ${
                  plan.featured
                    ? "bg-gradient-to-r from-blue-600 to-red-500 text-white hover:opacity-95"
                    : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
                }`}
                variant={plan.featured ? "default" : "outline"}
              >
                {plan.button}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-24 rounded-[36px] border border-white/10 bg-gradient-to-r from-blue-600/10 via-white/5 to-red-600/10 p-10 backdrop-blur-2xl"
        >
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-4xl font-black text-white">
                Need Something
                <span className="bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
                  {" "}
                  Custom?
                </span>
              </h3>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                Organizing large conferences, exhibitions, concerts, or
                enterprise events? Our Enterprise solution provides dedicated
                infrastructure, custom integrations, advanced security, API
                access, and priority support tailored to your organization.
              </p>

              <Button className="mt-8 h-14 rounded-xl bg-gradient-to-r from-blue-600 to-red-500 px-8 text-base font-semibold hover:opacity-95">
                Contact Sales
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Customers
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  1.2M+
                </h4>

                <p className="mt-3 text-slate-400">
                  Worldwide users
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Enterprise
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  500+
                </h4>

                <p className="mt-3 text-slate-400">
                  Business clients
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
                  Successfully hosted
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Support
                </p>

                <h4 className="mt-4 text-5xl font-black text-white">
                  24/7
                </h4>

                <p className="mt-3 text-slate-400">
                  Dedicated assistance
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}