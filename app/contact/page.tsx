"use client";

import { useState } from "react";
import { Sparkles, Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast.success("Message sent successfully! We'll reply within 24 hours.");
      setFormData({ name: "", email: "", message: "" });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
            <Sparkles className="h-4 w-4" /> Get in Touch
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tight mb-6">
            We'd Love to Hear <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-red-500">
              From You
            </span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Have questions about ticket bookings, hosting events, or custom plans? Contact our support team.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          
          {/* Contact Details */}
          <div className="space-y-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">Contact Information</h3>
            
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Email Us</p>
                <p className="font-bold text-slate-700 mt-1">support@eventsphere.com</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0">
                <Phone className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Call Us</p>
                <p className="font-bold text-slate-700 mt-1">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center shrink-0">
                <MapPin className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">Visit Us</p>
                <p className="font-bold text-slate-700 mt-1">EventSphere HQ, MG Road, Bangalore, India</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700">Your Name</label>
              <input 
                required 
                type="text" 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
                placeholder="Enter your name" 
                className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:border-blue-500" 
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700">Email Address</label>
              <input 
                required 
                type="email" 
                value={formData.email} 
                onChange={e => setFormData({...formData, email: e.target.value})} 
                placeholder="Enter your email" 
                className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:border-blue-500" 
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700">Message</label>
              <textarea 
                required 
                value={formData.message} 
                onChange={e => setFormData({...formData, message: e.target.value})} 
                placeholder="Write your message here..." 
                className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:border-blue-500 h-32 resize-none" 
              />
            </div>

            <Button 
              type="submit" 
              disabled={loading} 
              className="w-full h-12 bg-gradient-to-r from-blue-600 to-red-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20"
            >
              {loading ? "Sending..." : "Send Message"}
              {!loading && <Send className="ml-2 h-4 w-4" />}
            </Button>
          </form>

        </div>

      </div>
    </div>
  );
}
