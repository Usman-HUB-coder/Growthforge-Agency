"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, TrendingUp, Zap, Sparkles, CheckCircle2, ChevronRight, Award, ShieldCheck, Users } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import LiveChat from "@/components/shared/LiveChat";

const clientLogos = ["Stripe", "Linear", "Vercel", "Notion", "Framer", "Figma"];

const stats = [
  { label: "Client Traffic Growth", value: "+340%", icon: TrendingUp, detail: "Average organic traffic rise" },
  { label: "Active Ad Spend ROAS", value: "4.8x", icon: BarChart3, detail: "Return on PPC campaigns" },
  { label: "Projects Delivered", value: "450+", icon: Zap, detail: "High performance web setups" },
  { label: "Total Client Revenue", value: "$18M+", icon: Award, detail: "Generated for partner companies" },
];

const homeServices = [
  { title: "SEO Optimization", desc: "Rank high for transactional keywords and build evergreen search traffic pipelines.", href: "/services#seo" },
  { title: "PPC Advertising", desc: "Scale sales instantly with high-conversion campaigns on Google Ads and Meta.", href: "/services#ppc" },
  { title: "Web Development", desc: "Get clean, blindingly fast headless Next.js & React setups built for conversions.", href: "/services#web-development" },
  { title: "Brand Identity", desc: "Position your business as a market leader with styling systems and custom logo sets.", href: "/services#branding" },
];

const clientReviews = [
  { name: "Sarah Jenkins", role: "VP of Growth", company: "CloudScale", text: "GrowthForge Agency helped us rank #1 for our primary SaaS keywords in less than 3 months. Our organic pipeline has grown by 340%, transforming client acquisition.", rating: 5 },
  { name: "Markus Vance", role: "Founder", company: "FitFlow", text: "Our PPC ads campaigns were bleeding cash. GrowthForge restructured our targeting and copy. We scaled from $10k to $50k monthly ad spend at a 4.2x ROAS.", rating: 5 },
];

