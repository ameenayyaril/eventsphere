"use client";

import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: "0",
    desc: "For individuals looking to explore and book events.",
    features: [
      "Browse thousands of local events",
      "Standard booking capabilities",
      "Basic ticket dashboard",
      "Email receipt support",
    ],
    cta: "Get Started",
    href: "/register",
    popular: false,
  },
  {
    name: "Organizer Pro",
    price: "1,999",
    desc: "For professional hosts wanting premium features.",
    features: [
      "Host unlimited public/private events",
      "Advanced sales & attendee analytics",
      "Priority customer support",
      "Custom ticket branding",
      "Promoted event listing boost",
    ],
    cta: "Become Organizer",
    href: "/become-organiser",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "7,999",
    desc: "For large companies hosting mega conferences.",
    features: [
      "All Pro organizer features",
      "Dedicated account manager",
      "API integrations for ticketing",
      "Custom payment gateways",
      "Advanced fraud prevention check",
    ],
    cta: "Contact Sales",
    href: "/contact",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
            <Sparkles className="h-4 w-4" /> Pricing Plans
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tight mb-6">
            Simple, Transparent <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-red-500">
              Pricing for Everyone
            </span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Choose the perfect plan for listing your events or purchasing tickets. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`bg-white rounded-3xl border p-8 flex flex-col justify-between relative shadow-sm hover:shadow-lg transition ${
                plan.popular 
                  ? "border-blue-600 ring-2 ring-blue-600/10 shadow-blue-900/5 scale-105 z-10" 
                  : "border-slate-200"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              )}
              
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">{plan.desc}</p>
                
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black text-foreground">₹{plan.price}</span>
                  <span className="text-slate-400 text-sm font-medium">/month</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm">
                      <Check className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                asChild 
                className={`w-full h-12 rounded-xl font-bold ${
                  plan.popular 
                    ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30" 
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                <Link href={plan.href}>{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
