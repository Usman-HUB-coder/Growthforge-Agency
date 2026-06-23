"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  LayoutDashboard,
  FolderKanban,
  Receipt,
  MessageSquare,
  Settings,
  TrendingUp,
  Kanban,
  Users,
  FileText,
  LogOut,
  ChevronLeft,
  BookOpen
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  role: "ADMIN" | "CLIENT" | "TEAM";
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const clientLinks = [
    { name: "Overview", href: "/dashboard/client", icon: LayoutDashboard },
    { name: "My Projects", href: "/dashboard/client/projects", icon: FolderKanban },
    { name: "Billing & Invoices", href: "/dashboard/client/billing", icon: Receipt },
    { name: "Chat Support", href: "/dashboard/client/chat", icon: MessageSquare },
    { name: "Campaign Reports", href: "/dashboard/client/reports", icon: FileText },
    { name: "Settings", href: "/dashboard/client/settings", icon: Settings },
  ];

  const adminLinks = [
    { name: "Analytics", href: "/dashboard/admin", icon: TrendingUp },
    { name: "Leads CRM", href: "/dashboard/admin/leads", icon: Kanban },
    { name: "Client Management", href: "/dashboard/admin/clients", icon: Users },
    { name: "Project Hub", href: "/dashboard/admin/projects", icon: FolderKanban },
    { name: "Invoices & Billing", href: "/dashboard/admin/invoices", icon: Receipt },
    { name: "Blog Manager", href: "/dashboard/admin/blog", icon: BookOpen },
  ];

  const links = role === "CLIENT" ? clientLinks : adminLinks;

  return (
    <aside className="w-64 border-r border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 flex flex-col justify-between h-screen sticky top-0 shrink-0 z-20 transition-colors duration-300">
      {/* Top Brand */}
      <div>
        <div className="p-6 border-b border-neutral-200 dark:border-neutral-900">
          <Link href="/" className="flex items-center space-x-2">
            <span className="h-8 w-8 rounded-lg bg-black dark:bg-white flex items-center justify-center font-bold text-white dark:text-black text-lg">
              G
            </span>
            <span className="font-bold text-lg tracking-tight text-neutral-900 dark:text-white">
              GrowthForge
            </span>
          </Link>
          <div className="mt-4 py-1.5 px-3 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/50 dark:border-neutral-800/50 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
              {role === "ADMIN" ? "Admin Room" : role === "TEAM" ? "Team Desk" : "Client Portal"}
            </span>
            <span className="h-2 w-2 rounded-full bg-green-500" />
          </div>
        </div>

        {/* Links Grid */}
        <nav className="p-4 space-y-1.5">
          {links.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center space-x-3 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all",
                  isActive
                    ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-sm"
                    : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900/40"
                )}
              >
                <Icon size={16} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile and Signout */}
      <div className="p-4 border-t border-neutral-200 dark:border-neutral-900 space-y-3">
        <div className="flex items-center space-x-3 px-3 py-1">
          <div className="h-8 w-8 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center font-bold text-xs uppercase overflow-hidden">
            {session?.user?.image ? (
              <img src={session.user.image} alt={session.user.name || "Avatar"} className="h-full w-full object-cover" />
            ) : (
              session?.user?.name?.[0] || "U"
            )}
          </div>
          <div className="truncate max-w-[130px]">
            <span className="text-xs font-bold block truncate">{session?.user?.name || "User"}</span>
            <span className="text-[10px] text-neutral-400 block truncate">{session?.user?.email}</span>
          </div>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="w-full flex items-center space-x-3 py-2 px-4 rounded-xl text-xs font-semibold text-neutral-500 hover:text-red-500 hover:bg-red-500/5 dark:hover:bg-red-500/10 transition-all cursor-pointer"
        >
          <LogOut size={16} />
          <span>Exit Portal</span>
        </button>
      </div>
    </aside>
  );
}