export default function HomePage() {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-neutral-950 text-white">
        {/* Glowing backdrop ambient grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-neutral-800/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 py-1.5 px-3.5 rounded-full border border-neutral-800 bg-neutral-900/60 backdrop-blur-md text-xs font-medium text-neutral-300"
            >
              <Sparkles size={12} className="text-white animate-pulse" />
              <span>Full-Service Creative Marketing Agency</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight"
            >
              Scale Faster With <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-300 to-neutral-600">
                Data-Driven Digital Growth
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-neutral-400 max-w-xl mx-auto"
            >
              We combine enterprise SEO, target PPC acquisition, and high-performance React engineering to multiply your customer pipelines.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link
                href="/contact"
                className="w-full sm:w-auto py-3 px-6 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-100 transition-all shadow-lg shadow-white/5 flex items-center justify-center space-x-2"
              >
                <span>Book Free Audit</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/portfolio"
                className="w-full sm:w-auto py-3 px-6 rounded-xl border border-neutral-800 bg-neutral-900/40 text-neutral-300 hover:text-white font-semibold text-sm hover:bg-neutral-900 transition-all flex items-center justify-center space-x-1"
              >
                <span>View Case Studies</span>
              </Link>
            </motion.div>
          </div>

          {/* Interactive Glassmorphic Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 sm:mt-20 border border-neutral-800/80 rounded-2xl p-4 sm:p-6 bg-neutral-900/30 backdrop-blur-xl max-w-5xl mx-auto shadow-2xl relative"
          >
            <div className="absolute -top-3 left-4 flex space-x-1.5 bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800 text-[10px] text-neutral-500 font-mono">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              <span className="h-2 w-2 rounded-full bg-yellow-500" />
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="ml-1">LIVE CAMPAIGN CONTROL CENTER</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
              {/* Left Column: Stats & Active Task Checklist */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/40 space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500">Monthly Organic Traffic</span>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold">142.5K</span>
                    <span className="text-xs text-green-500 font-semibold flex items-center">+34.8%</span>
                  </div>
                  <div className="h-1 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full w-4/6" />
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/40 space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500">Onboarding Milestones</span>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 size={14} className="text-green-500" />
                      <span className="text-neutral-300">Technical SEO Code Audit</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 size={14} className="text-green-500" />
                      <span className="text-neutral-300">Ads Conversion Pixel Setup</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-3.5 w-3.5 rounded-full border border-neutral-700 animate-pulse flex items-center justify-center text-[9px] text-neutral-400">/</div>
                      <span className="text-neutral-400">Headless React Store Launch</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Middle Column: Large Conversion Growth Chart Representation */}
              <div className="lg:col-span-2 p-5 rounded-xl border border-neutral-800 bg-neutral-950/40 flex flex-col justify-between h-48 sm:h-auto min-h-[180px]">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500">Leads Growth Rate</span>
                    <h4 className="text-lg font-bold">Conversion Value Matrix</h4>
                  </div>
                  <div className="flex items-center space-x-2 text-[10px] text-neutral-400 font-mono bg-neutral-900 border border-neutral-800 rounded-md py-1 px-2.5">
                    <span>JAN</span>
                    <span>•</span>
                    <span>JUN (CURRENT)</span>
                  </div>
                </div>

                {/* Simulated Chart Bars */}
                <div className="flex items-end justify-between h-28 pt-4">
                  {[20, 35, 30, 55, 48, 85, 95, 120].map((h, i) => (
                    <div key={i} className="flex flex-col items-center w-[10%] space-y-1">
                      <div 
                        className="w-full bg-gradient-to-t from-neutral-800 to-white rounded-md" 
                        style={{ height: `${h}px` }} 
                      />
                      <span className="text-[9px] text-neutral-600 font-mono">M{i+1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Client Logos Ticker */}
      <section className="py-10 bg-neutral-950 border-t border-b border-neutral-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold text-neutral-600 uppercase tracking-widest mb-6">
            TRUSTED BY DISRUPTIVE STARTUPS WORLDWIDE
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 opacity-40 grayscale">
            {clientLogos.map((logo) => (
              <span key={logo} className="text-xl sm:text-2xl font-bold tracking-tight text-white font-mono hover:opacity-100 transition-opacity">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-neutral-900/10 dark:bg-black/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl glass border-neutral-200/50 dark:border-neutral-900/50 flex flex-col justify-between">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-medium text-neutral-500">{stat.label}</span>
                    <Icon size={18} className="text-neutral-400" />
                  </div>
                  <div>
                    <h3 className="text-4xl font-extrabold tracking-tight mb-1">{stat.value}</h3>
                    <p className="text-xs text-neutral-400">{stat.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="space-y-4 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Service Suite</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Complete Growth Frameworks
              </h2>
            </div>
            <Link
              href="/services"
              className="mt-4 md:mt-0 text-sm font-semibold flex items-center space-x-1 hover:opacity-85 transition-opacity"
            >
              <span>Explore All Services</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeServices.map((srv, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-900/60 hover:border-black dark:hover:border-white transition-all bg-neutral-50/50 dark:bg-neutral-900/20 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <h3 className="text-lg font-bold group-hover:underline">{srv.title}</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{srv.desc}</p>
                </div>
                <Link
                  href={srv.href}
                  className="mt-6 text-xs font-semibold flex items-center space-x-1 group-hover:translate-x-1 transition-transform text-neutral-700 dark:text-neutral-300"
                >
                  <span>Learn details</span>
                  <ChevronRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-900/20 border-t border-b border-neutral-200/50 dark:border-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Proven Results</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Our Marketing Case Studies</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              We focus on metrics that matter. Real organic acquisition and ROI conversions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Case Study 1 */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 overflow-hidden flex flex-col justify-between shadow-sm">
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest font-mono">CloudScale SaaS</span>
                  <span className="py-1 px-2.5 rounded-full bg-green-500/10 text-green-500 font-semibold text-[10px]">SEO WIN</span>
                </div>
                <h3 className="text-xl font-bold">Scaling Organic Pipeline to 150K Clicks/Month</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  CloudScale required transactional organic intent keywords to outrank traditional legacy systems. We audited code frameworks, restructured search tags, and executed structured backlinking.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-900 text-center">
                  <div>
                    <h4 className="text-2xl font-bold text-black dark:text-white">+340%</h4>
                    <span className="text-[10px] text-neutral-500">Organic Traffic</span>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-black dark:text-white">$45K/mo</h4>
                    <span className="text-[10px] text-neutral-500">Pipeline Value Created</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 overflow-hidden flex flex-col justify-between shadow-sm">
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest font-mono">FitFlow E-commerce</span>
                  <span className="py-1 px-2.5 rounded-full bg-green-500/10 text-green-500 font-semibold text-[10px]">PPC WIN</span>
                </div>
                <h3 className="text-xl font-bold">Scaling Meta Ad Campaigns to 4.2x ROAS</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  FitFlow had high conversion costs due to broad target bids. We built micro-segmented custom audiences and custom sales landing anchors to drive instant e-commerce purchasing.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-900 text-center">
                  <div>
                    <h4 className="text-2xl font-bold text-black dark:text-white">4.2x</h4>
                    <span className="text-[10px] text-neutral-500">Average ROAS</span>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-black dark:text-white">-40%</h4>
                    <span className="text-[10px] text-neutral-500">Client CAC Reduction</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white dark:bg-neutral-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">Client Reviews</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">What Founders Say About Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {clientReviews.map((rev, idx) => (
              <div key={idx} className="p-8 rounded-2xl glass border-neutral-200/50 dark:border-neutral-900/50 flex flex-col justify-between space-y-6">
                <p className="text-sm text-neutral-600 dark:text-neutral-300 italic leading-relaxed">
                  &ldquo;{rev.text}&rdquo;
                </p>
                <div className="flex items-center space-x-3 pt-4 border-t border-neutral-200/30 dark:border-neutral-800/30">
                  <div className="h-10 w-10 rounded-full bg-neutral-300 dark:bg-neutral-800 flex items-center justify-center font-bold text-xs">
                    {rev.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">{rev.name}</h4>
                    <p className="text-xs text-neutral-500">{rev.role}, {rev.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-neutral-950 text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-neutral-800/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to Forge Your Growth Pipeline?
          </h2>
          <p className="text-base text-neutral-400 max-w-lg mx-auto">
            Book a complimentary audit today. We will evaluate your technical SEO code score, target ad conversion logs, and present a custom campaign path.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="py-3 px-8 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-100 transition-all shadow-lg shadow-white/5"
            >
              Get Free Growth Audit
            </Link>
            <Link
              href="/pricing"
              className="py-3 px-8 rounded-xl border border-neutral-800 bg-neutral-900/40 text-neutral-300 font-semibold text-sm hover:text-white transition-all hover:bg-neutral-900"
            >
              See Pricing Options
            </Link>
          </div>
        </div>
      </section>

      <LiveChat />
      <Footer />
    </>
  );
}
