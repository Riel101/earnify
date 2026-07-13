import { prisma } from "@/lib/prisma";
import { getProvider } from "@/lib/offerwall";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const providerName = body.provider;
    const provider = getProvider(providerName);

    if (!provider) {
      return NextResponse.json({ error: "Unknown provider" }, { status: 400 });
    }

    const result = await provider.verifyCallback(body);
    if (!result) {
      return NextResponse.json({ error: "Invalid callback" }, { status: 400 });
    }

    const { userId, reward, offerId } = result;

    const existing = await prisma.taskCompletion.findFirst({
      where: { userId, taskId: offerId },
    });

    if (existing) {
      return NextResponse.json({ error: "Already processed" }, { status: 409 });
    }

    await prisma.$transaction(async (tx) => {
      await tx.wallet.update({
        where: { userId },
        data: {
          availableBalance: { increment: reward },
          totalEarned: { increment: reward },
        },
      });

      await tx.transaction.create({
        data: {
          userId,
          type: "TASK_REWARD",
          amount: reward,
          description: `Offerwall reward from ${providerName}`,
          reference: offerId,
        },
      });

      await tx.taskCompletion.create({
        data: {
          userId,
          taskId: offerId,
          status: "COMPLETED",
          reward,
          completedAt: new Date(),
          proof: JSON.stringify(body),
        },
      });
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to process callback" }, { status: 500 });
  }
}
