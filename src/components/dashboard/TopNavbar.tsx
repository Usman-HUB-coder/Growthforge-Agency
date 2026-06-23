"use client";

import React, { useMemo, useState } from "react";
import { Bell, Sun, Moon, Check, ShieldAlert } from "lucide-react";
import { useSession } from "next-auth/react";
import { useTheme } from "../Providers";
import { motion, AnimatePresence } from "framer-motion";
import { mockDb } from "@/lib/mockData";

interface TopNavbarProps {
  title: string;
}

export default function TopNavbar({ title }: TopNavbarProps) {
  const { data: session } = useSession();
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationsVersion, setNotificationsVersion] = useState(0);

  const notifications = useMemo(() => {
    if (!session?.user?.id) return [];
    return mockDb.getNotifications(session.user.id);
  }, [session, notificationsVersion]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleMarkRead = () => {
    if (session?.user?.id) {
      mockDb.markNotificationsRead(session.user.id);
      setNotificationsVersion((version) => version + 1);
    }
  };

  return (
    <header className="h-16 border-b border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 flex items-center justify-between px-8 sticky top-0 z-10 transition-colors duration-300">
      {/* Title */}
      <div>
        <h1 className="text-sm font-bold tracking-tight text-neutral-800 dark:text-neutral-200 uppercase font-mono">
          {title}
        </h1>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-4">
        {/* Theme Controller */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 transition-colors cursor-pointer"
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              if (!showNotifications) handleMarkRead();
            }}
            className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-500 transition-colors relative cursor-pointer"
          >
            <Bell size={15} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
            )}
          </button>

          {/* Notifications Dropdown Drawer */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-3 w-80 rounded-2xl glass shadow-2xl border border-neutral-200 dark:border-neutral-800 p-4 space-y-3"
              >
                <div className="flex justify-between items-center pb-2 border-b border-neutral-200 dark:border-neutral-900">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="text-[9px] bg-neutral-900 text-white dark:bg-white dark:text-black py-0.5 px-2 rounded-full font-bold">
                      {unreadCount} New
                    </span>
                  )}
                </div>

                <div className="max-h-60 overflow-y-auto space-y-2.5">
                  {notifications.length > 0 ? (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-2.5 rounded-lg border text-xs leading-normal flex items-start gap-2.5 ${
                          notif.isRead
                            ? "border-transparent bg-transparent opacity-60"
                            : "border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/30"
                        }`}
                      >
                        <div className="mt-0.5 shrink-0">
                          {notif.type === "INVOICE" ? (
                            <span className="h-2 w-2 rounded-full bg-yellow-500 block" />
                          ) : notif.type === "PROJECT" ? (
                            <span className="h-2 w-2 rounded-full bg-blue-500 block" />
                          ) : (
                            <span className="h-2 w-2 rounded-full bg-green-500 block" />
                          )}
                        </div>
                        <p className="text-neutral-700 dark:text-neutral-350">{notif.content}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 text-[10px] text-neutral-500">
                      No notifications yet
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
