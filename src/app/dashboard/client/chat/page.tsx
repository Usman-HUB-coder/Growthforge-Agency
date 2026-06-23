"use client";

import React, { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Send, User as UserIcon, ShieldCheck, HelpCircle } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { MockMessage } from "@/lib/mockData";

function reloadMessages(setMessages: React.Dispatch<React.SetStateAction<MockMessage[]>>) {
  fetch("/api/messages")
    .then((res) => (res.ok ? res.json() : []))
    .then((data: MockMessage[]) => setMessages(data))
    .catch((error) => console.error("Error loading chat messages", error));
}

export default function ClientChatPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [messages, setMessages] = useState<MockMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (!session?.user?.id) return;

    let cancelled = false;

    const loadMessages = () => {
      fetch("/api/messages")
        .then((res) => (res.ok ? res.json() : []))
        .then((data: MockMessage[]) => {
          if (!cancelled) setMessages(data);
        })
        .catch((error) => console.error("Error loading chat messages", error));
    };

    loadMessages();
    const interval = setInterval(loadMessages, 5000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [session]);

  // Scroll to bottom on updates
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !session?.user?.id) return;

    setSending(true);
    const textToSend = input;
    setInput("");

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          receiverId: "usr-admin-1", // Send to Admin Alex
          content: textToSend
        })
      });

      if (res.ok) {
        reloadMessages(setMessages);
      }
    } catch (error) {
      console.error("Error sending message", error);
    } finally {
      setSending(false);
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
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <TopNavbar title="Live Campaign Chat" />
        
        <main className="flex-1 flex flex-col p-8 max-w-5xl mx-auto w-full h-[calc(100vh-64px)] overflow-hidden">
          
          <div className="flex-1 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm flex flex-col overflow-hidden">
            
            {/* Active Header */}
            <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/20 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider">Campaign Desk</h3>
                  <p className="text-[10px] text-neutral-400">Alex Forge (Lead Strategist) & Sarah Chen</p>
                </div>
              </div>
              <span className="text-[10px] text-neutral-400 flex items-center gap-1">
                <ShieldCheck size={14} className="text-green-500" /> Secure Encryption
              </span>
            </div>

            {/* Chat Body */}
            <div
              ref={scrollRef}
              className="flex-1 p-6 overflow-y-auto space-y-4 bg-neutral-50/10 dark:bg-neutral-950/20"
            >
              {messages.length > 0 ? (
                messages.map((msg) => {
                  const isUser = msg.senderId === session?.user?.id;
                  return (
                    <div key={msg.id} className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
                      <div className="h-8 w-8 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center font-bold text-xs uppercase overflow-hidden shrink-0 mt-0.5">
                        {isUser ? (
                          session?.user?.name?.[0] || <UserIcon size={14} />
                        ) : (
                          "A"
                        )}
                      </div>
                      <div className="space-y-1 max-w-[70%]">
                        <div
                          className={`rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-sm ${
                            isUser
                              ? "bg-neutral-950 text-white dark:bg-white dark:text-black rounded-tr-none"
                              : "bg-white text-neutral-800 dark:bg-neutral-900 dark:text-neutral-250 border border-neutral-200/50 dark:border-neutral-800/50 rounded-tl-none"
                          }`}
                        >
                          {msg.content}
                        </div>
                        <span className={`text-[8px] text-neutral-400 font-mono block ${isUser ? "text-right" : "text-left"}`}>
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-24 text-xs text-neutral-550 flex flex-col items-center gap-2">
                  <HelpCircle size={28} className="text-neutral-450" />
                  <span>No message history. Write a question below to start conversation!</span>
                </div>
              )}
            </div>

            {/* Chat Input form */}
            <form onSubmit={handleSend} className="p-4 border-t border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/50 flex items-center gap-3">
              <input
                type="text"
                placeholder="Type your message about campaign details..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 py-3 px-4 rounded-xl border border-neutral-300 dark:border-neutral-850 bg-neutral-50 dark:bg-neutral-950 text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white text-neutral-900 dark:text-white"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="h-10 w-10 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer shrink-0"
              >
                <Send size={15} />
              </button>
            </form>

          </div>
          
        </main>
      </div>
    </div>
  );
}
