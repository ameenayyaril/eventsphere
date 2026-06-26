"use client";

import { useState } from "react";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function BecomeOrganiserPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("Application submitted! Our partnership team will email you soon.");
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  const perks = [
    "List unlimited events with zero platform listing fee",
    "Real-time analytics and detailed sales dashboard charts",
    "Automated ticket verification and email receipt distribution",
    "Priority support channel with direct account manager",
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
            <Sparkles className="h-4 w-4" /> Partner Program
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tight mb-6">
            Become an Event <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-red-500">
              Organizer
            </span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Join thousands of creators, promoters, and event planners making memorable experiences around the world.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Perks */}
          <div className="space-y-8 flex flex-col justify-center">
            <h3 className="text-2xl font-black text-foreground">Why Host on EventSphere?</h3>
            <ul className="space-y-4">
              {perks.map((perk, i) => (
                <li key={i} className="flex gap-3 text-slate-600 font-medium">
                  <CheckCircle2 className="h-6 w-6 text-green-600 shrink-0" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-blue-900/5">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">Application Received!</h4>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  Thank you for applying. We are reviewing your request and will contact you via email shortly to set up your organizer dashboard.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-6">
                <h3 className="text-xl font-bold text-slate-800 mb-2">Submit Application</h3>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Company / Organization Name</label>
                  <input required placeholder="E.g. TechCon Inc." className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:border-blue-500" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Expected Event Volume</label>
                  <select required className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:border-blue-500">
                    <option>1-5 events per month</option>
                    <option>5-15 events per month</option>
                    <option>15+ events per month</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-slate-700">Tell us about your events</label>
                  <textarea required placeholder="Short description of events you plan to list..." className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:border-blue-500 h-24 resize-none" />
                </div>
                <Button type="submit" disabled={loading} className="w-full h-12 bg-gradient-to-r from-blue-600 to-red-500 text-white font-bold rounded-xl shadow-lg">
                  {loading ? "Submitting..." : "Apply Now"}
                  {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
