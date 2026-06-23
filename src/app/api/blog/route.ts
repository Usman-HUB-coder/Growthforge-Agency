import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { mockDb } from "@/lib/mockData";
import { prisma, isMockMode } from "@/lib/db";

// GET: Retrieve all published blog posts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;

  if (isMockMode) {
    return NextResponse.json(mockDb.getBlogPosts(category));
  }

  try {
    if (!prisma) throw new Error("Database not connected");
    const dbPosts = await prisma.blogPost.findMany({
      where: {
        published: true,
        ...(category && category !== "All" ? { category } : {})
      },
      include: {
        author: { select: { id: true, name: true, image: true } }
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(dbPosts);
  } catch (error) {
    return NextResponse.json({ error: "Database error fetching blog posts" }, { status: 500 });
  }
}

// POST: Add a new blog post (Admin / Team only)
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== "ADMIN" && session.user.role !== "TEAM")) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, content, excerpt, category, coverImage, readTime } = body;

    if (!title || !content || !category) {
      return NextResponse.json({ error: "Title, content, and category are required" }, { status: 400 });
    }

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

    if (isMockMode) {
      const newPost = mockDb.addBlogPost({
        title,
        slug,
        content,
        excerpt: excerpt || "",
        coverImage: coverImage || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        category,
        published: true,
        readTime: readTime || "5 min read"
      });
      return NextResponse.json(newPost, { status: 201 });
    }

    try {
      if (!prisma) throw new Error("Database not connected");
      const newPostDb = await prisma.blogPost.create({
        data: {
          title,
          slug,
          content,
          excerpt,
          category,
          coverImage,
          published: true,
          readTime: readTime || "5 min read",
          authorId: session.user.id
        },
        include: {
          author: true
        }
      });
      return NextResponse.json(newPostDb, { status: 201 });
    } catch (error) {
      return NextResponse.json({ error: "Database error creating blog post" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
