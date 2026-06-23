"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Plus, Receipt, CheckCircle, ShieldAlert, Award, FileText, ArrowRight } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb, MockInvoice, MockClient } from "@/lib/mockData";

export default function AdminInvoicesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [invoices, setInvoices] = useState<MockInvoice[]>(() => mockDb.getInvoices());
  const [clients, setClients] = useState<MockClient[]>(() => [...mockDb.clients]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [amount, setAmount] = useState("");
  const [selectedClient, setSelectedClient] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [markingId, setMarkingId] = useState<string | null>(null);

  const loadInvoices = () => {
    setInvoices(mockDb.getInvoices());
    setClients([...mockDb.clients]);
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    } else if (session && session.user.role !== "ADMIN" && session.user.role !== "TEAM") {
      router.push("/dashboard/client");
    }
  }, [status, session, router]);

  const handleGenerateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !selectedClient || !dueDate) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(amount),
          clientId: selectedClient,
          dueDate,
          invoiceNumber: invoiceNumber || undefined
        })
      });

      if (res.ok) {
        setAmount("");
        setSelectedClient("");
        setDueDate("");
        setInvoiceNumber("");
        setShowAddForm(false);
        loadInvoices();
      }
    } catch (error) {
      console.error("Error generating invoice", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleMarkPaid = async (invoiceId: string) => {
    setMarkingId(invoiceId);
    try {
      const res = await fetch("/api/invoices", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: invoiceId })
      });

      if (res.ok) {
        loadInvoices();
      }
    } catch (error) {
      console.error("Error marking paid", error);
    } finally {
      setMarkingId(null);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
        <span className="h-6 w-6 border-2 border-neutral-400 border-t-white animate-spin rounded-full" />
      </div>
    );
  }

  const totalBilled = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const totalPaid = invoices.filter(i => i.status === "PAID").reduce((sum, inv) => sum + inv.amount, 0);
  const totalDues = invoices.filter(i => i.status !== "PAID").reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="flex bg-neutral-50 dark:bg-neutral-950 min-h-screen transition-colors duration-300">
      <Sidebar role="ADMIN" />
      
      <div className="flex-1 overflow-x-hidden">
        <TopNavbar title="Billing Ledger Room" />
        
        <main className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Action Header */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-extrabold uppercase tracking-tight">Invoice Ledgers</h2>
              <p className="text-xs text-neutral-550 dark:text-neutral-450">Track billing logs, view paid transactions, and issue new billing packages.</p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="py-2.5 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-semibold flex items-center gap-1.5 shadow hover:opacity-90 transition-all cursor-pointer"
            >
              <Plus size={14} />
              <span>Issue Invoice</span>
            </button>
          </div>

          {/* New Invoice Form */}
          {showAddForm && (
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/30 backdrop-blur text-xs">
              <form onSubmit={handleGenerateInvoice} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-550 mb-1">Invoice Number (Optional)</label>
                  <input
                    type="text"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                    placeholder="E.g. INV-2026-901"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-550 mb-1">Amount ($)</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="1200"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-550 mb-1">Assign Client</label>
                  <select
                    required
                    value={selectedClient}
                    onChange={(e) => setSelectedClient(e.target.value)}
                    className="w-full py-2.5 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-xs focus:outline-none text-neutral-900 dark:text-white"
                  >
                    <option value="">Select Account...</option>
                    {clients.map((c) => (
                      <option key={c.id} value={c.id}>{c.company}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-550 mb-1">Due Date</label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-xs focus:outline-none text-neutral-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-4 flex justify-end gap-2 mt-2">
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
                    {submitting ? "Processing..." : "Generate Invoice"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Ledger stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Cumulative Revenue</span>
              <h3 className="text-2xl font-black mt-1">${totalBilled.toLocaleString()}</h3>
            </div>
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Total Paid Cash</span>
              <h3 className="text-2xl font-black mt-1 text-green-500">${totalPaid.toLocaleString()}</h3>
            </div>
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20">
              <span className="text-[10px] uppercase font-bold text-neutral-500">Awaiting Settlement</span>
              <h3 className="text-2xl font-black mt-1 text-yellow-500">${totalDues.toLocaleString()}</h3>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm overflow-hidden text-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-neutral-100/60 dark:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-900 text-neutral-500 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-4 px-6">Invoice Number</th>
                    <th className="py-4 px-6">Client Company</th>
                    <th className="py-4 px-6">Due Date</th>
                    <th className="py-4 px-6">Billing Value</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6">Admin Override</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-900">
                  {invoices.map((inv) => {
                    const client = clients.find((c) => c.id === inv.clientId);
                    return (
                      <tr key={inv.id} className="hover:bg-neutral-100/30 dark:hover:bg-neutral-900/10 transition-colors">
                        <td className="py-4 px-6 font-mono font-bold">{inv.invoiceNumber}</td>
                        <td className="py-4 px-6 font-semibold">{client?.company || "Unknown client"}</td>
                        <td className="py-4 px-6 text-neutral-500">{inv.dueDate}</td>
                        <td className="py-4 px-6 font-bold text-neutral-950 dark:text-white">${inv.amount.toLocaleString()}</td>
                        <td className="py-4 px-6">
                          <span className={`inline-block py-0.5 px-2 rounded-full font-bold text-[9px] uppercase ${
                            inv.status === "PAID"
                              ? "bg-green-500/10 text-green-500"
                              : "bg-yellow-500/10 text-yellow-600 dark:text-yellow-500"
                          }`}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          {inv.status !== "PAID" ? (
                            <button
                              onClick={() => handleMarkPaid(inv.id)}
                              disabled={markingId === inv.id}
                              className="py-1 px-3 border border-neutral-350 dark:border-neutral-800 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900 font-bold text-[10px] transition-colors disabled:opacity-50 cursor-pointer"
                            >
                              {markingId === inv.id ? "Sync..." : "Mark Paid"}
                            </button>
                          ) : (
                            <span className="text-neutral-400 text-[10px] font-medium flex items-center gap-1"><CheckCircle size={12} className="text-green-500" /> Settled</span>
                          )}
                        </td>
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
