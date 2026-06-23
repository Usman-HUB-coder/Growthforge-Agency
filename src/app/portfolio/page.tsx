"use client";

import React, { useState } from "react";
import { TrendingUp, ArrowUpRight, Award, Flame, Users, Calendar } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import LiveChat from "@/components/shared/LiveChat";

const categories = ["All", "SEO", "Marketing", "Branding", "Development"];

const projects = [
  {
    id: "proj-1",
    title: "CloudScale Organic SEO Campaign",
    client: "CloudScale SaaS",
    category: "SEO",
    metrics: { traffic: "+340%", leads: "2.5x Increase", revenue: "+$45K MRR" },
    before: "Ranking on Page 3 for key transactional terms, low domain rating, slow site load times.",
    after: "Rank #1 for 15+ high-intent search queries, DR raised from 24 to 58, sub-second loads.",
    description: "CloudScale required transactional organic search intent keywords to outrank traditional legacy systems. We audited code frameworks, restructured search tags, and executed structured backlinking.",
    review: "GrowthForge delivered exactly what they promised. Our organic pipeline is now our largest source of qualified inbound leads."
  },
  {
    id: "proj-2",
    title: "Headless Next.js Storefront Redesign",
    client: "Apex Retailers",
    category: "Development",
    metrics: { traffic: "+180%", leads: "85% Conversion", revenue: "+112% Sales" },
    before: "Monolithic e-commerce CMS, mobile site score of 35, high checkout drop-offs.",
    after: "Next.js 15 decoupled server rendering, mobile speed score of 98, checkout steps halved.",
    description: "Decoupling their front-end allowed instant page navigations and a simplified payment checkout flow. Fully integrated with Stripe and custom webhooks.",
    review: "Blazing fast speeds and a checkout flow that immediately doubled our mobile conversion rates. The engineering team is exceptional."
  },
  {
    id: "proj-3",
    title: "ROAS Optimization & Scaling",
    client: "FitFlow Apparel",
    category: "Marketing",
    metrics: { traffic: "+210%", leads: "3.2x ROAS", revenue: "+$180k monthly" },
    before: "Meta Ads campaigns bleeding capital with a 1.2x ROAS and high ad audience decay.",
    after: "4.2x ad return, micro-segmented custom audience exclusions, targeted landing hubs.",
    description: "FitFlow was losing money on broad keyword bids. We built micro-segmented target profiles and unique landing pages to capture and convert immediate intent.",
    review: "They took us from losing money on Facebook ads to scaling ad spend profitably. Our monthly revenue has almost tripled."
  },
  {
    id: "proj-4",
    title: "FinTech Brand Overhaul & Positioning",
    client: "Zenith Cash",
    category: "Branding",
    metrics: { traffic: "+40%", leads: "500K+ Users", revenue: "$2.4M Seed" },
    before: "Confusing financial copy, generic brand templates, low client confidence scores.",
    after: "Cohesive visual identity system, high-end styling guide, custom logo and icons.",
    description: "We redesigned their core visual system and copywriting framework to build enterprise-grade trust and appeal to Series-A capital investors.",
    review: "The new brand styling gives us the authority of a top-tier financial service. It made our recent seed round pitch incredibly simple."
  }
];

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <>
      <Header />
      
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 bg-neutral-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Case Studies</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Our Portfolio & Campaign Results</h1>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm sm:text-base">
            Discover how we scale search rankings, ad conversions, site performances, and revenue values for startups.
          </p>
        </div>
      </section>

      {/* Filterable Grid */}
      <section className="py-20 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters Bar */}
          <div className="flex flex-wrap justify-center items-center gap-2 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`py-2 px-5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  filter === cat
                    ? "bg-black border-black text-white dark:bg-white dark:border-white dark:text-black shadow-sm"
                    : "border-neutral-200 text-neutral-550 hover:border-black dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid list */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/10 p-6 sm:p-8 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Category and Client */}
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-450">{project.client}</span>
                    <span className="py-1 px-3 rounded-full bg-black/5 dark:bg-white/5 border border-neutral-200 dark:border-neutral-800 text-[10px] font-semibold uppercase">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-extrabold">{project.title}</h3>
                    <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Before and After Comparer */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 text-xs">
                    <div className="space-y-1">
                      <span className="font-bold text-red-500 uppercase tracking-widest text-[9px]">• BEFORE</span>
                      <p className="text-neutral-500 dark:text-neutral-400">{project.before}</p>
                    </div>
                    <div className="space-y-1 sm:border-l sm:border-neutral-200 dark:sm:border-neutral-900 sm:pl-4">
                      <span className="font-bold text-green-500 uppercase tracking-widest text-[9px]">• AFTER</span>
                      <p className="text-neutral-500 dark:text-neutral-400">{project.after}</p>
                    </div>
                  </div>

                  {/* Key metrics cards */}
                  <div className="grid grid-cols-3 gap-3 text-center border-t border-b border-neutral-200 dark:border-neutral-900 py-4">
                    <div>
                      <h4 className="text-lg sm:text-xl font-black text-black dark:text-white flex items-center justify-center gap-1">
                        <TrendingUp size={14} className="text-green-500 shrink-0" />
                        <span>{project.metrics.traffic}</span>
                      </h4>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-500">Traffic Growth</span>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black text-black dark:text-white flex items-center justify-center gap-1">
                        <Flame size={14} className="text-orange-500 shrink-0" />
                        <span>{project.metrics.leads}</span>
                      </h4>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-500">Lead Volume</span>
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black text-black dark:text-white flex items-center justify-center gap-1">
                        <Award size={14} className="text-yellow-500 shrink-0" />
                        <span>{project.metrics.revenue}</span>
                      </h4>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-500">Sales Value</span>
                    </div>
                  </div>
                </div>

                {/* Review Block */}
                <div className="pt-4 flex items-start space-x-3 bg-neutral-100/50 dark:bg-neutral-900/40 p-4 rounded-xl">
                  <div className="h-7 w-7 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black flex items-center justify-center text-[10px] font-bold shrink-0">
                    &ldquo;
                  </div>
                  <p className="text-[11px] text-neutral-600 dark:text-neutral-350 italic leading-relaxed">
                    &ldquo;{project.review}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LiveChat />
      <Footer />
    </>
  );
}
