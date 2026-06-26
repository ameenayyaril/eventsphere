"use client";

import { Sparkles, FileText, HelpCircle, ShieldAlert } from "lucide-react";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
            <Sparkles className="h-4 w-4" /> Terms of Service
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-foreground mb-4">Terms of Service</h1>
          <p className="text-slate-500">Last updated: June 26, 2026</p>
        </div>

        {/* Content */}
        <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <FileText className="h-4 w-4 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">1. Agreement to Terms</h2>
            </div>
            <p>
              By accessing or using the EventSphere platform, you agree to comply with and be bound by these terms. If you do not agree to these terms, you should not access or use our services.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                <ShieldAlert className="h-4 w-4 text-red-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">2. Ticket Purchases & Refunds</h2>
            </div>
            <p>
              Tickets purchased through EventSphere are subject to the specific organizer's cancellation policy. Unless explicitly stated otherwise by the organizer or EventSphere support, ticket purchases are final and non-refundable.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                <HelpCircle className="h-4 w-4 text-indigo-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">3. Organizer Conduct</h2>
            </div>
            <p>
              Organizers are solely responsible for verifying the accuracy of event details, locations, dates, and handling actual event logistics. EventSphere reserves the right to suspend any account or event listings that violate safety standards or community guidelines.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}
