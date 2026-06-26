"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);

    // TODO: Login API Integration

    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300">
          Email Address
        </label>

        <div className="relative">
          <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

          <Input
            type="email"
            placeholder="john@example.com"
            required
            className="h-12 border-white/10 bg-white/5 pl-12 text-white placeholder:text-slate-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300">
          Password
        </label>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            required
            className="h-12 border-white/10 bg-white/5 pl-12 pr-12 text-white placeholder:text-slate-500 focus:border-blue-500"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-3">
          <input
            id="remember"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) =>
              setRememberMe(e.target.checked)
            }
            className="h-4 w-4 rounded border-white/20 accent-blue-600"
          />

          <span className="text-sm text-slate-300">
            Remember me
          </span>
        </label>

        <Link
          href="/forgot-password"
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          Forgot Password?
        </Link>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="h-12 w-full bg-gradient-to-r from-blue-600 to-red-500 text-base font-semibold hover:opacity-95"
      >
        {loading ? "Signing In..." : "Sign In"}

        {!loading && (
          <ArrowRight className="ml-2 h-5 w-5" />
        )}
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10" />
        </div>

        <div className="relative flex justify-center">
          <span className="bg-[#030712] px-4 text-sm text-slate-500">
            OR
          </span>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        className="h-12 w-full border-white/10 bg-white/5 text-white hover:bg-white/10"
      >
        Continue with Google
      </Button>
      <div className="text-center">
        <p className="text-sm text-slate-400">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-blue-400 transition-colors hover:text-blue-300"
          >
            Create Account
          </Link>
        </p>
      </div>
    </form>
  );
}