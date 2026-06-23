"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Info, HelpCircle, ArrowRight } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import LiveChat from "@/components/shared/LiveChat";

const plans = [
  {
    name: "Starter",
    description: "Essential growth setup for early stage startups looking to establish search & social presence.",
    priceMonthly: 1200,
    priceYearly: 960,
    popular: false,
    cta: "Start Starter Plan",
    features: [
      "Technical SEO Auditing",
      "5 Targeted Keyword Mappings",
      "5 Social Media Posts/month",
      "Google Analytics Integrations",
      "Monthly Dashboard Status Report",
      "Live Chat Widget Support"
    ],
    negatives: [
      "Paid Ad (PPC) Management",
      "Custom Next.js Web Development",
      "Dedicated Slack Campaign Team",
      "PDF Invoicing Integrations"
    ]
  },
  {
    name: "Growth",
    description: "Complete acquisition funnel for growing businesses seeking multi-channel scaling.",
    priceMonthly: 2500,
    priceYearly: 2000,
    popular: true,
    cta: "Scale with Growth",
    features: [
      "Comprehensive SEO Campaign",
      "25 Targeted Keyword Mappings",
      "15 Social Media Posts/month",
      "Meta & Google Ads Campaign Setup",
      "Up to $10,000/mo PPC Ad Budget Manage",
      "Weekly Reports & Custom Dashboards",
      "Dedicated Slack & Client Chat Portal"
    ],
    negatives: [
      "Custom Next.js Web Development",
      "Unlimited Content Editing Requests"
    ]
  },
  {
    name: "Enterprise",
    description: "Complete digital marketing and engineering takeover for rapid market dominance.",
    priceMonthly: 4500,
    priceYearly: 3600,
    popular: false,
    cta: "Partner Enterprise",
    features: [
      "Headless Next.js Web Engineering",
      "Unlimited Search Keyword Audits",
      "30 Social Posts/month & Custom Video Edit",
      "Google, Meta, and LinkedIn Ad Manage",
      "Unlimited PPC Ad Budget Manage",
      "Custom jspdf PDF Report Exports",
      "Custom API & CRM Integration Setup",
      "Daily Slack & Dedicated Support Manager"
    ],
    negatives: []
  }
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <>
      <Header />
      
      {/* Title */}
      <section className="relative pt-32 pb-16 bg-neutral-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Flexible Plans</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Simple, Transparent Pricing</h1>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm sm:text-base">
            No long-term lock-ins. Upgrade, downgrade, or cancel directly from your client billing dashboard. Save 20% on annual cycles.
          </p>

          {/* Billing Cycle Selector */}
          <div className="flex justify-center items-center pt-6">
            <div className="flex bg-neutral-900 border border-neutral-800 rounded-full p-1 relative z-20">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`py-2 px-6 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  billingCycle === "monthly" ? "bg-white text-black font-extrabold" : "text-neutral-400"
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`py-2 px-6 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  billingCycle === "yearly" ? "bg-white text-black font-extrabold" : "text-neutral-400"
                }`}
              >
                <span>Yearly Billing</span>
                <span className="py-0.5 px-2 bg-green-500 text-white text-[9px] rounded-full font-black">
                  -20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan) => {
              const price = billingCycle === "monthly" ? plan.priceMonthly : plan.priceYearly;
              return (
                <div
                  key={plan.name}
                  className={`p-6 sm:p-8 rounded-3xl border flex flex-col justify-between relative ${
                    plan.popular
                      ? "border-black dark:border-white bg-neutral-100/50 dark:bg-neutral-900/30 shadow-xl"
                      : "border-neutral-200 dark:border-neutral-900 bg-transparent"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-black text-white dark:bg-white dark:text-black rounded-full text-[9px] font-black uppercase tracking-wider shadow-md">
                      MOST POPULAR
                    </span>
                  )}

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-extrabold">{plan.name} Plan</h3>
                      <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed min-h-[48px]">
                        {plan.description}
                      </p>
                    </div>

                    <div className="flex items-baseline">
                      <span className="text-4xl sm:text-5xl font-black">${price}</span>
                      <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium ml-1">/month</span>
                    </div>

                    {/* Features checklist */}
                    <div className="border-t border-neutral-200 dark:border-neutral-900 pt-6 space-y-4">
                      <ul className="space-y-3 text-xs">
                        {plan.features.map((feature, i) => (
                          <li key={i} className="flex items-start space-x-2.5">
                            <Check size={14} className="text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                            <span className="text-neutral-700 dark:text-neutral-350">{feature}</span>
                          </li>
                        ))}
                        {plan.negatives.map((negative, i) => (
                          <li key={i} className="flex items-start space-x-2.5 opacity-40">
                            <span className="text-neutral-400 shrink-0 text-sm mt-[-3px] w-3.5 text-center">•</span>
                            <span className="text-neutral-500 line-through">{negative}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-8 mt-6 border-t border-neutral-200 dark:border-neutral-900">
                    <Link
                      href={`/auth/login?callbackUrl=/dashboard/client&plan=${plan.name.toLowerCase()}&billing=${billingCycle}`}
                      className={`w-full py-3.5 px-4 rounded-xl text-center text-xs font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-sm ${
                        plan.popular
                          ? "bg-black text-white dark:bg-white dark:text-black hover:opacity-90"
                          : "border border-neutral-300 hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900 text-neutral-800 dark:text-neutral-250"
                      }`}
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight size={14} />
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
