"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Calendar, User, Clock, ArrowRight } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import LiveChat from "@/components/shared/LiveChat";
import { mockBlogPosts } from "@/lib/mockData";

const categories = ["All", "SEO", "Advertising", "Development"];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = mockBlogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const featuredPost = mockBlogPosts[0];

  return (
    <>
      <Header />
      
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 bg-neutral-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Growth Resource</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">The GrowthForge Blog</h1>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm sm:text-base">
            Expert articles on technical search strategies, high-conversion PPC campaigns, and modern React engineering guidelines.
          </p>
        </div>
      </section>

      {/* Blog content */}
      <section className="py-20 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls: Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-16">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 order-2 md:order-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`py-2 px-4 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-black border-black text-white dark:bg-white dark:border-white dark:text-black"
                      : "border-neutral-250 text-neutral-500 hover:border-black dark:border-neutral-800 dark:text-neutral-450 dark:hover:border-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80 order-1 md:order-2">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2.5 pl-10 pr-4 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/10 text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
              />
              <Search size={14} className="absolute left-3.5 top-3.5 text-neutral-400" />
            </div>
          </div>

          {/* Featured Post (Only show if search is empty and category is All) */}
          {searchQuery === "" && selectedCategory === "All" && featuredPost && (
            <div className="mb-16 rounded-3xl border border-neutral-200 dark:border-neutral-900 overflow-hidden bg-neutral-50/50 dark:bg-neutral-900/10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Cover Image mock */}
              <div 
                className="h-64 sm:h-80 rounded-2xl bg-neutral-800 bg-cover bg-center border border-neutral-200/20 shadow-md"
                style={{ backgroundImage: `url(${featuredPost.coverImage})` }}
              />
              <div className="space-y-6">
                <span className="py-1 px-3 rounded-full bg-black/5 dark:bg-white/5 border border-neutral-250 dark:border-neutral-800 text-[10px] font-bold uppercase tracking-wider">
                  Featured: {featuredPost.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  <Link href={`/blog/${featuredPost.slug}`} className="hover:underline">
                    {featuredPost.title}
                  </Link>
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center space-x-6 text-[11px] text-neutral-400 font-mono">
                  <span className="flex items-center gap-1.5"><User size={12} /> {featuredPost.author.name}</span>
                  <span className="flex items-center gap-1.5"><Calendar size={12} /> Jun 08, 2026</span>
                  <span className="flex items-center gap-1.5"><Clock size={12} /> {featuredPost.readTime}</span>
                </div>
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center space-x-1 text-xs font-semibold py-2.5 px-5 rounded-lg bg-black text-white dark:bg-white dark:text-black shadow-md hover:opacity-90 transition-all"
                >
                  <span>Read Article</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          )}

          {/* Grid of list */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/10 overflow-hidden flex flex-col justify-between hover:border-black dark:hover:border-white transition-all group"
                >
                  <div>
                    <div 
                      className="h-48 bg-neutral-800 bg-cover bg-center border-b border-neutral-200/20"
                      style={{ backgroundImage: `url(${post.coverImage})` }}
                    />
                    <div className="p-6 space-y-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">{post.category}</span>
                      <h4 className="text-lg font-bold group-hover:underline leading-snug">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h4>
                      <p className="text-xs text-neutral-550 dark:text-neutral-400 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                  
                  <div className="p-6 pt-0 border-t border-neutral-200/30 dark:border-neutral-900/30 flex items-center justify-between mt-6">
                    <span className="text-[10px] text-neutral-400 font-mono flex items-center gap-1">
                      <Clock size={10} /> {post.readTime}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold flex items-center space-x-0.5 group-hover:translate-x-1 transition-transform"
                    >
                      <span>Read</span>
                      <ArrowRight size={10} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 border border-dashed border-neutral-250 dark:border-neutral-800 rounded-3xl">
              <p className="text-sm text-neutral-500">No articles match your search parameters. Try another term!</p>
            </div>
          )}
        </div>
      </section>

      <LiveChat />
      <Footer />
    </>
  );
}
