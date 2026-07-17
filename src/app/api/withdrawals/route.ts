import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const withdrawals = await prisma.withdrawal.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(withdrawals);
  } catch {
    return NextResponse.json({ error: "Failed to fetch withdrawals" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { amount, bankName, bankCode, accountNumber, accountName } = await req.json();

    if (!amount || !bankName || !bankCode || !accountNumber || !accountName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const wallet = await prisma.wallet.findUnique({ where: { userId: session.user.id } });
    if (!wallet) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 404 });
    }

    const minWithdrawal = await prisma.platformSettings.findUnique({ where: { key: "minimum_withdrawal" } });
    const minAmount = minWithdrawal ? parseFloat(minWithdrawal.value) : 500;

    if (Number(amount) < minAmount) {
      return NextResponse.json({ error: `Minimum withdrawal is ₦${minAmount}` }, { status: 400 });
    }

    if (Number(amount) > Number(wallet.availableBalance)) {
      return NextResponse.json({ error: "Insufficient balance" }, { status: 400 });
    }

    const withdrawal = await prisma.$transaction(async (tx) => {
      await tx.wallet.update({
        where: { userId: session.user.id },
        data: {
          availableBalance: { decrement: amount },
          totalWithdrawn: { increment: amount },
        },
      });

      await tx.transaction.create({
        data: {
          userId: session.user.id,
          type: "WITHDRAWAL",
          amount: -amount,
          description: `Withdrawal to ${bankName} - ${accountNumber}`,
        },
      });

      return tx.withdrawal.create({
        data: { userId: session.user.id, amount, bankName, bankCode, accountNumber, accountName },
      });
    });

    return NextResponse.json({ success: true, withdrawal }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to process withdrawal" }, { status: 500 });
  }
}
