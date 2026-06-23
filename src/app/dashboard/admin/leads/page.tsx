"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Kanban, ArrowLeft, ArrowRight, Plus, Trash, Check, UserPlus, HelpCircle } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb, MockLead } from "@/lib/mockData";

const columns: { label: string; id: MockLead["status"] }[] = [
  { label: "New Inquiries", id: "NEW" },
  { label: "Contacted", id: "CONTACTED" },
  { label: "Proposal Sent", id: "PROPOSAL" },
  { label: "Won", id: "WON" },
  { label: "Lost", id: "LOST" },
];

export default function AdminLeadsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [leads, setLeads] = useState<MockLead[]>([]);
  
  // Create Lead Form States
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchLeads = async () => {
    try {
      const res = await fetch("/api/leads");
      if (res.ok) {
        const data = await res.json();
        setLeads(data);
      }
    } catch (error) {
      console.error("Error loading leads", error);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    } else if (session && session.user.role !== "ADMIN" && session.user.role !== "TEAM") {
      router.push("/dashboard/client");
    }
  }, [status, session, router]);

  useEffect(() => {
    if (!session) return;

    let cancelled = false;

    fetch("/api/leads")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: MockLead[]) => {
        if (!cancelled) setLeads(data);
      })
      .catch((error) => console.error("Error loading leads", error));

    return () => {
      cancelled = true;
    };
  }, [session]);

  const handleMoveStatus = async (leadId: string, currentStatus: MockLead["status"], direction: "left" | "right") => {
    const currentIndex = columns.findIndex((c) => c.id === currentStatus);
    let newIndex = currentIndex;
    
    if (direction === "left" && currentIndex > 0) newIndex--;
    if (direction === "right" && currentIndex < columns.length - 1) newIndex++;

    if (newIndex === currentIndex) return;
    const nextStatus = columns[newIndex].id;

    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: leadId,
          status: nextStatus
        })
      });

      if (res.ok) {
        fetchLeads();
      }
    } catch (error) {
      console.error("Error moving lead", error);
    }
  };

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          value: Number(value) || 0,
          message,
          source: "Manual Admin Add"
        })
      });

      if (res.ok) {
        setName("");
        setEmail("");
        setCompany("");
        setValue("");
        setMessage("");
        setShowAddForm(false);
        fetchLeads();
      }
    } catch (error) {
      console.error("Error saving manual lead", error);
    } finally {
      setSubmitting(false);
    }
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
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <TopNavbar title="CRM Lead Board" />
        
        <main className="flex-1 p-8 space-y-6 overflow-hidden flex flex-col">
          {/* Action Header */}
          <div className="flex justify-between items-center shrink-0">
            <div>
              <h2 className="text-base font-extrabold uppercase tracking-tight">Lead Pipelines</h2>
              <p className="text-xs text-neutral-500">Add prospects, check proposals, and transition deals to trigger automatic onboarding.</p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="py-2.5 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-semibold flex items-center gap-1.5 shadow hover:opacity-90 transition-all cursor-pointer"
            >
              <Plus size={14} />
              <span>Add Lead</span>
            </button>
          </div>

          {/* Manual Add Lead Overlay Panel */}
          {showAddForm && (
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/30 backdrop-blur shrink-0 text-xs">
              <form onSubmit={handleAddLead} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Elon Musk"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elon@tesla.com"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Company</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="SpaceX"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Estimated Value ($)</label>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="4500"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Requirements Note</label>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Needs dedicated web development and landing overhaul..."
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div className="flex items-end gap-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2 px-3 bg-neutral-950 text-white dark:bg-white dark:text-black rounded-lg font-bold text-center text-xs hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
                  >
                    {submitting ? "Saving..." : "Save Lead"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="py-2 px-3 border border-neutral-300 dark:border-neutral-800 rounded-lg text-neutral-500 text-center text-xs cursor-pointer hover:bg-neutral-105"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Kanban Board Container */}
          <div className="flex-1 overflow-x-auto overflow-y-hidden flex gap-6 pb-4 pt-2 select-none h-[calc(100vh-180px)]">
            {columns.map((column) => {
              const colLeads = leads.filter((l) => l.status === column.id);
              return (
                <div
                  key={column.id}
                  className="w-72 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white/50 dark:bg-neutral-950/30 flex flex-col h-full shrink-0 overflow-hidden"
                >
                  {/* Column Header */}
                  <div className="px-4 py-3 bg-neutral-100/60 dark:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-900 flex justify-between items-center shrink-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">{column.label}</span>
                    <span className="text-[10px] py-0.5 px-2 bg-neutral-200 dark:bg-neutral-800 rounded-full font-bold">
                      {colLeads.length}
                    </span>
                  </div>

                  {/* Column Cards List */}
                  <div className="flex-1 p-3 overflow-y-auto space-y-3">
                    {colLeads.length > 0 ? (
                      colLeads.map((lead) => (
                        <div
                          key={lead.id}
                          className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900 text-xs space-y-3 shadow-sm hover:shadow-md transition-shadow relative"
                        >
                          <div>
                            <span className="font-bold block text-neutral-800 dark:text-neutral-200 truncate">{lead.name}</span>
                            <span className="text-[10px] text-neutral-400 block truncate">{lead.company || "Individual"}</span>
                            <span className="text-[9px] text-neutral-500 font-mono block mt-1">Value: ${lead.value.toLocaleString()}</span>
                          </div>

                          {lead.message && (
                            <p className="text-[10px] text-neutral-500 leading-relaxed line-clamp-2 italic">
                              &ldquo;{lead.message}&rdquo;
                            </p>
                          )}

                          {/* Control arrows to move status */}
                          <div className="flex justify-between items-center pt-2 border-t border-neutral-100 dark:border-neutral-900">
                            <button
                              onClick={() => handleMoveStatus(lead.id, lead.status, "left")}
                              disabled={column.id === "NEW"}
                              className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-450 disabled:opacity-30 cursor-pointer"
                              title="Move back"
                            >
                              <ArrowLeft size={13} />
                            </button>
                            <span className="text-[8px] text-neutral-450 font-mono uppercase">
                              {column.id === "WON" ? "ONBOARDED" : "SHIFT"}
                            </span>
                            <button
                              onClick={() => handleMoveStatus(lead.id, lead.status, "right")}
                              disabled={column.id === "LOST"}
                              className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-450 disabled:opacity-30 cursor-pointer"
                              title="Move forward"
                            >
                              <ArrowRight size={13} />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 text-[10px] text-neutral-500">
                        No leads in this stage
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </main>
      </div>
    </div>
  );
}
