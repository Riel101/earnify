import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const workerSecret = req.headers.get("x-worker-secret");
    if (workerSecret) {
      if (workerSecret !== process.env.WORKER_SECRET) {
        return NextResponse.json({ error: "Invalid worker secret" }, { status: 401 });
      }
    } else {
      const signature = req.headers.get("verif-hash");
      const webhookSecret = process.env.FLUTTERWAVE_WEBHOOK_SECRET || process.env.FLUTTERWAVE_SECRET_KEY;
      if (signature !== webhookSecret) {
        return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
      }
    }

    if (body.event === "transfer.completed") {
      const reference = body.data.reference;
      const status = body.data.status;

      if (reference?.startsWith("EW-")) {
        const withdrawalId = reference.replace("EW-", "");

        if (status === "SUCCESSFUL") {
          await prisma.withdrawal.update({
            where: { id: withdrawalId },
            data: { status: "APPROVED" },
          });
        } else if (status === "FAILED") {
          const withdrawal = await prisma.withdrawal.findUnique({
            where: { id: withdrawalId },
          });

          if (withdrawal) {
            await prisma.$transaction(async (tx) => {
              await tx.withdrawal.update({
                where: { id: withdrawalId },
                data: { status: "REJECTED", notes: "Transfer failed" },
              });

              await tx.wallet.update({
                where: { userId: withdrawal.userId },
                data: {
                  availableBalance: { increment: withdrawal.amount },
                  totalWithdrawn: { decrement: withdrawal.amount },
                },
              });

              await tx.transaction.create({
                data: {
                  userId: withdrawal.userId,
                  type: "ADJUSTMENT",
                  amount: withdrawal.amount,
                  description: "Withdrawal failed - funds returned",
                },
              });
            });
          }
        }
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
