"use client";

import React, { use } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import LiveChat from "@/components/shared/LiveChat";
import { mockBlogPosts } from "@/lib/mockData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function BlogPostPage({ params }: PageProps) {
  const { slug } = use(params);
  
  const post = mockBlogPosts.find((p) => p.slug === slug) || mockBlogPosts[0];

  return (
    <>
      <Header />
      
      <main className="pt-32 pb-24 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back Navigation */}
          <Link
            href="/blog"
            className="inline-flex items-center space-x-1.5 text-xs text-neutral-500 hover:text-black dark:hover:text-white font-medium mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to all articles</span>
          </Link>

          {/* Article Header */}
          <article className="space-y-8">
            <div className="space-y-4">
              <span className="py-1 px-3 rounded-full bg-black/5 dark:bg-white/5 border border-neutral-200 dark:border-neutral-800 text-[10px] font-bold uppercase tracking-wider">
                {post.category}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {post.title}
              </h1>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 font-medium">
                {post.excerpt}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-neutral-400 font-mono border-t border-b border-neutral-200 dark:border-neutral-900 py-4">
                <span className="flex items-center gap-1.5"><User size={14} /> By {post.author.name}</span>
                <span className="flex items-center gap-1.5"><Calendar size={14} /> Published Jun 08, 2026</span>
                <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readTime}</span>
              </div>
            </div>

            {/* Banner Cover */}
            <div 
              className="h-64 sm:h-[450px] w-full rounded-3xl bg-neutral-800 bg-cover bg-center border border-neutral-200/20 shadow-md"
              style={{ backgroundImage: `url(${post.coverImage})` }}
            />

            {/* Content Body */}
            <div 
              className="prose prose-neutral dark:prose-invert max-w-none text-sm leading-relaxed space-y-6 pt-4 text-neutral-800 dark:text-neutral-300"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>

          {/* Article Newsletter Section */}
          <div className="mt-16 p-8 rounded-3xl glass border-neutral-250/50 dark:border-neutral-800/50 text-center space-y-4">
            <h3 className="text-xl font-bold">Never Miss a Campaign Strategy</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
              Join 5,000+ other marketing architects receiving our weekly breakdown on search indexes, attribution models, and conversion layouts.
            </p>
            <div className="flex justify-center">
              <Link 
                href="/pricing" 
                className="py-2.5 px-6 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-semibold hover:opacity-90 shadow-sm"
              >
                Join Free Newsletter
              </Link>
            </div>
          </div>
        </div>
      </main>

      <LiveChat />
      <Footer />
    </>
  );
}
