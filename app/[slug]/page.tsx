"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GenericPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  // Capitalize and format slug
  const title = slug
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-r from-blue-600 to-red-500 flex items-center justify-center shadow-lg shadow-blue-500/20 mb-8 animate-bounce">
          <Sparkles className="h-10 w-10 text-white" />
        </div>
        
        <h1 className="text-4xl font-black text-foreground mb-4">{title}</h1>
        <p className="text-lg text-slate-500 mb-8">
          We are currently working hard to build the <strong>{title}</strong> page. It will be available very soon in the next update!
        </p>
        
        <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-8 h-12 font-bold shadow-lg shadow-blue-600/30">
          <Link href="/">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
