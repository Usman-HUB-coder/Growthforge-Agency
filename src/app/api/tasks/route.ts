import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { mockDb } from "@/lib/mockData";
import { prisma, isMockMode } from "@/lib/db";

// POST: Add a new task to a project (Admin / Team only)
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== "ADMIN" && session.user.role !== "TEAM")) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, description, priority, projectId, assigneeId, dueDate } = body;

    if (!name || !projectId) {
      return NextResponse.json({ error: "Task name and Project ID are required" }, { status: 400 });
    }

    if (isMockMode) {
      const newTask = mockDb.addTask({
        name,
        description: description || "",
        status: "TODO",
        priority: priority || "MEDIUM",
        projectId,
        assigneeId: assigneeId || null,
        dueDate: dueDate || null
      });
      return NextResponse.json(newTask, { status: 201 });
    }

    try {
      if (!prisma) throw new Error("Database not connected");
      const newTaskDb = await prisma.task.create({
        data: {
          name,
          description,
          priority: priority || "MEDIUM",
          projectId,
          assigneeId: assigneeId || null,
          dueDate: dueDate ? new Date(dueDate) : null
        }
      });
      
      // Recalculate project progress
      const allTasks = await prisma.task.findMany({ where: { projectId } });
      const doneTasks = allTasks.filter(t => t.status === "DONE").length;
      const progress = allTasks.length > 0 ? Math.round((doneTasks / allTasks.length) * 100) : 0;
      
      await prisma.project.update({
        where: { id: projectId },
        data: { 
          progress,
          status: progress === 100 ? "COMPLETED" : progress > 0 ? "IN_PROGRESS" : "PLANNING"
        }
      });

      return NextResponse.json(newTaskDb, { status: 201 });
    } catch (error) {
      return NextResponse.json({ error: "Database error creating task" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

// PUT: Update a task status (Open to all authenticated members involved)
export async function PUT(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "Task ID and status are required" }, { status: 400 });
    }

    if (isMockMode) {
      mockDb.updateTaskStatus(id, status);
      const updatedTask = mockDb.tasks.find(t => t.id === id);
      return NextResponse.json({ success: true, task: updatedTask });
    }

    try {
      if (!prisma) throw new Error("Database not connected");
      
      const updatedTaskDb = await prisma.task.update({
        where: { id },
        data: { status }
      });

      // Recalculate project progress
      const projectId = updatedTaskDb.projectId;
      const allTasks = await prisma.task.findMany({ where: { projectId } });
      const doneTasks = allTasks.filter(t => t.status === "DONE").length;
      const progress = allTasks.length > 0 ? Math.round((doneTasks / allTasks.length) * 100) : 0;
      
      await prisma.project.update({
        where: { id: projectId },
        data: { 
          progress,
          status: progress === 100 ? "COMPLETED" : progress > 0 ? "IN_PROGRESS" : "PLANNING"
        }
      });

      return NextResponse.json({ success: true, task: updatedTaskDb });
    } catch (error) {
      return NextResponse.json({ error: "Database error updating task" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
