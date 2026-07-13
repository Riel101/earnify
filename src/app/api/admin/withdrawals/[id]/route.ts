import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { status, notes } = await req.json();

    const withdrawal = await prisma.$transaction(async (tx) => {
      const w = await tx.withdrawal.update({
        where: { id },
        data: { status, notes, processedById: session.user.id },
      });

      if (status === "REJECTED") {
        await tx.wallet.update({
          where: { userId: w.userId },
          data: {
            availableBalance: { increment: w.amount },
            totalWithdrawn: { decrement: w.amount },
          },
        });

        await tx.transaction.create({
          data: {
            userId: w.userId,
            type: "ADJUSTMENT",
            amount: w.amount,
            description: `Withdrawal rejected: ${notes || "No reason provided"}`,
          },
        });
      }

      return w;
    });

    await prisma.adminLog.create({
      data: { adminId: session.user.id, action: `${status} withdrawal ${id}`, details: { notes } },
    });

    return NextResponse.json(withdrawal);
  } catch {
    return NextResponse.json({ error: "Failed to update withdrawal" }, { status: 500 });
  }
}
