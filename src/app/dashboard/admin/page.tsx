"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { TrendingUp, Users, FolderKanban, Receipt, ArrowRight, UserPlus, Clock } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb, MockLead, MockInvoice } from "@/lib/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from "recharts";

const financeData = [
  { name: "Jan", Revenue: 15000, Leads: 8 },
  { name: "Feb", Revenue: 18500, Leads: 12 },
  { name: "Mar", Revenue: 22000, Leads: 10 },
  { name: "Apr", Revenue: 26000, Leads: 15 },
  { name: "May", Revenue: 31000, Leads: 22 },
  { name: "Jun", Revenue: 38500, Leads: 28 },
];

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [statsTick, setStatsTick] = useState(0);
  const leads = useMemo(() => mockDb.getLeads(), [statsTick]);
  const invoices = useMemo(() => mockDb.getInvoices(), [statsTick]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    } else if (session && session.user.role !== "ADMIN" && session.user.role !== "TEAM") {
      router.push("/dashboard/client");
    }
  }, [status, session, router]);

  useEffect(() => {
    const interval = setInterval(() => setStatsTick((tick) => tick + 1), 6000);
    return () => clearInterval(interval);
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
        <span className="h-6 w-6 border-2 border-neutral-400 border-t-white animate-spin rounded-full" />
      </div>
    );
  }

  const activeClientsCount = mockDb.clients.length;
  const activeProjectsCount = mockDb.projects.filter(p => p.status === "IN_PROGRESS").length;
  const totalRevenue = invoices.filter(i => i.status === "PAID").reduce((sum, i) => sum + i.amount, 0);
  
  const recentLeads = leads.slice(0, 3);
  const recentInvoices = invoices.slice(0, 3);

  return (
    <div className="flex bg-neutral-50 dark:bg-neutral-950 min-h-screen transition-colors duration-300">
      <Sidebar role="ADMIN" />
      
      <div className="flex-1 overflow-x-hidden">
        <TopNavbar title="Agency Executive Room" />
        
        <main className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Top Info Banner */}
          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/30 backdrop-blur shadow-sm">
            <h2 className="text-xl font-bold">Welcome, Agent {session?.user?.name || "Admin"}!</h2>
            <p className="text-xs text-neutral-500">GrowthForge operations are online. Total generated client value: ${totalRevenue.toLocaleString()}</p>
          </div>

          {/* Operational Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Agency MRR</span>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-2xl font-black">${totalRevenue.toLocaleString()}</h3>
                <span className="text-[10px] py-0.5 px-2 bg-green-500/10 text-green-500 rounded-full font-bold">+24% MoM</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Active Clients</span>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-2xl font-black">{activeClientsCount}</h3>
                <span className="text-xs text-neutral-400">Total SaaS Users</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Acquisition Won</span>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-2xl font-black">
                  {Math.round((leads.filter(l => l.status === "WON").length / (leads.length || 1)) * 100)}%
                </h3>
                <span className="text-xs text-neutral-400">CRM Win Ratio</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Active Campaigns</span>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-2xl font-black">{activeProjectsCount}</h3>
                <span className="text-xs text-neutral-400">In Progress</span>
              </div>
            </div>
          </div>

          {/* Charts Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Monthly Earnings Recharts Area Graph (Col span 8) */}
            <div className="lg:col-span-8 p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm flex flex-col justify-between space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-neutral-450">Financial Performance</h3>
                  <h2 className="text-lg font-bold">MRR & Client Intake Growth</h2>
                </div>
                <span className="text-xs text-green-500 font-semibold flex items-center gap-1"><TrendingUp size={14} /> Peak Performance</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={financeData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#888888" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#888888" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Area type="monotone" dataKey="Revenue" stroke="#888888" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick Inbound Leads summary list (Col span 4) */}
            <div className="lg:col-span-4 p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-neutral-200 dark:border-neutral-900">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450">Inbound CRM Leads</h3>
                <a href="/dashboard/admin/leads" className="text-[10px] font-bold flex items-center gap-0.5 hover:underline">
                  CRM Board <ArrowRight size={12} />
                </a>
              </div>

              <div className="space-y-4">
                {recentLeads.map((lead) => (
                  <div key={lead.id} className="flex items-start gap-3 border-b border-neutral-100 dark:border-neutral-900 pb-3 last:border-0 last:pb-0 text-xs">
                    <div className="h-7 w-7 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center font-bold text-[10px] uppercase shrink-0">
                      {lead.name[0]}
                    </div>
                    <div className="truncate flex-1">
                      <span className="font-bold block truncate">{lead.name}</span>
                      <span className="text-[10px] text-neutral-400 block truncate">{lead.company || "No Company"}</span>
                      <span className="text-[9px] text-neutral-500 font-mono mt-1 block">Value: ${lead.value.toLocaleString()}</span>
                    </div>
                    <span className="py-0.5 px-2 bg-neutral-900 text-white dark:bg-white dark:text-black rounded-full font-bold text-[8px] uppercase shrink-0">
                      {lead.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom Layout Row: Recent Invoices Ledger */}
          <div className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-neutral-200 dark:border-neutral-900">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450">Active Invoice Ledger</h3>
              <a href="/dashboard/admin/invoices" className="text-[10px] font-bold flex items-center gap-0.5 hover:underline">
                Billing Room <ArrowRight size={12} />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {recentInvoices.map((inv) => (
                <div key={inv.id} className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/20 text-xs flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <span className="font-mono font-bold block">{inv.invoiceNumber}</span>
                    <span className="text-[9px] text-neutral-500">Client: {mockDb.clients.find(c => c.id === inv.clientId)?.company || "Unknown"}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-neutral-200/50 dark:border-neutral-900/50">
                    <span className="font-extrabold text-sm">${inv.amount.toLocaleString()}</span>
                    <span className={`py-0.5 px-2 rounded-full font-bold text-[8px] uppercase ${
                      inv.status === "PAID" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                    }`}>
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
