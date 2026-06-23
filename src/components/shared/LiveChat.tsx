"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { MessageSquare, X, Send, Bot, User as UserIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ApiMessage {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
}

interface Message {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
}

export default function LiveChat() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      content: "Hello! Welcome to GrowthForge. How can we help grow your business today?",
      senderId: "agent",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  // Load real chat if logged in
  useEffect(() => {
    if (!isOpen || !session) return;

    let cancelled = false;

    const loadMessages = () => {
      fetch("/api/messages")
        .then((res) => (res.ok ? res.json() : []))
        .then((data: ApiMessage[]) => {
          if (cancelled) return;
          const formatted = data.map((m) => ({
            id: m.id,
            content: m.content,
            senderId: m.senderId,
            createdAt: m.createdAt,
          }));
          if (formatted.length > 0) {
            setMessages(formatted);
          }
        })
        .catch((error) => console.error("Error loading chat messages", error));
    };

    loadMessages();
    const interval = setInterval(loadMessages, 6000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [isOpen, session]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: `usr-msg-${Math.floor(Math.random() * 1000)}`,
      content: input,
      senderId: session?.user?.id || "guest",
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    const userText = input;
    setInput("");

    if (session) {
      // Authenticated chat: POST to backend API
      try {
        await fetch("/api/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            receiverId: "usr-admin-1", // Send to Admin
            content: userText,
          }),
        });
        
        // Auto trigger reload in 1.5 seconds to pull simulated reply
        setTimeout(async () => {
          const res = await fetch("/api/messages");
          if (res.ok) {
            const data = await res.json();
            const formatted = data.map((m: ApiMessage) => ({
              id: m.id,
              content: m.content,
              senderId: m.senderId,
              createdAt: m.createdAt,
            }));
            setMessages(formatted);
          }
        }, 2000);
      } catch (error) {
        console.error("Error sending message", error);
      }
    } else {
      // Guest chat: Trigger simulated helper bot responses
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        let reply = "I would be happy to put you in touch with our team! Please head over to our Contact page to book a discovery call directly, or sign in to open a project ticket.";
        
        const textLower = userText.toLowerCase();
        if (textLower.includes("seo")) {
          reply = "Our SEO campaigns typically raise search traffic by 150%+ in the first 90 days. You can find detailed estimates on our Services page or calculate your plan cost on the Pricing page!";
        } else if (textLower.includes("pricing") || textLower.includes("cost") || textLower.includes("plan")) {
          reply = "We offer flexible plans starting at $1,200/mo (Starter) up to $4,500/mo. Check out our Pricing page to toggle monthly vs yearly discounts.";
        } else if (textLower.includes("portfolio") || textLower.includes("case") || textLower.includes("example")) {
          reply = "Absolutely! We have detailed before-and-after results for web design and marketing campaigns on our Portfolio page.";
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `reply-${Math.floor(Math.random() * 1000)}`,
            content: reply,
            senderId: "agent",
            createdAt: new Date().toISOString(),
          },
        ]);
      }, 1200);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="h-14 w-14 rounded-full bg-black text-white dark:bg-white dark:text-black shadow-2xl flex items-center justify-center cursor-pointer border border-neutral-200/20"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: -10, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="absolute bottom-16 right-0 w-80 sm:w-96 h-[480px] rounded-2xl glass shadow-2xl border border-neutral-200/50 dark:border-neutral-800/50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-neutral-900 text-white flex items-center justify-between dark:border-b dark:border-neutral-800">
              <div className="flex items-center space-x-3">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <div>
                  <h4 className="text-sm font-semibold">GrowthForge Assistant</h4>
                  <p className="text-[10px] text-neutral-400">Typically replies in a minute</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages Body */}
            <div
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto space-y-3 bg-neutral-50/50 dark:bg-neutral-950/20"
            >
              {messages.map((msg) => {
                const isUser = msg.senderId !== "agent" && msg.senderId !== "welcome" && msg.senderId !== "reply" && msg.senderId !== "usr-admin-1";
                return (
                  <div key={msg.id} className={`flex items-start gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
                    <div
                      className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] ${
                        isUser
                          ? "bg-neutral-800 text-white dark:bg-neutral-200 dark:text-neutral-900"
                          : "bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                      }`}
                    >
                      {isUser ? <UserIcon size={12} /> : <Bot size={12} />}
                    </div>
                    <div
                      className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-sm ${
                        isUser
                          ? "bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-900 rounded-tr-none"
                          : "bg-white text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 border border-neutral-200/30 dark:border-neutral-800/30 rounded-tl-none"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center">
                    <Bot size={12} className="text-neutral-400" />
                  </div>
                  <div className="bg-white dark:bg-neutral-900 border border-neutral-200/30 dark:border-neutral-800/30 rounded-2xl rounded-tl-none px-3.5 py-2.5">
                    <div className="flex items-center space-x-1">
                      <div className="h-1.5 w-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="h-1.5 w-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="h-1.5 w-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-neutral-200/50 dark:border-neutral-800/50 bg-white dark:bg-neutral-900 flex items-center gap-2">
              <input
                type="text"
                placeholder={session ? "Type a message..." : "Ask about SEO, Pricing, Portfolio..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white text-neutral-900 dark:text-white"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="h-8 w-8 rounded-lg bg-neutral-950 text-white dark:bg-white dark:text-black flex items-center justify-center hover:opacity-90 transition-all cursor-pointer disabled:opacity-50"
              >
                <Send size={12} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
