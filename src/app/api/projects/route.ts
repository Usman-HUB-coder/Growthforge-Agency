import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { mockDb } from "@/lib/mockData";
import { prisma, isMockMode } from "@/lib/db";

// GET: Retrieve projects
export async function GET(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const clientIdParam = searchParams.get("clientId");

  let clientId: string | undefined = clientIdParam || undefined;

  // Enforce client view isolation
  if (session.user.role === "CLIENT") {
    if (isMockMode) {
      const client = mockDb.clients.find(c => c.userId === session.user.id);
      clientId = client?.id;
    } else {
      try {
        if (!prisma) throw new Error("Database not connected");
        const client = await prisma.client.findUnique({
          where: { userId: session.user.id }
        });
        clientId = client?.id;
      } catch (error) {
        return NextResponse.json({ error: "Database error fetching client profile" }, { status: 500 });
      }
    }

    if (!clientId) {
      return NextResponse.json([]); // Return empty list if no client profile is linked
    }
  }

  if (isMockMode) {
    return NextResponse.json(mockDb.getProjects(clientId));
  }

  try {
    if (!prisma) throw new Error("Database not connected");
    const dbProjects = await prisma.project.findMany({
      where: clientId ? { clientId } : {},
      include: {
        client: true,
        teamMembers: {
          select: { id: true, name: true, email: true, image: true, role: true }
        },
        tasks: {
          include: {
            assignee: {
              select: { id: true, name: true, email: true, image: true, role: true }
            }
          }
        },
        milestones: true
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(dbProjects);
  } catch (error) {
    return NextResponse.json({ error: "Database error fetching projects" }, { status: 500 });
  }
}

// POST: Create a new project (Admin / Team only)
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== "ADMIN" && session.user.role !== "TEAM")) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, description, clientId, startDate, endDate } = body;

    if (!name || !clientId) {
      return NextResponse.json({ error: "Project name and client ID are required" }, { status: 400 });
    }

    if (isMockMode) {
      const newProj = mockDb.addProject({
        name,
        description: description || "",
        clientId,
        status: "PLANNING",
        startDate: startDate || new Date().toISOString().split("T")[0],
        endDate: endDate || "",
        teamMembers: [mockDb.users[1]] // Assign team member Sarah
      });
      return NextResponse.json(newProj, { status: 201 });
    }

    try {
      if (!prisma) throw new Error("Database not connected");
      const newDbProj = await prisma.project.create({
        data: {
          name,
          description,
          clientId,
          startDate: startDate ? new Date(startDate) : null,
          endDate: endDate ? new Date(endDate) : null,
        },
        include: {
          client: true,
          teamMembers: true,
          tasks: true,
          milestones: true
        }
      });
      return NextResponse.json(newDbProj, { status: 201 });
    } catch (error) {
      return NextResponse.json({ error: "Database error creating project" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
