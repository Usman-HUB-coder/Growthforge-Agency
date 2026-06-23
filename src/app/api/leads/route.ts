import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { mockDb } from "@/lib/mockData";
import { prisma, isMockMode } from "@/lib/db";

// GET: Retrieve all leads (Admin / Team only)
export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== "ADMIN" && session.user.role !== "TEAM")) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  if (isMockMode) {
    return NextResponse.json(mockDb.getLeads());
  }

  try {
    if (!prisma) throw new Error("Database not connected");
    const dbLeads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(dbLeads);
  } catch (error) {
    return NextResponse.json({ error: "Database error fetching leads" }, { status: 500 });
  }
}

// POST: Add a new lead (Public contact form submission)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, message, value, source } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    if (isMockMode) {
      const newLead = mockDb.addLead({
        name,
        email,
        phone: phone || "",
        company: company || "",
        message: message || "",
        status: "NEW",
        value: Number(value) || 0,
        source: source || "Web Form",
        notes: ""
      });
      return NextResponse.json(newLead, { status: 201 });
    }

    try {
      if (!prisma) throw new Error("Database not connected");
      const newDbLead = await prisma.lead.create({
        data: {
          name,
          email,
          phone: phone || null,
          company: company || null,
          message: message || null,
          status: "NEW",
          value: Number(value) || 0,
          source: source || "Web Form"
        }
      });
      return NextResponse.json(newDbLead, { status: 201 });
    } catch (error) {
      return NextResponse.json({ error: "Database error creating lead" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

// PATCH: Update a lead's status (Admin / Team only)
export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== "ADMIN" && session.user.role !== "TEAM")) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, status, notes } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "Lead ID and new status are required" }, { status: 400 });
    }

    if (isMockMode) {
      mockDb.updateLeadStatus(id, status);
      const lead = mockDb.leads.find(l => l.id === id);
      if (notes !== undefined && lead) {
        lead.notes = notes;
      }
      return NextResponse.json({ success: true, lead });
    }

    try {
      if (!prisma) throw new Error("Database not connected");
      
      const updatedLead = await prisma.lead.update({
        where: { id },
        data: { 
          status,
          ...(notes !== undefined ? { notes } : {})
        }
      });

      // If lead is marked WON in database, automatically create User and Client profiles
      if (status === "WON") {
        const existingUser = await prisma.user.findUnique({
          where: { email: updatedLead.email }
        });

        if (!existingUser) {
          const clientUser = await prisma.user.create({
            data: {
              email: updatedLead.email,
              name: updatedLead.name,
              role: "CLIENT",
            }
          });

          await prisma.client.create({
            data: {
              userId: clientUser.id,
              company: updatedLead.company || `${updatedLead.name}'s Corp`,
              phone: updatedLead.phone,
              onboardingStatus: "PENDING"
            }
          });
        }
      }

      return NextResponse.json({ success: true, lead: updatedLead });
    } catch (error) {
      return NextResponse.json({ error: "Database error updating lead status" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
