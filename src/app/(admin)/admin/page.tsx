import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Users, DollarSign, Banknote, Shield } from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") redirect("/login");

  const [totalUsers, activeUsers, totalPayouts, fraudAlerts] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { status: "ACTIVE" } }),
    prisma.withdrawal.aggregate({ _sum: { amount: true }, where: { status: "APPROVED" } }),
    prisma.fraudFlag.count({ where: { status: "OPEN" } }),
  ]);

  const recentUsers = await prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 5, select: { id: true, name: true, email: true, createdAt: true, status: true } });
  const pendingWithdrawals = await prisma.withdrawal.count({ where: { status: "PENDING" } });
  const totalRevenue = await prisma.transaction.aggregate({ _sum: { amount: true }, where: { type: "TASK_REWARD" } });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border p-5">
          <Users className="h-5 w-5 text-blue-500" />
          <p className="mt-2 text-2xl font-bold">{totalUsers}</p>
          <p className="text-xs text-muted-foreground">Total Users ({activeUsers} active)</p>
        </div>
        <div className="rounded-xl border p-5">
          <DollarSign className="h-5 w-5 text-green-500" />
          <p className="mt-2 text-2xl font-bold">₦{Number(totalRevenue._sum.amount || 0).toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Total Revenue</p>
        </div>
        <div className="rounded-xl border p-5">
          <Banknote className="h-5 w-5 text-purple-500" />
          <p className="mt-2 text-2xl font-bold">₦{Number(totalPayouts._sum.amount || 0).toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Total Payouts ({pendingWithdrawals} pending)</p>
        </div>
        <div className="rounded-xl border p-5">
          <Shield className={`h-5 w-5 ${fraudAlerts > 0 ? "text-red-500" : "text-green-500"}`} />
          <p className="mt-2 text-2xl font-bold">{fraudAlerts}</p>
          <p className="text-xs text-muted-foreground">Open Fraud Alerts</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border">
          <div className="border-b px-6 py-4"><h2 className="font-semibold">Recent Users</h2></div>
          <div className="divide-y">
            {recentUsers.map((u) => (
              <div key={u.id} className="flex items-center justify-between px-6 py-3">
                <div>
                  <p className="text-sm font-medium">{u.name}</p>
                  <p className="text-xs text-muted-foreground">{u.email}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  u.status === "ACTIVE" ? "bg-green-500/10 text-green-500" :
                  u.status === "SUSPENDED" ? "bg-red-500/10 text-red-500" :
                  "bg-yellow-500/10 text-yellow-500"
                }`}>{u.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border">
          <div className="border-b px-6 py-4"><h2 className="font-semibold">Quick Actions</h2></div>
          <div className="p-6 space-y-3">
            <a href="/admin/withdrawals" className="block rounded-lg bg-muted px-4 py-3 text-sm font-medium hover:bg-accent">
              Review Pending Withdrawals ({pendingWithdrawals})
            </a>
            <a href="/admin/fraud" className="block rounded-lg bg-muted px-4 py-3 text-sm font-medium hover:bg-accent">
              Review Fraud Alerts ({fraudAlerts})
            </a>
            <a href="/admin/users" className="block rounded-lg bg-muted px-4 py-3 text-sm font-medium hover:bg-accent">
              Manage Users
            </a>
            <a href="/admin/tasks" className="block rounded-lg bg-muted px-4 py-3 text-sm font-medium hover:bg-accent">
              Manage Tasks
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
