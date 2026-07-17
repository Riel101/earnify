"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Banknote, CheckCircle, XCircle, Clock } from "lucide-react";
import toast from "react-hot-toast";

const statusIcons: Record<string, any> = { PENDING: Clock, APPROVED: CheckCircle, REJECTED: XCircle };
const statusColors: Record<string, string> = { PENDING: "text-yellow-500", APPROVED: "text-green-500", REJECTED: "text-red-500" };

export default function WithdrawPage() {
  const { data: session } = useSession();
  const [wallet, setWallet] = useState<any>(null);
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  const [banks, setBanks] = useState<{ code: string; name: string }[]>([]);
  const [form, setForm] = useState({ amount: "", bankName: "", bankCode: "", accountNumber: "", accountName: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/wallet").then((r) => r.json()).then(setWallet);
    fetch("/api/withdrawals").then((r) => r.json()).then(setWithdrawals);
    fetch("/api/flutterwave/banks").then((r) => r.json()).then((data) => {
      if (Array.isArray(data)) setBanks(data);
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/withdrawals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      toast.success("Withdrawal request submitted!");
      setForm({ amount: "", bankName: "", bankCode: "", accountNumber: "", accountName: "" });
      fetch("/api/wallet").then((r) => r.json()).then(setWallet);
      fetch("/api/withdrawals").then((r) => r.json()).then(setWithdrawals);
    } else {
      toast.error(data.error || "Failed to submit withdrawal");
    }
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Withdraw</h1>
        <p className="text-muted-foreground">Withdraw your earnings to your bank account</p>
      </div>

      <div className="rounded-xl border p-5">
        <div className="flex items-center gap-2 text-green-500">
          <Banknote className="h-5 w-5" />
          <span className="text-xs text-muted-foreground">Available Balance</span>
        </div>
        <p className="mt-1 text-3xl font-bold">₦{Number(wallet?.availableBalance || 0).toLocaleString()}</p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border p-6 space-y-4">
        <h2 className="font-semibold">Withdrawal Details</h2>

        <div>
          <label className="block text-sm font-medium mb-1">Amount (₦)</label>
          <input
            type="number"
            required
            min="500"
            max={Number(wallet?.availableBalance || 0)}
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            placeholder="Enter amount"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Bank</label>
          <select
            required
            value={form.bankCode}
            onChange={(e) => {
              const bank = banks.find(b => b.code === e.target.value);
              setForm({ ...form, bankCode: e.target.value, bankName: bank?.name || "" });
            }}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">Select a bank</option>
            {banks.map((bank) => (
              <option key={bank.code} value={bank.code}>{bank.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Account Number</label>
          <input
            type="text"
            required
            value={form.accountNumber}
            onChange={(e) => setForm({ ...form, accountNumber: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            placeholder="0123456789"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Account Name</label>
          <input
            type="text"
            required
            value={form.accountName}
            onChange={(e) => setForm({ ...form, accountName: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            placeholder="John Doe"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {loading ? "Processing..." : "Submit Withdrawal Request"}
        </button>
      </form>

      <div className="rounded-xl border">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold">Withdrawal History</h2>
        </div>
        <div className="divide-y">
          {withdrawals.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">No withdrawals yet</p>
          ) : (
            withdrawals.map((w: any) => {
              const Icon = statusIcons[w.status];
              return (
                <div key={w.id} className="flex items-center justify-between px-6 py-3">
                  <div>
                    <p className="text-sm font-medium">₦{Number(w.amount).toLocaleString()} - {w.bankName}</p>
                    <p className="text-xs text-muted-foreground">{new Date(w.createdAt).toLocaleDateString()}</p>
                    {w.notes && <p className="text-xs text-muted-foreground mt-1">{w.notes}</p>}
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-medium ${statusColors[w.status]}`}>
                    <Icon className="h-4 w-4" />
                    {w.status}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
