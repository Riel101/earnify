"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Users, DollarSign, Banknote, Activity } from "lucide-react";

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/admin/analytics").then((r) => r.json()).then(setData);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Analytics</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border p-5">
          <DollarSign className="h-5 w-5 text-green-500" />
          <p className="mt-2 text-2xl font-bold">₦{Number(data?.revenue || 0).toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Revenue</p>
        </div>
        <div className="rounded-xl border p-5">
          <Banknote className="h-5 w-5 text-red-500" />
          <p className="mt-2 text-2xl font-bold">₦{Number(data?.payouts || 0).toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Payouts</p>
        </div>
        <div className="rounded-xl border p-5">
          <TrendingUp className="h-5 w-5 text-blue-500" />
          <p className="mt-2 text-2xl font-bold">₦{Number(data?.profit || 0).toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Profit</p>
        </div>
        <div className="rounded-xl border p-5">
          <Activity className="h-5 w-5 text-purple-500" />
          <p className="mt-2 text-2xl font-bold">{data?.completionRate?.toFixed(1) || 0}%</p>
          <p className="text-xs text-muted-foreground">Completion Rate</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-5">
          <Users className="h-5 w-5 text-blue-500" />
          <p className="mt-2 text-2xl font-bold">{data?.totalUsers || 0}</p>
          <p className="text-xs text-muted-foreground">Total Users ({data?.activeUsers || 0} active)</p>
        </div>
        <div className="rounded-xl border p-5">
          <Users className="h-5 w-5 text-green-500" />
          <p className="mt-2 text-2xl font-bold">{data?.newUsersLast30Days || 0}</p>
          <p className="text-xs text-muted-foreground">New Users (30 days)</p>
        </div>
        <div className="rounded-xl border p-5">
          <Activity className="h-5 w-5 text-orange-500" />
          <p className="mt-2 text-2xl font-bold">{data?.taskCompletions || 0}</p>
          <p className="text-xs text-muted-foreground">Task Completions</p>
        </div>
      </div>
    </div>
  );
}
