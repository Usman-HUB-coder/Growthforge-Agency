"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FolderKanban, Plus, CheckCircle2, Award, Calendar, Layers, UserPlus, FileCheck } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb, MockProject, MockClient, MockUser } from "@/lib/mockData";

export default function AdminProjectsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [projects, setProjects] = useState<MockProject[]>(() => mockDb.getProjects());
  const [clients, setClients] = useState<MockClient[]>(() => [...mockDb.clients]);
  const [teamMembers, setTeamMembers] = useState<MockUser[]>(() =>
    mockDb.users.filter((u) => u.role === "TEAM" || u.role === "ADMIN")
  );

  // Project creator states
  const [showAddProject, setShowAddProject] = useState(false);
  const [projName, setProjName] = useState("");
  const [projDesc, setProjDesc] = useState("");
  const [selectedClient, setSelectedClient] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [creatingProj, setCreatingProj] = useState(false);

  // Task creator states
  const [activeProjId, setActiveProjId] = useState<string | null>(null);
  const [showAddTask, setShowAddTask] = useState(false);
  const [taskName, setTaskName] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskPriority, setTaskPriority] = useState("MEDIUM");
  const [taskAssignee, setTaskAssignee] = useState("");
  const [creatingTask, setCreatingTask] = useState(false);

  const loadDetails = () => {
    setProjects(mockDb.getProjects());
    setClients([...mockDb.clients]);
    setTeamMembers(mockDb.users.filter((u) => u.role === "TEAM" || u.role === "ADMIN"));
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    } else if (session && session.user.role !== "ADMIN" && session.user.role !== "TEAM") {
      router.push("/dashboard/client");
    }
  }, [status, session, router]);

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName || !selectedClient) return;

    setCreatingProj(true);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: projName,
          description: projDesc,
          clientId: selectedClient,
          startDate,
          endDate
        })
      });

      if (res.ok) {
        setProjName("");
        setProjDesc("");
        setSelectedClient("");
        setStartDate("");
        setEndDate("");
        setShowAddProject(false);
        loadDetails();
      }
    } catch (error) {
      console.error("Error creating project", error);
    } finally {
      setCreatingProj(false);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName || !activeProjId) return;

    setCreatingTask(true);
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: taskName,
          description: taskDesc,
          priority: taskPriority,
          projectId: activeProjId,
          assigneeId: taskAssignee || null
        })
      });

      if (res.ok) {
        setTaskName("");
        setTaskDesc("");
        setTaskPriority("MEDIUM");
        setTaskAssignee("");
        setShowAddTask(false);
        loadDetails();
      }
    } catch (error) {
      console.error("Error creating task", error);
    } finally {
      setCreatingTask(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
        <span className="h-6 w-6 border-2 border-neutral-400 border-t-white animate-spin rounded-full" />
      </div>
    );
  }

  const activeProjectDetails = projects.find((p) => p.id === activeProjId);

  return (
    <div className="flex bg-neutral-50 dark:bg-neutral-950 min-h-screen transition-colors duration-300">
      <Sidebar role="ADMIN" />
      
      <div className="flex-1 overflow-x-hidden">
        <TopNavbar title="Operations Hub" />
        
        <main className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Action Header */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-extrabold uppercase tracking-tight">Active Campaigns & Tasks</h2>
              <p className="text-xs text-neutral-550 dark:text-neutral-450">Provision campaigns, add deliverables checklists, and coordinate tasks with team leads.</p>
            </div>
            <button
              onClick={() => setShowAddProject(!showAddProject)}
              className="py-2.5 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-semibold flex items-center gap-1.5 shadow hover:opacity-90 transition-all cursor-pointer"
            >
              <Plus size={14} />
              <span>Launch Project</span>
            </button>
          </div>

          {/* Project Creator Form */}
          {showAddProject && (
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/30 backdrop-blur text-xs">
              <form onSubmit={handleAddProject} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Project Name</label>
                  <input
                    type="text"
                    required
                    value={projName}
                    onChange={(e) => setProjName(e.target.value)}
                    placeholder="Q3 Content Blueprint"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Assign Client Account</label>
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
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-xs focus:outline-none text-neutral-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Target End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-xs focus:outline-none text-neutral-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Campaign Description</label>
                  <input
                    type="text"
                    value={projDesc}
                    onChange={(e) => setProjDesc(e.target.value)}
                    placeholder="Brief description of project milestones..."
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                  />
                </div>
                <div className="flex items-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddProject(false)}
                    className="py-2 px-4 border border-neutral-300 dark:border-neutral-800 rounded-lg text-neutral-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creatingProj}
                    className="py-2 px-5 bg-black text-white dark:bg-white dark:text-black rounded-lg font-bold hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer animate-pulse"
                  >
                    {creatingProj ? "Saving..." : "Deploy"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Project Hub layouts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Projects list (Col span 5) */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-450">Active Projects</h3>
              <div className="space-y-4">
                {projects.map((proj) => {
                  const client = clients.find((c) => c.id === proj.clientId);
                  return (
                    <button
                      key={proj.id}
                      onClick={() => {
                        setActiveProjId(proj.id);
                        setShowAddTask(false);
                      }}
                      className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                        activeProjId === proj.id
                          ? "border-black dark:border-white bg-white dark:bg-neutral-900 shadow-md"
                          : "border-neutral-250 dark:border-neutral-900 bg-transparent opacity-65 hover:opacity-100"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] uppercase font-bold text-neutral-500 tracking-wider">Client: {client?.company}</span>
                        <span className="py-0.5 px-2 bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-full text-[8px] font-black uppercase text-neutral-600 dark:text-neutral-450">
                          {proj.status}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold mt-2 truncate">{proj.name}</h4>
                      
                      <div className="flex justify-between items-center mt-6 text-[10px] font-mono">
                        <span className="text-neutral-400">Progress</span>
                        <span className="font-extrabold">{proj.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-neutral-250 dark:bg-neutral-850 rounded-full overflow-hidden mt-1">
                        <div className="h-full bg-black dark:bg-white rounded-full" style={{ width: `${proj.progress}%` }} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Project detailed tasks (Col span 7) */}
            <div className="lg:col-span-7 space-y-6">
              {activeProjectDetails ? (
                <div className="p-6 rounded-3xl border border-neutral-250 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-6">
                  
                  {/* Detailed Title */}
                  <div className="flex justify-between items-start pb-4 border-b border-neutral-200 dark:border-neutral-900">
                    <div>
                      <h4 className="text-xs font-bold text-neutral-400 uppercase font-mono">Campaign Management</h4>
                      <h3 className="text-lg font-black mt-1">{activeProjectDetails.name}</h3>
                    </div>
                    <button
                      onClick={() => setShowAddTask(!showAddTask)}
                      className="py-1.5 px-3 rounded-lg bg-black text-white dark:bg-white dark:text-black text-[10px] font-bold shadow flex items-center gap-1 cursor-pointer"
                    >
                      <Plus size={12} /> Add Task
                    </button>
                  </div>

                  {/* Task builder overlay */}
                  {showAddTask && (
                    <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-850 bg-neutral-50 dark:bg-neutral-950 text-xs">
                      <form onSubmit={handleAddTask} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[9px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Task Title</label>
                            <input
                              type="text"
                              required
                              value={taskName}
                              onChange={(e) => setTaskName(e.target.value)}
                              placeholder="E.g. Setup SSL Certs"
                              className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Assignee</label>
                            <select
                              value={taskAssignee}
                              onChange={(e) => setTaskAssignee(e.target.value)}
                              className="w-full py-2.5 px-3 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs focus:outline-none text-neutral-900 dark:text-white"
                            >
                              <option value="">Select Assignee...</option>
                              {teamMembers.map((t) => (
                                <option key={t.id} value={t.id}>{t.name} ({t.role})</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Priority</label>
                          <select
                            value={taskPriority}
                            onChange={(e) => setTaskPriority(e.target.value)}
                            className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs focus:outline-none text-neutral-900 dark:text-white"
                          >
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Description</label>
                          <input
                            type="text"
                            value={taskDesc}
                            onChange={(e) => setTaskDesc(e.target.value)}
                            placeholder="More details about execution..."
                            className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                          />
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setShowAddTask(false)}
                            className="py-1.5 px-3 border border-neutral-300 dark:border-neutral-800 rounded-lg text-neutral-500"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={creatingTask}
                            className="py-1.5 px-4 bg-black text-white dark:bg-white dark:text-black rounded-lg font-bold"
                          >
                            {creatingTask ? "Adding..." : "Add"}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  {/* Tasks List */}
                  <div className="space-y-3">
                    <h5 className="text-[10px] uppercase font-bold text-neutral-450">Active Deliverable Items</h5>
                    <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                      {activeProjectDetails.tasks.map((task) => {
                        const assignee = teamMembers.find(t => t.id === task.assigneeId);
                        return (
                          <div
                            key={task.id}
                            className="p-3 rounded-xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-950/20 text-xs flex items-center justify-between gap-4"
                          >
                            <div>
                              <span className={`font-semibold block ${task.status === "DONE" ? "text-neutral-400 line-through" : ""}`}>{task.name}</span>
                              <span className="text-[10px] text-neutral-500 block truncate max-w-sm mt-0.5">{task.description || "No details provided"}</span>
                              <div className="flex items-center gap-3 mt-2">
                                <span className={`text-[8px] py-0.5 px-2 rounded-full font-black uppercase ${
                                  task.priority === "HIGH" ? "bg-red-500/10 text-red-500" : "bg-neutral-200 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400"
                                }`}>
                                  {task.priority}
                                </span>
                                <span className="text-[9px] text-neutral-450">Assignee: {assignee?.name || "Unassigned"}</span>
                              </div>
                            </div>
                            <span className={`py-1 px-2.5 rounded-full font-bold text-[9px] uppercase ${
                              task.status === "DONE" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                            }`}>
                              {task.status}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="text-center py-24 border border-dashed border-neutral-250 dark:border-neutral-800 rounded-3xl">
                  <Layers size={32} className="mx-auto text-neutral-400 mb-4" />
                  <h3 className="text-xs font-bold">Select a Campaign</h3>
                  <p className="text-[10px] text-neutral-500 mt-2">Pick an active project on the left list to review detailed checkmarks and task logs.</p>
                </div>
              )}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
