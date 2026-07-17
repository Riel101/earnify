import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { initiateTransfer } from "@/lib/flutterwave";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { withdrawalId } = await req.json();
    const withdrawal = await prisma.withdrawal.findUnique({
      where: { id: withdrawalId },
    });

    if (!withdrawal || withdrawal.userId !== session.user.id) {
      return NextResponse.json({ error: "Withdrawal not found" }, { status: 404 });
    }

    if (withdrawal.status !== "APPROVED") {
      return NextResponse.json({ error: "Withdrawal not approved" }, { status: 400 });
    }

    const result = await initiateTransfer({
      amount: Number(withdrawal.amount),
      bankCode: withdrawal.bankCode,
      accountNumber: withdrawal.accountNumber,
      accountName: withdrawal.accountName,
      reference: `EW-${withdrawal.id}`,
    });

    if (result.status === "success") {
      await prisma.withdrawal.update({
        where: { id: withdrawal.id },
        data: { status: "APPROVED" },
      });

      return NextResponse.json({ success: true, data: result.data });
    }

    return NextResponse.json({ error: result.message || "Transfer failed" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Failed to process transfer" }, { status: 500 });
  }
}
