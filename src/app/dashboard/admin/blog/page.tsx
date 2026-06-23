"use client";

import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Plus, BookOpen, Check, ShieldAlert, Award, FileText, ArrowRight } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { mockDb, MockBlogPost } from "@/lib/mockData";

export default function AdminBlogPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [posts, setPosts] = useState<MockBlogPost[]>(() => mockDb.getBlogPosts());
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("SEO");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [readTime, setReadTime] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadPosts = () => {
    setPosts(mockDb.getBlogPosts());
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    } else if (session && session.user.role !== "ADMIN" && session.user.role !== "TEAM") {
      router.push("/dashboard/client");
    }
  }, [status, session, router]);

  const handleWritePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !category) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          excerpt,
          content,
          readTime: readTime || undefined
        })
      });

      if (res.ok) {
        setTitle("");
        setCategory("SEO");
        setExcerpt("");
        setContent("");
        setReadTime("");
        setShowAddForm(false);
        loadPosts();
      }
    } catch (error) {
      console.error("Error creating blog post", error);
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
      
      <div className="flex-1 overflow-x-hidden">
        <TopNavbar title="Blog Publisher Room" />
        
        <main className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Action Header */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-extrabold uppercase tracking-tight">Active Blog Articles</h2>
              <p className="text-xs text-neutral-550 dark:text-neutral-450">Write technical guides, review index rankings, and release news to prospects.</p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="py-2.5 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-semibold flex items-center gap-1.5 shadow hover:opacity-90 transition-all cursor-pointer"
            >
              <Plus size={14} />
              <span>Write Article</span>
            </button>
          </div>

          {/* Article Creator Form */}
          {showAddForm && (
            <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/30 backdrop-blur text-xs">
              <form onSubmit={handleWritePost} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-555 mb-1">Article Title</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="The Paradigm Shift of Search Indexes"
                      className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-555 mb-1">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full py-2.5 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-xs focus:outline-none text-neutral-900 dark:text-white"
                    >
                      <option value="SEO">SEO Optimization</option>
                      <option value="Advertising">Paid Ads (PPC)</option>
                      <option value="Development">Engineering & Web Dev</option>
                      <option value="Branding">Brand Strategy</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-555 mb-1">Summary / Excerpt</label>
                    <input
                      type="text"
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      placeholder="Brief one-sentence wrap of article context..."
                      className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-555 mb-1">Read Time Estimate</label>
                    <input
                      type="text"
                      value={readTime}
                      onChange={(e) => setReadTime(e.target.value)}
                      placeholder="E.g. 5 min read"
                      className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-555 mb-1">Body Content (HTML Allowed)</label>
                  <textarea
                    rows={6}
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="<p>Write content paragraphs here...</p>"
                    className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:border-black dark:focus:border-white text-neutral-900 dark:text-white resize-none"
                  />
                </div>

                <div className="flex justify-end gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="py-2 px-4 border border-neutral-300 dark:border-neutral-800 rounded-lg text-neutral-500 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="py-2 px-5 bg-black text-white dark:bg-white dark:text-black rounded-lg font-bold hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
                  >
                    {submitting ? "Publishing..." : "Publish Post"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Table Grid */}
          <div className="rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-900/10 shadow-sm overflow-hidden text-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-neutral-100/60 dark:bg-neutral-900/60 border-b border-neutral-200 dark:border-neutral-900 text-neutral-500 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-4 px-6">Article Title</th>
                    <th className="py-4 px-6">Category</th>
                    <th className="py-4 px-6">Author</th>
                    <th className="py-4 px-6">Read Time</th>
                    <th className="py-4 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-900">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-neutral-100/30 dark:hover:bg-neutral-900/10 transition-colors">
                      <td className="py-4 px-6 font-bold text-neutral-950 dark:text-white truncate max-w-xs">
                        <a href={`/blog/${post.slug}`} target="_blank" className="hover:underline flex items-center gap-1">
                          <span>{post.title}</span> <ArrowRight size={10} className="text-neutral-450" />
                        </a>
                      </td>
                      <td className="py-4 px-6 text-neutral-500">{post.category}</td>
                      <td className="py-4 px-6 font-semibold">{post.author.name}</td>
                      <td className="py-4 px-6 font-mono text-neutral-550">{post.readTime}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-block py-0.5 px-2 rounded-full font-bold text-[9px] uppercase ${
                          post.published
                            ? "bg-green-500/10 text-green-500"
                            : "bg-neutral-200 dark:bg-neutral-800 text-neutral-500"
                        }`}>
                          {post.published ? "PUBLISHED" : "DRAFT"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
