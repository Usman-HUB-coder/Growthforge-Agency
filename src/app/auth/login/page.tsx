"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, User, Briefcase, ArrowRight, ShieldAlert, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
          <span className="h-6 w-6 border-2 border-neutral-400 border-t-white animate-spin rounded-full" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [roleSelection, setRoleSelection] = useState<"CLIENT" | "ADMIN" | "TEAM">("CLIENT");
  
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (activeTab === "register") {
        // Registration Mock/Db Handler
        // Automatically sign in upon registration
        const res = await signIn("credentials", {
          email,
          password,
          role: roleSelection,
          redirect: false,
        });

        if (res?.error) {
          setError(res.error);
          setLoading(false);
        } else {
          setRegistered(true);
          setTimeout(() => {
            router.push(roleSelection === "CLIENT" ? "/dashboard/client" : "/dashboard/admin");
          }, 1500);
        }
      } else {
        // Standard Login
        const res = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (res?.error) {
          setError("Invalid credentials. Try our one-click demo roles below!");
          setLoading(false);
        } else {
          // Redirect based on email characteristics
          const lowerEmail = email.toLowerCase();
          if (lowerEmail.includes("admin")) {
            router.push("/dashboard/admin");
          } else if (lowerEmail.includes("team") || lowerEmail.includes("sarah") || lowerEmail.includes("marcus")) {
            router.push("/dashboard/admin");
          } else {
            router.push("/dashboard/client");
          }
        }
      }
    } catch (err) {
      setError("An unexpected authentication error occurred.");
      setLoading(false);
    }
  };

  // One-click demo bypass handler
  const handleDemoLogin = async (demoEmail: string, demoRole: string) => {
    setError(null);
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        email: demoEmail,
        password: "password123",
        role: demoRole,
        redirect: false,
      });

      if (res?.error) {
        setError(res.error);
        setLoading(false);
      } else {
        router.push(demoRole === "CLIENT" ? "/dashboard/client" : "/dashboard/admin");
      }
    } catch (err) {
      setError("Demo auth failed.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-neutral-900/10 dark:bg-white/5 blur-3xl rounded-full pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <Link href="/" className="flex justify-center items-center space-x-2 mb-6">
          <span className="h-9 w-9 rounded-lg bg-black dark:bg-white flex items-center justify-center font-bold text-white dark:text-black text-xl shadow-md">
            G
          </span>
          <span className="font-bold text-2xl tracking-tight text-neutral-900 dark:text-white">
            GrowthForge
          </span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold tracking-tight">
          Welcome to the Control Portal
        </h2>
        <p className="mt-2 text-center text-sm text-neutral-500 dark:text-neutral-400">
          Access your digital campaigns, lead boards, and invoices.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4 sm:px-0">
        {/* Preset Demo Accounts */}
        <div className="mb-6 p-4 rounded-2xl glass border-neutral-200/50 dark:border-neutral-800/50">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3 text-center">
            ⚡ One-Click Demo Dashboard Logins
          </h3>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleDemoLogin("admin@growthforge.com", "ADMIN")}
              className="py-2 px-1 text-center rounded-lg border border-neutral-300 dark:border-neutral-800 text-[10px] sm:text-xs font-semibold bg-neutral-950 text-white dark:bg-white dark:text-black hover:opacity-95 transition-all cursor-pointer"
            >
              Log as Admin
            </button>
            <button
              onClick={() => handleDemoLogin("john@acme.com", "CLIENT")}
              className="py-2 px-1 text-center rounded-lg border border-neutral-300 dark:border-neutral-800 text-[10px] sm:text-xs font-semibold bg-neutral-200 dark:bg-neutral-900 hover:bg-neutral-300 dark:hover:bg-neutral-850 transition-all cursor-pointer"
            >
              Log as Client
            </button>
            <button
              onClick={() => handleDemoLogin("sarah@growthforge.com", "TEAM")}
              className="py-2 px-1 text-center rounded-lg border border-neutral-300 dark:border-neutral-800 text-[10px] sm:text-xs font-semibold bg-neutral-200 dark:bg-neutral-900 hover:bg-neutral-300 dark:hover:bg-neutral-850 transition-all cursor-pointer"
            >
              Log as Team
            </button>
          </div>
        </div>

        {/* Tab Card */}
        <div className="bg-white dark:bg-neutral-900/40 backdrop-blur-md py-8 px-4 shadow-xl sm:rounded-2xl border border-neutral-200 dark:border-neutral-800/80 sm:px-10">
          {/* Tab Selector */}
          <div className="flex border-b border-neutral-200 dark:border-neutral-800 mb-6">
            <button
              onClick={() => {
                setActiveTab("login");
                setError(null);
              }}
              className={cn(
                "flex-1 pb-3 text-sm font-semibold text-center border-b-2 cursor-pointer transition-all",
                activeTab === "login"
                  ? "border-black dark:border-white text-black dark:text-white"
                  : "border-transparent text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              )}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setActiveTab("register");
                setError(null);
              }}
              className={cn(
                "flex-1 pb-3 text-sm font-semibold text-center border-b-2 cursor-pointer transition-all",
                activeTab === "register"
                  ? "border-black dark:border-white text-black dark:text-white"
                  : "border-transparent text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              )}
            >
              Create Account
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-xs flex items-center gap-2">
              <ShieldAlert size={16} />
              <span>{error}</span>
            </div>
          )}

          {registered && (
            <div className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 text-xs flex items-center gap-2">
              <Check size={16} />
              <span>Registration successful! Directing to portal...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {activeTab === "register" && (
              <>
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Your Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full py-2.5 pl-10 pr-4 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                    />
                    <User size={16} className="absolute left-3.5 top-3.5 text-neutral-400" />
                  </div>
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Company Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Apex Retailers"
                      className="w-full py-2.5 pl-10 pr-4 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                    />
                    <Briefcase size={16} className="absolute left-3.5 top-3.5 text-neutral-400" />
                  </div>
                </div>

                {/* Role selection for registration demo */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Account Role
                  </label>
                  <select
                    value={roleSelection}
                    onChange={(e) => setRoleSelection(e.target.value as "CLIENT" | "ADMIN" | "TEAM")}
                    className="w-full py-2.5 px-4 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white text-neutral-900 dark:text-white"
                  >
                    <option value="CLIENT">Client (Manage Campaign & Bills)</option>
                    <option value="ADMIN">Admin (Manage Leads, Projects & Billing)</option>
                    <option value="TEAM">Team Member (Task Board Assignee)</option>
                  </select>
                </div>
              </>
            )}

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full py-2.5 pl-10 pr-4 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                />
                <Mail size={16} className="absolute left-3.5 top-3.5 text-neutral-400" />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Password
                </label>
                {activeTab === "login" && (
                  <button
                    type="button"
                    onClick={() => alert("Simulation: To retrieve your credentials, please use the one-click demo logins at the top.")}
                    className="text-xs text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full py-2.5 pl-10 pr-4 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                />
                <Lock size={16} className="absolute left-3.5 top-3.5 text-neutral-400" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-sm font-semibold flex items-center justify-center space-x-2 shadow-lg hover:opacity-90 transition-all disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <span className="h-5 w-5 border-2 border-neutral-400 border-t-white dark:border-t-black animate-spin rounded-full" />
              ) : (
                <>
                  <span>{activeTab === "login" ? "Sign In" : "Register Profile"}</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Social Sign In Mock */}
          <div className="mt-6">
            <div className="relative flex justify-center text-xs uppercase tracking-wider text-neutral-400 mb-4">
              <span className="bg-white dark:bg-[#101010] px-2 z-10">Or Continue With</span>
              <div className="absolute top-1/2 left-0 right-0 h-px bg-neutral-200 dark:border-neutral-800" />
            </div>
            <button
              onClick={() => signIn("google", { callbackUrl })}
              className="w-full py-2.5 px-4 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-transparent text-sm font-medium flex items-center justify-center space-x-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-900/60 transition-all cursor-pointer text-neutral-800 dark:text-neutral-200"
            >
              {/* Google SVG */}
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Login with Google</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
