"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Users, Plus, Check, ShieldAlert, Award, FileText, ArrowRight } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb, MockClient } from "@/lib/mockData";

export default function AdminClientsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [clients, setClients] = useState<MockClient[]>(() => [...mockDb.clients]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadClients = () => {
    setClients([...mockDb.clients]);
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    } else if (session && session.user.role !== "ADMIN" && session.user.role !== "TEAM") {
      router.push("/dashboard/client");
    }
  }, [status, session, router]);

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !company) return;

    setSubmitting(true);
    setTimeout(() => {
      // Create user
      const newUserId = `usr-cli-${Math.floor(Math.random() * 1000)}`;
      mockDb.users.push({
        id: newUserId,
        name,
        email,
        role: "CLIENT"
      });

      // Create client
      mockDb.clients.push({
        id: `cli-${Math.floor(Math.random() * 1000)}`,
        userId: newUserId,
        company,
        phone,
        industry,
        onboardingStatus: "PENDING"
      });

      setName("");
      setEmail("");
      setCompany("");
      setPhone("");
      setIndustry("");
      setShowAddForm(false);
      setSubmitting(false);
      loadClients();
    }, 1000);
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
        <span className="h-6 w-6 border-2 border-neutral-400 border-t-white animate-spin rounded-full" />
      </div>
    );
  }

  return (
    <div className="flex bg-neutral-50 dark:bg-neutral-950 min-h-screen transition-colors duration-300">
      <Sidebar role="ADMIN" />
      
      <div className="flex-1 overflow-x-hidden">
        <TopNavbar title="Client Accounts Hub" />
        
        <main className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Action Header */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-extrabold uppercase tracking-tight">Active Client Accounts</h2>
              <p className="text-xs text-neutral-550 dark:text-neutral-450">Review credentials, campaign configurations, and onboarding progress states.</p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="py-2.5 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-semibold flex items-center gap-1.5 shadow hover:opacity-90 transition-all cursor-pointer"
            >
              <Plus size={14} />
              <span>Provision Client</span>
            </button>
          </div>

          {/* Provision Form */}
          {showAddForm && (
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/30 backdrop-blur text-xs">
              <form onSubmit={handleAddClient} className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-550 mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-550 mb-1">Contact Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-550 mb-1">Contact Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@acme.com"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-550 mb-1">Phone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="555-0144"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-550 mb-1">Industry</label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="SaaS / FinTech"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-5 flex justify-end gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="py-2 px-4 border border-neutral-300 dark:border-neutral-800 rounded-lg text-neutral-500 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="py-2 px-5 bg-black text-white dark:bg-white dark:text-black rounded-lg font-bold hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
                  >
                    {submitting ? "Processing..." : "Create Account"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Client Table Grid */}
          <div className="rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm overflow-hidden text-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-neutral-100/60 dark:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-900 text-neutral-500 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-4 px-6">Company</th>
                    <th className="py-4 px-6">Industry</th>
                    <th className="py-4 px-6">Contact User</th>
                    <th className="py-4 px-6">Onboarding</th>
                    <th className="py-4 px-6">Campaigns</th>
                    <th className="py-4 px-6">Revenue Paid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-900">
                  {clients.map((client) => {
                    const linkedUser = mockDb.users.find((u) => u.id === client.userId);
                    const clientProjects = mockDb.projects.filter((p) => p.clientId === client.id);
                    const clientInvoices = mockDb.invoices.filter((i) => i.clientId === client.id && i.status === "PAID");
                    const totalPaid = clientInvoices.reduce((sum, inv) => sum + inv.amount, 0);

                    return (
                      <tr key={client.id} className="hover:bg-neutral-100/30 dark:hover:bg-neutral-900/10 transition-colors">
                        <td className="py-4 px-6 font-bold text-neutral-950 dark:text-white">{client.company}</td>
                        <td className="py-4 px-6 text-neutral-500">{client.industry || "N/A"}</td>
                        <td className="py-4 px-6">
                          <span className="font-semibold block">{linkedUser?.name || "N/A"}</span>
                          <span className="text-[10px] text-neutral-450 block">{linkedUser?.email}</span>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-block py-0.5 px-2 rounded-full font-bold text-[9px] uppercase ${
                            client.onboardingStatus === "COMPLETED"
                              ? "bg-green-500/10 text-green-500"
                              : "bg-yellow-500/10 text-yellow-600 dark:text-yellow-500"
                          }`}>
                            {client.onboardingStatus}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-neutral-500">{clientProjects.length} Campaign(s)</td>
                        <td className="py-4 px-6 font-bold text-neutral-950 dark:text-white">${totalPaid.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
