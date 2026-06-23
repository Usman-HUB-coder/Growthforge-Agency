"use client";

import React from "react";
import Link from "next/link";
import { Search, Megaphone, Target, Code, Award, FileText, CheckCircle2, ArrowRight } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import LiveChat from "@/components/shared/LiveChat";

const services = [
  {
    id: "seo",
    title: "SEO Optimization",
    price: "1,200",
    icon: Search,
    description: "Rank on the first page of search engines. We drive highly targeted organic traffic that converts into paying customers through technical audit, link building, and content strategy.",
    features: [
      "Technical & On-Page SEO Audit",
      "Keyword Strategy & Competitor Research",
      "Title/Metadata & Header Tags Optimization",
      "High-Authority Backlink Acquisition (10+/mo)",
      "Continuous Rankings & Impressions Monitoring",
      "Monthly SEO Progress Report & Review Call"
    ]
  },
  {
    id: "ppc",
    title: "PPC Advertising",
    price: "1,500",
    icon: Target,
    description: "Scale instantly with ROI-driven Paid Ads. Target ready-to-buy audiences on Google Search, Google Display, and Meta (Facebook & Instagram) to maximize lead conversion.",
    features: [
      "Google Ads & Meta Ads Setup",
      "Creative Ad Asset & Copywriting Design",
      "High-Converting Landing Page Prototypes",
      "A/B Split Testing & Bid Management",
      "Pixel Integration & Custom Conversions Logs",
      "Monthly Cost-Per-Acquisition Optimization"
    ]
  },
  {
    id: "web-development",
    title: "Web Development",
    price: "4,500",
    icon: Code,
    description: "Get lightning-fast Next.js 15 & React websites. Optimized for page speed, responsive UX styling, semantic SEO structure, and modern CMS database integrations.",
    features: [
      "Custom UI/UX Design System",
      "Next.js App Router Engineering",
      "Tailwind CSS Responsive Styling",
      "Prisma Database & Postgres Integration",
      "Stripe Subscription API Integration",
      "Search Engine and Core Web Vitals Optimization"
    ]
  },
  {
    id: "branding",
    title: "Brand Strategy & Identity",
    price: "2,500",
    icon: Award,
    description: "Make your business unforgettable. Logo design, typography, color palette selection, and custom style guidelines that position your company as a modern premium leader.",
    features: [
      "Brand Core Discovery Workshops",
      "Custom Logo Set & Iconography",
      "Color Palette & Styling Guidelines",
      "Modern Typography Hierarchy Selection",
      "Social Media & Slide Deck Templates",
      "Complete Typography & Brand Stylebook"
    ]
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    price: "950",
    icon: Megaphone,
    description: "Build a loyal community and generate conversations. We schedule, write, design, and engage with content across LinkedIn, X, TikTok, and Instagram.",
    features: [
      "Audience Persona & Core Strategy Audit",
      "15 High-Quality Graphic Posts/month",
      "Professional Copywriting & Hashtag Plan",
      "Targeted Community Engagement",
      "Custom Short-Form Video Editing (optional)",
      "Monthly Reach & Impression Metrics Audit"
    ]
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    price: "1,100",
    icon: FileText,
    description: "Establish industry authority and nurture prospects. We produce high-quality blog posts, SEO newsletters, whitepapers, and customer case studies.",
    features: [
      "Quarterly Content Calendar Mapping",
      "4 Long-Form SEO Articles (1,500+ words)",
      "In-Depth Keyword Density Audit",
      "Custom Infographics & Post Banners",
      "Email Newsletter Writing & Formatting",
      "Lead Magnet Whitepaper Layout"
    ]
  }
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      
      {/* Title Header */}
      <section className="relative pt-32 pb-16 bg-neutral-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Service Catalog</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Our Core Marketing Services</h1>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm sm:text-base">
            Transparent pricing, elite results, and dynamic dashboard reports. Pick a specialized package to begin your campaign.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className="p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/10 flex flex-col justify-between space-y-6 hover:border-black dark:hover:border-white transition-colors"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-xl bg-black text-white dark:bg-white dark:text-black">
                        <Icon size={24} />
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-neutral-500">Starting at</span>
                        <h4 className="text-xl sm:text-2xl font-extrabold">${service.price}<span className="text-xs text-neutral-500 font-normal">/mo</span></h4>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h2 className="text-xl sm:text-2xl font-bold">{service.title}</h2>
                      <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="border-t border-neutral-200 dark:border-neutral-900 pt-6 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">Package Includes:</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <CheckCircle2 size={14} className="text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                            <span className="text-neutral-600 dark:text-neutral-400 leading-normal">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-900 flex flex-col sm:flex-row items-center gap-3">
                    <Link
                      href="/pricing"
                      className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-center text-xs font-semibold shadow-md hover:opacity-90 transition-opacity"
                    >
                      Choose Plan
                    </Link>
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="w-full sm:flex-1 py-3 px-4 rounded-xl border border-neutral-350 dark:border-neutral-800 text-center text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors flex items-center justify-center space-x-1"
                    >
                      <span>Consult with Team</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <LiveChat />
      <Footer />
    </>
  );
}
