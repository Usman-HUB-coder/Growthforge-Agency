"use client";

import React, { useEffect, useMemo } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FolderKanban, Receipt, Calendar, ArrowRight, CheckCircle2, TrendingUp, AlertTriangle } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb, MockProject, MockInvoice } from "@/lib/mockData";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const performanceData = [
  { name: "Jan", Clicks: 2400, Conversions: 400 },
  { name: "Feb", Clicks: 3200, Conversions: 520 },
  { name: "Mar", Clicks: 2800, Conversions: 480 },
  { name: "Apr", Clicks: 4500, Conversions: 700 },
  { name: "May", Clicks: 6200, Conversions: 890 },
  { name: "Jun", Clicks: 8500, Conversions: 1200 },
];

export default function ClientDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const clientData = useMemo(() => {
    if (!session?.user?.id) {
      return { company: "", projects: [] as MockProject[], invoices: [] as MockInvoice[] };
    }

    const client = mockDb.clients.find((c) => c.userId === session.user.id);
    if (!client) {
      return { company: "", projects: [] as MockProject[], invoices: [] as MockInvoice[] };
    }

    return {
      company: client.company,
      projects: mockDb.getProjects(client.id),
      invoices: mockDb.getInvoices(client.id),
    };
  }, [session]);

  const { company: clientCompany, projects, invoices } = clientData;

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
        <span className="h-6 w-6 border-2 border-neutral-400 border-t-white animate-spin rounded-full" />
      </div>
    );
  }

  const activeProject = projects.find((p) => p.status === "IN_PROGRESS") || projects[0];
  const pendingInvoices = invoices.filter((i) => i.status === "PENDING" || i.status === "OVERDUE");
  const totalSpent = invoices
    .filter((i) => i.status === "PAID")
    .reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="flex bg-neutral-50 dark:bg-neutral-950 min-h-screen transition-colors duration-300">
      <Sidebar role="CLIENT" />
      
      <div className="flex-1 overflow-x-hidden">
        <TopNavbar title={`${clientCompany || "Client"} Control Center`} />
        
        <main className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Welcome Alert */}
          <div className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/30 backdrop-blur shadow-sm gap-4">
            <div>
              <h2 className="text-xl font-bold">Welcome back, {session?.user?.name || "Client"}!</h2>
              <p className="text-xs text-neutral-500">Your campaign channels are performing 34% higher than last quarter.</p>
            </div>
            {pendingInvoices.length > 0 && (
              <div className="flex items-center gap-3 py-1.5 px-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-500 text-xs">
                <AlertTriangle size={15} />
                <span>You have {pendingInvoices.length} outstanding invoices due.</span>
              </div>
            )}
          </div>

          {/* Metrics Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Active Campaigns</span>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-2xl font-black">{projects.filter((p) => p.status === "IN_PROGRESS").length}</h3>
                <span className="text-[10px] py-0.5 px-2 bg-neutral-900 text-white dark:bg-white dark:text-black rounded-full font-bold">Live</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Total Spent</span>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-2xl font-black">${totalSpent.toLocaleString()}</h3>
                <span className="text-xs text-neutral-400">To Date</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Outstanding Invoices</span>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-2xl font-black">${pendingInvoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}</h3>
                <span className="text-xs text-red-500 font-semibold">{pendingInvoices.length} Pending</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Milestones Reached</span>
              <div className="flex items-baseline justify-between mt-2">
                <h3 className="text-2xl font-black">
                  {projects.reduce((sum, p) => sum + p.milestones.filter(m => m.isCompleted).length, 0)}
                </h3>
                <span className="text-xs text-neutral-400">Completed</span>
              </div>
            </div>
          </div>

          {/* Primary Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Chart Area (Col span 8) */}
            <div className="lg:col-span-8 p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm flex flex-col justify-between space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-neutral-400">SEO & Ads Growth</h3>
                  <h2 className="text-lg font-bold">Monthly Search Traffic Analytics</h2>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-semibold">
                  <TrendingUp size={14} className="text-green-500" />
                  <span>+34.8% growth</span>
                </div>
              </div>

              {/* Recharts chart */}
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Line type="monotone" dataKey="Clicks" stroke="#888888" strokeWidth={2.5} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="Conversions" stroke="#ffffff" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Active Project Milestones Card (Col span 4) */}
            <div className="lg:col-span-4 p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-neutral-400 mb-4">Active Project</h3>
                
                {activeProject ? (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-base font-bold">{activeProject.name}</h4>
                      <p className="text-xs text-neutral-550 dark:text-neutral-450 mt-1 line-clamp-2">{activeProject.description}</p>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-neutral-500">Progress</span>
                        <span>{activeProject.progress}%</span>
                      </div>
                      <div className="h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full bg-black dark:bg-white rounded-full transition-all duration-500" style={{ width: `${activeProject.progress}%` }} />
                      </div>
                    </div>

                    {/* Milestones Checklist */}
                    <div className="space-y-3 pt-2">
                      <h5 className="text-[10px] uppercase font-bold text-neutral-450">Key Milestones</h5>
                      <div className="space-y-2 text-xs">
                        {activeProject.milestones.map((m) => (
                          <div key={m.id} className="flex items-start gap-2.5">
                            {m.isCompleted ? (
                              <CheckCircle2 size={14} className="text-green-500 mt-0.5 shrink-0" />
                            ) : (
                              <span className="h-3.5 w-3.5 rounded-full border border-neutral-350 dark:border-neutral-800 shrink-0 mt-0.5" />
                            )}
                            <span className={m.isCompleted ? "text-neutral-400 line-through" : "text-neutral-700 dark:text-neutral-350"}>
                              {m.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 border border-dashed border-neutral-250 dark:border-neutral-800 rounded-2xl">
                    <p className="text-xs text-neutral-500">No active campaigns configured. Book an audit to start!</p>
                  </div>
                )}
              </div>

              {activeProject && (
                <div className="pt-6 mt-6 border-t border-neutral-200 dark:border-neutral-900">
                  <a
                    href="/dashboard/client/projects"
                    className="text-xs font-bold flex items-center justify-between text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors"
                  >
                    <span>Manage project tasks</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              )}
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
