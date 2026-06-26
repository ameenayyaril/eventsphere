"use client";

import { Sparkles, Shield, Lock, Eye } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
            <Sparkles className="h-4 w-4" /> Privacy Policy
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-foreground mb-4">Privacy Policy</h1>
          <p className="text-slate-500">Last updated: June 26, 2026</p>
        </div>

        {/* Content */}
        <div className="prose prose-slate max-w-none space-y-8 text-slate-600 leading-relaxed">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <Shield className="h-4 w-4 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">1. Information We Collect</h2>
            </div>
            <p>
              We collect information you provide directly to us when creating an account, editing your profile, listing events, or purchasing tickets. This includes your name, email address, password, profile photo, and event-related configurations.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                <Lock className="h-4 w-4 text-red-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">2. How We Secure Your Data</h2>
            </div>
            <p>
              Your passwords are encrypted using strong industry-standard bcrypt hashing techniques. API requests are authenticated using JSON Web Tokens (JWT) stored inside secure HTTP-only cookies, which protects your session details from client-side script interception.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                <Eye className="h-4 w-4 text-indigo-600" />
              </div>
              <h2 className="text-xl font-bold text-slate-800">3. Data Sharing and Disclosures</h2>
            </div>
            <p>
              EventSphere does not sell or lease your personal information to third parties. We share transaction-specific information (like your name and purchase count) only with the respective verified Event Organizers to coordinate event attendance.
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}
