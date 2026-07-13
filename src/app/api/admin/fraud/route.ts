import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const flags = await prisma.fraudFlag.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: { select: { name: true, email: true, status: true } } },
    });

    const suspiciousUsers = await prisma.user.findMany({
      where: { status: "FRAUD_REVIEW" },
      include: { fraudFlags: true, wallet: { select: { availableBalance: true } } },
    });

    return NextResponse.json({ flags, suspiciousUsers });
  } catch {
    return NextResponse.json({ error: "Failed to fetch fraud data" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId, reason, severity } = await req.json();

    const flag = await prisma.fraudFlag.create({
      data: {
        userId,
        reason,
        severity: severity || "LOW",
        flaggedById: session.user.id,
      },
    });

    await prisma.user.update({
      where: { id: userId },
      data: { status: "FRAUD_REVIEW" },
    });

    await prisma.adminLog.create({
      data: { adminId: session.user.id, action: `Flagged user ${userId} for fraud`, details: { reason, severity } },
    });

    return NextResponse.json(flag, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create flag" }, { status: 500 });
  }
}
