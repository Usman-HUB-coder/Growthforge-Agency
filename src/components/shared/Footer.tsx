"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Send, ArrowUpRight, Check, X, Code2, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail("");
      // Reset success status after a delay
      setTimeout(() => setSubscribed(false), 5000);
    }, 1000);
  };

  return (
    <footer className="bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-900 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <span className="h-7 w-7 rounded-md bg-black dark:bg-white flex items-center justify-center font-bold text-white dark:text-black text-sm">
                G
              </span>
              <span className="font-bold text-lg text-neutral-950 dark:text-white">GrowthForge</span>
            </Link>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              We design, build, and optimize digital marketing funnels that accelerate customer acquisition and revenue growth.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" aria-label="X (Twitter)" className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors">
                <X size={16} />
              </a>
              <a href="#" aria-label="LinkedIn" className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors">
                <Share2 size={16} />
              </a>
              <a href="#" aria-label="GitHub" className="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors">
                <Code2 size={16} />
              </a>
            </div>
          </div>

          {/* Links: Navigation */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-200 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {["Home", "Services", "Portfolio", "Pricing", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-sm text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Services */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-200 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {[
                { name: "SEO Auditing", href: "/services#seo" },
                { name: "Paid Ads (PPC)", href: "/services#ppc" },
                { name: "Web Development", href: "/services#web-development" },
                { name: "Social Marketing", href: "/services#social-media" },
                { name: "Brand Strategy", href: "/services#branding" },
                { name: "Content Marketing", href: "/services#content-marketing" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white transition-colors flex items-center group"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 translate-y-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ml-1 text-neutral-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-200 uppercase tracking-wider">Subscribe</h4>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Get the latest growth hacking strategies and digital updates directly in your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                placeholder="email@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full py-2.5 pl-4 pr-12 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white transition-all text-neutral-900 dark:text-white"
              />
              <button
                type="submit"
                disabled={loading || subscribed}
                className="absolute right-1 top-1 bottom-1 px-3 rounded-md bg-neutral-950 dark:bg-white text-white dark:text-black flex items-center justify-center hover:opacity-90 transition-all disabled:opacity-80"
              >
                {loading ? (
                  <span className="h-4 w-4 border-2 border-neutral-400 border-t-white animate-spin rounded-full" />
                ) : subscribed ? (
                  <Check size={14} className="text-green-500" />
                ) : (
                  <Send size={14} />
                )}
              </button>
            </form>
            <AnimatePresence>
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-green-500 font-medium"
                >
                  Success! Thank you for subscribing.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <hr className="border-neutral-200 dark:border-neutral-900 my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
          <div>
            &copy; {new Date().getFullYear()} GrowthForge Agency. All rights reserved.
          </div>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
