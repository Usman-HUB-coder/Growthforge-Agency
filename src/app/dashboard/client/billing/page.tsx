"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Receipt, CreditCard, Download, CheckCircle, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb, MockInvoice } from "@/lib/mockData";
import { jsPDF } from "jspdf";

export default function ClientBillingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);
  const [payingInvoiceId, setPayingInvoiceId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const invoices = useMemo(() => {
    if (!session?.user?.id) return [];

    const client = mockDb.clients.find((c) => c.userId === session.user.id);
    return client ? mockDb.getInvoices(client.id) : [];
  }, [session, refreshKey]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  const handlePayInvoice = async (invoiceId: string) => {
    setPayingInvoiceId(invoiceId);
    try {
      const res = await fetch("/api/invoices", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: invoiceId })
      });

      if (res.ok) {
        setSuccessMessage("Payment simulation successful! Invoice status updated.");
        setRefreshKey((key) => key + 1);
        setTimeout(() => setSuccessMessage(null), 5000);
      }
    } catch (error) {
      console.error("Payment failed", error);
    } finally {
      setPayingInvoiceId(null);
    }
  };

  // Client side PDF generation using jspdf
  const handleDownloadPDF = (invoice: MockInvoice) => {
    const doc = new jsPDF();
    const client = mockDb.clients.find((c) => c.id === invoice.clientId);
    const clientUser = mockDb.users.find((u) => u.id === client?.userId);

    // Document header
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(22);
    doc.text("GROWTHFORGE AGENCY", 20, 25);
    
    doc.setFontSize(10);
    doc.setFont("Helvetica", "normal");
    doc.setTextColor(100);
    doc.text("22 Vercel Way, Suite 400, San Francisco, CA", 20, 32);
    doc.text("hello@growthforge.com | +1 (555) 0199", 20, 37);

    doc.setDrawColor(220);
    doc.line(20, 45, 190, 45);

    // Invoice Meta
    doc.setFontSize(16);
    doc.setFont("Helvetica", "bold");
    doc.setTextColor(0);
    doc.text("INVOICE RECEIPT", 20, 57);

    doc.setFontSize(10);
    doc.setFont("Helvetica", "normal");
    doc.text(`Invoice Number: ${invoice.invoiceNumber}`, 20, 67);
    doc.text(`Issue Date: ${invoice.createdAt}`, 20, 73);
    doc.text(`Due Date: ${invoice.dueDate}`, 20, 79);
    doc.text(`Status: ${invoice.status}`, 20, 85);

    // Bill To
    doc.setFont("Helvetica", "bold");
    doc.text("BILL TO:", 120, 57);
    doc.setFont("Helvetica", "normal");
    doc.text(client?.company || "Client Company", 120, 63);
    doc.text(clientUser?.name || "Client Name", 120, 69);
    doc.text(clientUser?.email || "", 120, 75);

    doc.line(20, 95, 190, 95);

    // Itemized table
    doc.setFont("Helvetica", "bold");
    doc.text("Service Package", 20, 105);
    doc.text("Billing Frequency", 100, 105);
    doc.text("Line Total", 160, 105);

    doc.setFont("Helvetica", "normal");
    doc.line(20, 109, 190, 109);
    
    doc.text("Digital Marketing Campaigns & Analytics", 20, 119);
    doc.text("Monthly Cycle", 100, 119);
    doc.text(`$${invoice.amount.toLocaleString()}`, 160, 119);

    doc.line(20, 127, 190, 127);

    // Total
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Total Paid:", 120, 142);
    doc.text(`$${invoice.amount.toLocaleString()}`, 160, 142);

    doc.setFontSize(9);
    doc.setFont("Helvetica", "normal");
    doc.setTextColor(120);
    doc.text("Thank you for partnering with GrowthForge. We are forging growth pathways for your brand.", 20, 170);

    // Save File
    doc.save(`${invoice.invoiceNumber}-receipt.pdf`);
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
        <span className="h-6 w-6 border-2 border-neutral-400 border-t-white animate-spin rounded-full" />
      </div>
    );
  }

  const unpaidInvoices = invoices.filter((i) => i.status === "PENDING" || i.status === "OVERDUE");
  const paidInvoices = invoices.filter((i) => i.status === "PAID");

  return (
    <div className="flex bg-neutral-50 dark:bg-neutral-950 min-h-screen transition-colors duration-300">
      <Sidebar role="CLIENT" />
      
      <div className="flex-1 overflow-x-hidden">
        <TopNavbar title="Billing Control Center" />
        
        <main className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Status Message */}
          {successMessage && (
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-xs flex items-center gap-2">
              <CheckCircle size={16} />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Top Banner Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20 md:col-span-2 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold text-neutral-500">Stripe Billing Active</span>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <ShieldCheck className="text-green-500" size={20} />
                  <span>Stripe Subscription Simulation</span>
                </h3>
                <p className="text-xs text-neutral-500 leading-relaxed max-w-md">
                  We use Stripe billing models to process service operations. Check outstanding invoices and pay securely below.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/20 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-neutral-500">Outstanding Balance</span>
                <h3 className="text-3xl font-black mt-2">
                  ${unpaidInvoices.reduce((sum, i) => sum + i.amount, 0).toLocaleString()}
                </h3>
              </div>
              <span className="text-[10px] text-neutral-400 mt-4">{unpaidInvoices.length} unpaid invoices</span>
            </div>
          </div>

          {/* Invoices List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Unpaid Dues */}
            <div className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-neutral-200 dark:border-neutral-900">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450">Pending Invoices</h3>
                <span className="text-[10px] py-0.5 px-2 bg-red-500/10 text-red-500 rounded-full font-bold">Unpaid</span>
              </div>

              <div className="space-y-4">
                {unpaidInvoices.length > 0 ? (
                  unpaidInvoices.map((inv) => (
                    <div
                      key={inv.id}
                      className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/30 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap"
                    >
                      <div className="space-y-1">
                        <span className="font-mono font-bold text-xs block">{inv.invoiceNumber}</span>
                        <div className="text-[10px] text-neutral-500 space-x-3">
                          <span>Issued: {inv.createdAt}</span>
                          <span>Due: {inv.dueDate}</span>
                        </div>
                        <span className={`inline-block text-[9px] py-0.5 px-2 rounded-full font-bold uppercase ${
                          inv.status === "OVERDUE" ? "bg-red-500/10 text-red-500" : "bg-yellow-500/10 text-yellow-600 dark:text-yellow-500"
                        }`}>
                          {inv.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                        <span className="text-base font-black">${inv.amount.toLocaleString()}</span>
                        <button
                          onClick={() => handlePayInvoice(inv.id)}
                          disabled={payingInvoiceId === inv.id}
                          className="py-2 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
                        >
                          {payingInvoiceId === inv.id ? (
                            <span className="h-3 w-3 border-2 border-neutral-400 border-t-white dark:border-t-black animate-spin rounded-full" />
                          ) : (
                            <>
                              <span>Pay</span>
                              <CreditCard size={12} />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-xs text-neutral-500 flex flex-col items-center gap-2">
                    <CheckCircle className="text-green-500" size={24} />
                    <span>All invoices paid! Your account is in good standing.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Paid Invoices Archive */}
            <div className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-neutral-200 dark:border-neutral-900">
                <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450">Billing History</h3>
                <span className="text-[10px] py-0.5 px-2 bg-green-500/10 text-green-500 rounded-full font-bold">Paid Archive</span>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                {paidInvoices.length > 0 ? (
                  paidInvoices.map((inv) => (
                    <div
                      key={inv.id}
                      className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-transparent flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <span className="font-mono font-bold text-xs block">{inv.invoiceNumber}</span>
                        <div className="text-[10px] text-neutral-400 space-x-3">
                          <span>Issued: {inv.createdAt}</span>
                          <span>Paid On: {inv.dueDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-sm font-bold">${inv.amount.toLocaleString()}</span>
                        <button
                          onClick={() => handleDownloadPDF(inv)}
                          className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 transition-colors cursor-pointer"
                          title="Download Receipt PDF"
                        >
                          <Download size={14} />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-xs text-neutral-500 flex flex-col items-center gap-2">
                    <AlertCircle className="text-neutral-400" size={24} />
                    <span>No previous invoices recorded</span>
                  </div>
                )}
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
