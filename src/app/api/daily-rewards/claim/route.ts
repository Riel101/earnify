import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

const streakRewards = [0, 50, 75, 100, 125, 150, 175, 250];

export async function POST() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const lastReward = await prisma.dailyReward.findFirst({
      where: { userId: session.user.id },
      orderBy: { claimedAt: "desc" },
    });

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (lastReward) {
      const lastClaimDay = new Date(lastReward.claimedAt.getFullYear(), lastReward.claimedAt.getMonth(), lastReward.claimedAt.getDate());
      if (lastClaimDay.getTime() === today.getTime()) {
        return NextResponse.json({ error: "Already claimed today" }, { status: 409 });
      }
    }

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    let currentDay = 1;
    if (lastReward) {
      const lastClaimDay = new Date(lastReward.claimedAt.getFullYear(), lastReward.claimedAt.getMonth(), lastReward.claimedAt.getDate());
      if (lastClaimDay.getTime() === yesterday.getTime()) {
        currentDay = lastReward.day < 7 ? lastReward.day + 1 : 1;
      }
    }

    const rewardAmount = streakRewards[currentDay] || 50;

    const dailyReward = await prisma.$transaction(async (tx) => {
      await tx.wallet.update({
        where: { userId: session.user.id },
        data: {
          availableBalance: { increment: rewardAmount },
          totalEarned: { increment: rewardAmount },
        },
      });

      await tx.transaction.create({
        data: {
          userId: session.user.id,
          type: "DAILY_BONUS",
          amount: rewardAmount,
          description: `Daily reward - Day ${currentDay}`,
        },
      });

      return tx.dailyReward.create({
        data: {
          userId: session.user.id,
          day: currentDay,
          reward: rewardAmount,
        },
      });
    });

    return NextResponse.json({ success: true, dailyReward, streak: currentDay });
  } catch {
    return NextResponse.json({ error: "Failed to claim reward" }, { status: 500 });
  }
}
