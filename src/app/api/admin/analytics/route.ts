import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [
      totalRevenue,
      totalPayouts,
      totalUsers,
      activeUsers,
      newUsers,
      taskCompletions,
      totalTasks,
    ] = await Promise.all([
      prisma.transaction.aggregate({ _sum: { amount: true }, where: { type: "TASK_REWARD" } }),
      prisma.withdrawal.aggregate({ _sum: { amount: true }, where: { status: "APPROVED" } }),
      prisma.user.count(),
      prisma.user.count({ where: { status: "ACTIVE" } }),
      prisma.user.count({ where: { createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } } }),
      prisma.taskCompletion.count(),
      prisma.task.count(),
    ]);

    const revenue = Number(totalRevenue._sum.amount || 0);
    const payouts = Number(totalPayouts._sum.amount || 0);

    return NextResponse.json({
      revenue,
      payouts,
      profit: revenue - payouts,
      totalUsers,
      activeUsers,
      newUsersLast30Days: newUsers,
      taskCompletions,
      totalTasks,
      completionRate: totalTasks > 0 ? (taskCompletions / totalTasks) * 100 : 0,
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
