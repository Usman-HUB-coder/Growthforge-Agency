"use client";

import React, { useEffect, useMemo } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FileText, Download, ShieldCheck, Eye, HelpCircle } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb } from "@/lib/mockData";

const mockReports = [
  { id: "rep-1", name: "Q2 SEO Technical Audit.pdf", size: "3.4 MB", type: "Technical Audit", date: "2026-05-15" },
  { id: "rep-2", name: "Keyword Strategy Map - Q2.xlsx", size: "1.2 MB", type: "Keyword Map", date: "2026-05-20" },
  { id: "rep-3", name: "PPC Conversion Attribution Audit.pdf", size: "2.1 MB", type: "PPC Audit", date: "2026-06-01" },
  { id: "rep-4", name: "Competitor Backlink Analysis.pdf", size: "4.8 MB", type: "Competitor Analysis", date: "2026-06-05" },
];

export default function ClientReportsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const hasCampaign = useMemo(() => {
    if (!session?.user?.id) return false;

    const client = mockDb.clients.find((c) => c.userId === session.user.id);
    if (!client) return false;

    return mockDb.getProjects(client.id).length > 0;
  }, [session]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  const handleDownloadSimulation = (fileName: string) => {
    alert(`Starting download simulation for: ${fileName}`);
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
      <Sidebar role="CLIENT" />
      
      <div className="flex-1 overflow-x-hidden">
        <TopNavbar title="Campaign Deliverables" />
        
        <main className="p-8 max-w-5xl mx-auto space-y-8">
          
          <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/30 backdrop-blur shadow-sm">
            <h2 className="text-base font-bold">Secure Document Storage</h2>
            <p className="text-xs text-neutral-500 mt-1">
              Access all audits, strategy sheets, and marketing materials uploaded by your campaign team.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-neutral-200 dark:border-neutral-900">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450">Deliverable Reports</h3>
              <span className="text-[10px] text-neutral-500 font-bold">{mockReports.length} Files</span>
            </div>

            <div className="space-y-3">
              {hasCampaign ? (
                mockReports.map((report) => (
                  <div
                    key={report.id}
                    className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/30 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap hover:border-black dark:hover:border-white transition-colors"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="p-2.5 rounded-lg bg-neutral-200 dark:bg-neutral-900 text-neutral-500 flex items-center justify-center shrink-0">
                        <FileText size={18} />
                      </div>
                      <div>
                        <span className="text-xs font-bold block">{report.name}</span>
                        <div className="text-[10px] text-neutral-500 space-x-3 mt-0.5">
                          <span>{report.type}</span>
                          <span>•</span>
                          <span>{report.size}</span>
                          <span>•</span>
                          <span>Uploaded: {report.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDownloadSimulation(report.name)}
                        className="py-2 px-3.5 rounded-xl border border-neutral-350 dark:border-neutral-800 text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Eye size={12} />
                        <span>View</span>
                      </button>
                      <button
                        onClick={() => handleDownloadSimulation(report.name)}
                        className="p-2.5 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
                        title="Download file"
                      >
                        <Download size={14} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-xs text-neutral-550 flex flex-col items-center gap-2">
                  <HelpCircle size={28} className="text-neutral-450" />
                  <span>No report archives compiled yet. Your campaign is in initial setup.</span>
                </div>
              )}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
