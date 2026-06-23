import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { mockDb } from "@/lib/mockData";
import { prisma, isMockMode } from "@/lib/db";

// GET: Retrieve all messages involving the logged-in user
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const userId = session.user.id;

  if (isMockMode) {
    return NextResponse.json(mockDb.getMessages(userId));
  }

  try {
    if (!prisma) throw new Error("Database not connected");
    const dbMessages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId },
          { receiverId: userId }
        ]
      },
      include: {
        sender: { select: { id: true, name: true, image: true } },
        receiver: { select: { id: true, name: true, image: true } }
      },
      orderBy: { createdAt: "asc" }
    });
    return NextResponse.json(dbMessages);
  } catch (error) {
    return NextResponse.json({ error: "Database error fetching messages" }, { status: 500 });
  }
}

// POST: Send a message
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { receiverId, content } = body;

    if (!receiverId || !content) {
      return NextResponse.json({ error: "Receiver ID and message content are required" }, { status: 400 });
    }

    const senderId = session.user.id;

    if (isMockMode) {
      const message = mockDb.sendMessage(senderId, receiverId, content);
      return NextResponse.json(message, { status: 201 });
    }

    try {
      if (!prisma) throw new Error("Database not connected");
      const messageDb = await prisma.message.create({
        data: {
          senderId,
          receiverId,
          content
        },
        include: {
          sender: { select: { id: true, name: true, image: true } },
          receiver: { select: { id: true, name: true, image: true } }
        }
      });
      return NextResponse.json(messageDb, { status: 201 });
    } catch (error) {
      return NextResponse.json({ error: "Database error sending message" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
