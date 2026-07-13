import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { DollarSign, TrendingUp, Users, Award, Banknote, Clock } from "lucide-react";

async function getDashboardData(userId: string) {
  const [wallet, tasksCompleted, recentTransactions] = await Promise.all([
    prisma.wallet.findUnique({ where: { userId } }),
    prisma.taskCompletion.count({ where: { userId, status: "COMPLETED" } }),
    prisma.transaction.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const dailyReward = await prisma.dailyReward.findFirst({
    where: { userId },
    orderBy: { claimedAt: "desc" },
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const claimedToday = dailyReward && dailyReward.claimedAt >= today;

  return { wallet, tasksCompleted, recentTransactions, claimedToday };
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const data = await getDashboardData(session.user.id);
  if (!data.wallet) redirect("/login");

  const stats = [
    { label: "Available Balance", value: `₦${Number(data.wallet.availableBalance).toLocaleString()}`, icon: DollarSign, color: "text-green-500" },
    { label: "Pending Balance", value: `₦${Number(data.wallet.pendingBalance).toLocaleString()}`, icon: Clock, color: "text-yellow-500" },
    { label: "Total Earned", value: `₦${Number(data.wallet.totalEarned).toLocaleString()}`, icon: TrendingUp, color: "text-blue-500" },
    { label: "Total Withdrawn", value: `₦${Number(data.wallet.totalWithdrawn).toLocaleString()}`, icon: Banknote, color: "text-purple-500" },
    { label: "Tasks Completed", value: data.tasksCompleted, icon: Award, color: "text-orange-500" },
    { label: "Daily Reward", value: data.claimedToday ? "Claimed ✓" : "Available", icon: Users, color: data.claimedToday ? "text-green-500" : "text-red-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {session.user.name}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-xl border p-4">
              <div className="flex items-center gap-2">
                <Icon className={`h-5 w-5 ${stat.color}`} />
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
              <p className="mt-2 text-lg font-bold">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold">Recent Activity</h2>
        </div>
        <div className="divide-y">
          {data.recentTransactions.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">No recent activity</p>
          ) : (
            data.recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between px-6 py-3">
                <div>
                  <p className="text-sm font-medium">{tx.description}</p>
                  <p className="text-xs text-muted-foreground">{new Date(tx.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`text-sm font-medium ${Number(tx.amount) > 0 ? "text-green-500" : "text-red-500"}`}>
                  {Number(tx.amount) > 0 ? "+" : ""}₦{Number(tx.amount).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
