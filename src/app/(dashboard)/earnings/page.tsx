"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { DollarSign, TrendingUp, Banknote, ArrowDownRight, ArrowUpRight, Filter } from "lucide-react";

export default function EarningsPage() {
  const { data: session } = useSession();
  const [wallet, setWallet] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [typeFilter, setTypeFilter] = useState<string>("");

  useEffect(() => {
    fetch("/api/wallet").then((r) => r.json()).then(setWallet);
    fetch("/api/transactions").then((r) => r.json()).then(setTransactions);
  }, []);

  async function applyFilter() {
    const params = new URLSearchParams();
    if (typeFilter) params.set("type", typeFilter);
    fetch(`/api/transactions?${params}`).then((r) => r.json()).then(setTransactions);
  }

  useEffect(() => { applyFilter(); }, [typeFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Earnings</h1>
        <p className="text-muted-foreground">Track your earnings and transactions</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-5">
          <div className="flex items-center gap-2 text-green-500">
            <DollarSign className="h-5 w-5" />
            <span className="text-xs text-muted-foreground">Available Balance</span>
          </div>
          <p className="mt-2 text-2xl font-bold">₦{Number(wallet?.availableBalance || 0).toLocaleString()}</p>
        </div>
        <div className="rounded-xl border p-5">
          <div className="flex items-center gap-2 text-yellow-500">
            <TrendingUp className="h-5 w-5" />
            <span className="text-xs text-muted-foreground">Pending Balance</span>
          </div>
          <p className="mt-2 text-2xl font-bold">₦{Number(wallet?.pendingBalance || 0).toLocaleString()}</p>
        </div>
        <div className="rounded-xl border p-5">
          <div className="flex items-center gap-2 text-blue-500">
            <Banknote className="h-5 w-5" />
            <span className="text-xs text-muted-foreground">Lifetime Earnings</span>
          </div>
          <p className="mt-2 text-2xl font-bold">₦{Number(wallet?.totalEarned || 0).toLocaleString()}</p>
        </div>
      </div>

      <div className="rounded-xl border">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="font-semibold">Transaction History</h2>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-lg border bg-background px-3 py-1.5 text-sm"
            >
              <option value="">All Types</option>
              <option value="TASK_REWARD">Task Rewards</option>
              <option value="REFERRAL_BONUS">Referral Bonuses</option>
              <option value="DAILY_BONUS">Daily Bonuses</option>
              <option value="WITHDRAWAL">Withdrawals</option>
              <option value="ADJUSTMENT">Adjustments</option>
            </select>
          </div>
        </div>
        <div className="divide-y">
          {transactions.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">No transactions yet</p>
          ) : (
            transactions.map((tx: any) => (
              <div key={tx.id} className="flex items-center justify-between px-6 py-3">
                <div className="flex items-center gap-3">
                  <div className={`rounded-full p-2 ${
                    ["TASK_REWARD", "REFERRAL_BONUS", "DAILY_BONUS"].includes(tx.type)
                      ? "bg-green-500/10 text-green-500"
                      : "bg-red-500/10 text-red-500"
                  }`}>
                    {["TASK_REWARD", "REFERRAL_BONUS", "DAILY_BONUS"].includes(tx.type)
                      ? <ArrowUpRight className="h-4 w-4" />
                      : <ArrowDownRight className="h-4 w-4" />
                    }
                  </div>
                  <div>
                    <p className="text-sm font-medium">{tx.description}</p>
                    <p className="text-xs text-muted-foreground">{new Date(tx.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className={`text-sm font-medium ${
                  ["TASK_REWARD", "REFERRAL_BONUS", "DAILY_BONUS"].includes(tx.type)
                    ? "text-green-500" : "text-red-500"
                }`}>
                  {["TASK_REWARD", "REFERRAL_BONUS", "DAILY_BONUS"].includes(tx.type) ? "+" : "-"}₦
                  {Number(tx.amount).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
