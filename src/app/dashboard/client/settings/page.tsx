"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import type { Session } from "next-auth";
import { useRouter } from "next/navigation";
import { User, Briefcase, Lock, CheckCircle } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb } from "@/lib/mockData";

export default function ClientSettingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  if (status === "loading" || !session?.user?.id) {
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
        <TopNavbar title="Profile Settings" />
        <SettingsContent key={session.user.id} session={session} />
      </div>
    </div>
  );
}

function SettingsContent({ session }: { session: Session }) {
  const client = mockDb.clients.find((c) => c.userId === session.user.id);

  const [name, setName] = useState(session.user.name || "");
  const [email, setEmail] = useState(session.user.email || "");
  const [company, setCompany] = useState(client?.company || "");
  const [phone, setPhone] = useState(client?.phone || "");
  const [address, setAddress] = useState(client?.address || "");
  const [industry, setIndustry] = useState(client?.industry || "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingCompany, setSavingCompany] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);

    setTimeout(() => {
      setSavingProfile(false);
      setSuccessMsg("Profile details updated successfully!");

      const user = mockDb.users.find((u) => u.id === session.user.id);
      if (user) user.name = name;

      setTimeout(() => setSuccessMsg(null), 4000);
    }, 1000);
  };

  const handleCompanySave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCompany(true);

    setTimeout(() => {
      setSavingCompany(false);
      setSuccessMsg("Company details updated successfully!");

      const clientRecord = mockDb.clients.find((c) => c.userId === session.user.id);
      if (clientRecord) {
        clientRecord.company = company;
        clientRecord.phone = phone;
        clientRecord.address = address;
        clientRecord.industry = industry;
      }

      setTimeout(() => setSuccessMsg(null), 4000);
    }, 1000);
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPassword(true);
    setTimeout(() => {
      setSavingPassword(false);
      setSuccessMsg("Password credentials updated successfully!");
      setOldPassword("");
      setNewPassword("");
      setTimeout(() => setSuccessMsg(null), 4000);
    }, 1000);
  };

  return (
    <main className="p-8 max-w-4xl mx-auto space-y-8">
      {successMsg && (
        <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-xs flex items-center gap-2">
          <CheckCircle size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450 flex items-center gap-2">
            <User size={16} /> User Details
          </h3>

          <form onSubmit={handleProfileSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full py-2 px-3 rounded-lg border border-neutral-350 dark:border-neutral-850 bg-transparent text-xs focus:outline-none text-neutral-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Email Address</label>
              <input
                type="email"
                required
                disabled
                value={email}
                className="w-full py-2 px-3 rounded-lg border border-neutral-200 dark:border-neutral-900 bg-neutral-100/50 dark:bg-neutral-900/50 text-xs text-neutral-450 dark:text-neutral-500"
              />
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="py-2.5 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
            >
              {savingProfile ? "Saving..." : "Save Details"}
            </button>
          </form>
        </div>

        <div className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450 flex items-center gap-2">
            <Briefcase size={16} /> Company Details
          </h3>

          <form onSubmit={handleCompanySave} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Company Name</label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full py-2 px-3 rounded-lg border border-neutral-350 dark:border-neutral-850 bg-transparent text-xs focus:outline-none text-neutral-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="w-full py-2 px-3 rounded-lg border border-neutral-350 dark:border-neutral-850 bg-transparent text-xs focus:outline-none text-neutral-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Industry</label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="SaaS / Tech"
                  className="w-full py-2 px-3 rounded-lg border border-neutral-350 dark:border-neutral-850 bg-transparent text-xs focus:outline-none text-neutral-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">HQ Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="San Francisco, CA"
                  className="w-full py-2 px-3 rounded-lg border border-neutral-350 dark:border-neutral-850 bg-transparent text-xs focus:outline-none text-neutral-900 dark:text-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingCompany}
              className="py-2.5 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
            >
              {savingCompany ? "Saving..." : "Save Company"}
            </button>
          </form>
        </div>

        <div className="p-6 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm space-y-4 md:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-450 flex items-center gap-2">
            <Lock size={16} /> Password Credentials
          </h3>

          <form onSubmit={handlePasswordSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Old Password</label>
              <input
                type="password"
                required
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full py-2 px-3 rounded-lg border border-neutral-355 dark:border-neutral-855 bg-transparent text-xs focus:outline-none text-neutral-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">New Password</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full py-2 px-3 rounded-lg border border-neutral-355 dark:border-neutral-855 bg-transparent text-xs focus:outline-none text-neutral-900 dark:text-white"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                disabled={savingPassword || !oldPassword || !newPassword}
                className="py-2.5 px-5 rounded-xl bg-black text-white dark:bg-white dark:text-black font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
              >
                {savingPassword ? "Updating..." : "Update Password"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
