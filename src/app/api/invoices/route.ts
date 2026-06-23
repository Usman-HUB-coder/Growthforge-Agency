import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { mockDb } from "@/lib/mockData";
import { prisma, isMockMode } from "@/lib/db";

// GET: Retrieve Invoices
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
    return NextResponse.json(mockDb.getInvoices(clientId));
  }

  try {
    if (!prisma) throw new Error("Database not connected");
    const dbInvoices = await prisma.invoice.findMany({
      where: clientId ? { clientId } : {},
      include: {
        client: true,
        payments: true
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(dbInvoices);
  } catch (error) {
    return NextResponse.json({ error: "Database error fetching invoices" }, { status: 500 });
  }
}

// POST: Create a new invoice (Admin / Team only)
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== "ADMIN" && session.user.role !== "TEAM")) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { amount, clientId, dueDate, invoiceNumber } = body;

    if (!amount || !clientId || !dueDate) {
      return NextResponse.json({ error: "Amount, Client ID, and Due Date are required" }, { status: 400 });
    }

    const finalInvoiceNumber = invoiceNumber || `INV-2026-${Math.floor(100 + Math.random() * 900)}`;

    if (isMockMode) {
      const newInvoice = mockDb.addInvoice({
        invoiceNumber: finalInvoiceNumber,
        amount: Number(amount),
        clientId,
        dueDate
      });
      return NextResponse.json(newInvoice, { status: 201 });
    }

    try {
      if (!prisma) throw new Error("Database not connected");
      const newInvoiceDb = await prisma.invoice.create({
        data: {
          invoiceNumber: finalInvoiceNumber,
          amount: Number(amount),
          clientId,
          dueDate: new Date(dueDate),
          status: "PENDING"
        },
        include: {
          client: true
        }
      });

      // Notify client
      const client = await prisma.client.findUnique({ where: { id: clientId } });
      if (client) {
        await prisma.notification.create({
          data: {
            userId: client.userId,
            content: `New Invoice ${newInvoiceDb.invoiceNumber} for $${newInvoiceDb.amount} is ready.`,
            type: "INVOICE"
          }
        });
      }

      return NextResponse.json(newInvoiceDb, { status: 201 });
    } catch (error) {
      return NextResponse.json({ error: "Database error creating invoice" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

// PUT: Pay an Invoice (Stripe Checkout simulated payment flow)
export async function PUT(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: "Invoice ID is required" }, { status: 400 });
    }

    if (isMockMode) {
      const payment = mockDb.payInvoice(id);
      if (!payment) {
        return NextResponse.json({ error: "Invoice not found or already paid" }, { status: 404 });
      }
      return NextResponse.json({ success: true, payment });
    }

    try {
      if (!prisma) throw new Error("Database not connected");
      
      const invoice = await prisma.invoice.findUnique({
        where: { id },
        include: { client: true }
      });

      if (!invoice) {
        return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
      }

      if (invoice.status === "PAID") {
        return NextResponse.json({ error: "Invoice already paid" }, { status: 400 });
      }

      // Mark paid
      const updatedInvoice = await prisma.invoice.update({
        where: { id },
        data: { status: "PAID" }
      });

      // Log Payment
      const payment = await prisma.payment.create({
        data: {
          invoiceId: id,
          clientId: invoice.clientId,
          amount: invoice.amount,
          status: "succeeded",
          paymentMethod: "Card (Stripe Simulation)",
          stripePaymentId: `ch_stripe_${Math.floor(100000 + Math.random() * 900000)}`
        }
      });

      // Send System Notification to Admin
      await prisma.notification.create({
        data: {
          userId: "usr-admin-1", // Logged to Admin
          content: `Invoice ${invoice.invoiceNumber} paid by ${invoice.client.company} ($${invoice.amount})`,
          type: "INVOICE"
        }
      });

      return NextResponse.json({ success: true, payment, invoice: updatedInvoice });
    } catch (error) {
      return NextResponse.json({ error: "Database error executing payment" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
