"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FolderKanban, CheckSquare, Square, Calendar, Plus, Info, Award } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb, MockProject, MockTask } from "@/lib/mockData";

export default function ClientProjectsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const projects = useMemo(() => {
    if (!session?.user?.id) return [];

    const client = mockDb.clients.find((c) => c.userId === session.user.id);
    return client ? mockDb.getProjects(client.id) : [];
  }, [session, refreshKey]);

  const activeProject =
    projects.find((project) => project.id === selectedProjectId) ?? projects[0] ?? null;
  const tasks = activeProject?.tasks ?? [];

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  const handleToggleTask = async (task: MockTask) => {
    const nextStatus = task.status === "DONE" ? "TODO" : "DONE";

    // Optimistic Update locally
    try {
      const res = await fetch("/api/tasks", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: task.id,
          status: nextStatus
        })
      });

      if (res.ok) {
        setRefreshKey((key) => key + 1);
      }
    } catch (error) {
      console.error("Error updating task status", error);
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
      <Sidebar role="CLIENT" />
      
      <div className="flex-1 overflow-x-hidden">
        <TopNavbar title="Active Client Campaigns" />
        
        <main className="p-8 max-w-7xl mx-auto space-y-8">
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Projects List sidebar (Col span 4) */}
              <div className="lg:col-span-4 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-450">Your Campaigns</h3>
                <div className="space-y-3">
                  {projects.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedProjectId(p.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                        activeProject?.id === p.id
                          ? "border-black dark:border-white bg-white dark:bg-neutral-900 shadow-sm"
                          : "border-neutral-200 dark:border-neutral-900 bg-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <h4 className="text-xs font-bold truncate">{p.name}</h4>
                      <p className="text-[10px] text-neutral-500 mt-1 truncate">{p.description}</p>
                      
                      <div className="flex justify-between items-center mt-4 text-[10px] font-mono">
                        <span className="text-neutral-400">Progress</span>
                        <span className="font-bold">{p.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden mt-1.5">
                        <div className="h-full bg-black dark:bg-white rounded-full" style={{ width: `${p.progress}%` }} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Project Control panel (Col span 8) */}
              {activeProject && (
                <div className="lg:col-span-8 space-y-8">
                  {/* Summary Card */}
                  <div className="p-6 sm:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/30 backdrop-blur shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 font-mono">CAMPAIGN IN DETAIL</span>
                        <h2 className="text-2xl font-black mt-1">{activeProject.name}</h2>
                      </div>
                      <span className="py-1 px-3 bg-neutral-950 text-white dark:bg-white dark:text-black rounded-full text-[10px] font-bold uppercase tracking-wider">
                        {activeProject.status}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-4 leading-relaxed">
                      {activeProject.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-900 text-xs">
                      <div>
                        <span className="text-neutral-500 block">Start Date</span>
                        <span className="font-semibold flex items-center gap-1.5 mt-0.5"><Calendar size={13} /> {activeProject.startDate || "N/A"}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 block">End Date</span>
                        <span className="font-semibold flex items-center gap-1.5 mt-0.5"><Calendar size={13} /> {activeProject.endDate || "N/A"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Tasks Board & Milestones tabs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Tasks Checklist */}
                    <div className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-neutral-200 dark:border-neutral-900">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450">Tasks Checklist</h3>
                        <span className="text-[10px] text-neutral-500 font-bold">{tasks.length} Total</span>
                      </div>

                      <div className="space-y-3.5 max-h-96 overflow-y-auto pr-1">
                        {tasks.length > 0 ? (
                          tasks.map((task) => (
                            <button
                              key={task.id}
                              onClick={() => handleToggleTask(task)}
                              className="w-full flex items-start space-x-3 text-left p-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-900/40 transition-colors group cursor-pointer"
                            >
                              <div className="mt-0.5 shrink-0 text-neutral-400 group-hover:text-black dark:group-hover:text-white transition-colors">
                                {task.status === "DONE" ? (
                                  <CheckSquare size={16} className="text-neutral-900 dark:text-white" />
                                ) : (
                                  <Square size={16} />
                                )}
                              </div>
                              <div>
                                <span className={`text-xs font-semibold block ${task.status === "DONE" ? "text-neutral-400 line-through" : ""}`}>
                                  {task.name}
                                </span>
                                {task.description && (
                                  <p className="text-[10px] text-neutral-500 mt-0.5 leading-relaxed">{task.description}</p>
                                )}
                                <span className={`inline-block text-[9px] py-0.5 px-2 rounded-full font-bold uppercase mt-2 ${
                                  task.priority === "HIGH"
                                    ? "bg-red-500/10 text-red-500"
                                    : task.priority === "MEDIUM"
                                      ? "bg-yellow-500/10 text-yellow-600 dark:text-yellow-500"
                                      : "bg-green-500/10 text-green-500"
                                }`}>
                                  {task.priority}
                                </span>
                              </div>
                            </button>
                          ))
                        ) : (
                          <div className="text-center py-8 text-xs text-neutral-500">
                            No tasks configured for this phase
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Milestones list */}
                    <div className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-neutral-200 dark:border-neutral-900">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450">Project Milestones</h3>
                        <span className="text-[10px] text-neutral-500 font-bold">{activeProject.milestones.length} Total</span>
                      </div>

                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {activeProject.milestones.length > 0 ? (
                          activeProject.milestones.map((milestone) => (
                            <div key={milestone.id} className="flex items-start gap-3.5 border-b border-neutral-100 dark:border-neutral-900 pb-3 last:border-0 last:pb-0">
                              <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 flex items-center justify-center shrink-0">
                                <Award size={15} className={milestone.isCompleted ? "text-green-500" : "text-neutral-400"} />
                              </div>
                              <div>
                                <span className={`text-xs font-semibold block ${milestone.isCompleted ? "text-neutral-400 line-through" : ""}`}>
                                  {milestone.title}
                                </span>
                                {milestone.description && (
                                  <p className="text-[10px] text-neutral-500 mt-0.5 leading-relaxed">{milestone.description}</p>
                                )}
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-8 text-xs text-neutral-500">
                            No milestones listed yet
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="text-center py-24 border border-dashed border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-lg mx-auto">
              <FolderKanban size={32} className="mx-auto text-neutral-400 mb-4" />
              <h3 className="text-sm font-bold">No Campaigns Found</h3>
              <p className="text-xs text-neutral-500 mt-2">
                We have not configured an active marketing campaign for your profile yet. Please write to us in chat or book an audit call.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
