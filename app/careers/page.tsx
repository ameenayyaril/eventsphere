"use client";

import { Sparkles, Briefcase, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const jobs = [
  { title: "Senior Frontend Engineer (Next.js)", department: "Engineering", type: "Full-Time / Remote", location: "Bangalore, India" },
  { title: "Community & Events Lead", department: "Operations", type: "Full-Time / Hybrid", location: "Mumbai, India" },
  { title: "Product Marketing Manager", department: "Marketing", type: "Full-Time / Remote", location: "Delhi, India" },
];

export default function CareersPage() {
  const handleApply = (jobTitle: string) => {
    toast.success(`Application initiated for ${jobTitle}! We'll contact you for next steps.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6">
            <Sparkles className="h-4 w-4" /> Work With Us
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tight mb-6">
            Join the Team Building <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-red-500">
              Future of Events
            </span>
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            We are looking for creative thinkers, passionate engineers, and event enthusiasts to scale EventSphere globally.
          </p>
        </div>

        {/* Jobs Grid */}
        <div className="space-y-6">
          <h3 className="text-2xl font-black text-foreground mb-8">Current Openings</h3>
          {jobs.map((job, i) => (
            <div 
              key={i} 
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:shadow-lg transition duration-200"
            >
              <div className="space-y-2">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full">
                  {job.department}
                </span>
                <h4 className="text-xl font-bold text-slate-800">{job.title}</h4>
                <div className="flex flex-wrap gap-4 text-slate-500 text-sm font-medium">
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-slate-400" />
                    {job.type}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {job.location}
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={() => handleApply(job.title)} 
                className="rounded-xl bg-gradient-to-r from-blue-600 to-red-500 text-white font-bold h-12 px-6 shrink-0 shadow-lg shadow-blue-500/10"
              >
                Apply Role <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
