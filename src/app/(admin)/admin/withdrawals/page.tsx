"use client";

import { useEffect, useState } from "react";
import { CheckCircle, XCircle, Clock } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminWithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  const [rejectNotes, setRejectNotes] = useState<Record<string, string>>({});
  const [sending, setSending] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch("/api/admin/withdrawals").then((r) => r.json()).then(setWithdrawals);
  }, []);

  async function handleTransfer(id: string) {
    setSending((prev) => ({ ...prev, [id]: true }));
    const res = await fetch("/api/flutterwave/transfer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ withdrawalId: id }),
    });

    const data = await res.json();
    if (res.ok) {
      toast.success("Transfer initiated successfully!");
      fetch("/api/admin/withdrawals").then((r) => r.json()).then(setWithdrawals);
    } else {
      toast.error(data.error || "Transfer failed");
    }
    setSending((prev) => ({ ...prev, [id]: false }));
  }

  async function handleAction(id: string, status: string) {
    const notes = status === "REJECTED" ? rejectNotes[id] : undefined;
    const res = await fetch(`/api/admin/withdrawals/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, notes }),
    });

    if (res.ok) {
      toast.success(`Withdrawal ${status.toLowerCase()}`);
      fetch("/api/admin/withdrawals").then((r) => r.json()).then(setWithdrawals);
    } else {
      toast.error("Failed to update");
    }
  }

  const getStatusIcon = (s: string) => {
    if (s === "PENDING") return <Clock className="h-4 w-4 text-yellow-500" />;
    if (s === "APPROVED") return <CheckCircle className="h-4 w-4 text-green-500" />;
    return <XCircle className="h-4 w-4 text-red-500" />;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Withdrawals</h1>

      <div className="rounded-xl border">
        <div className="divide-y">
          {withdrawals.map((w: any) => (
            <div key={w.id} className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{w.user.name} - ₦{Number(w.amount).toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">{w.bankName} - {w.accountNumber} ({w.accountName})</p>
                  <p className="text-xs text-muted-foreground">{new Date(w.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(w.status)}
                  <span className="text-sm font-medium">{w.status}</span>
                </div>
              </div>

              {w.status === "PENDING" && (
                <div className="mt-3 flex items-center gap-2">
                  <button onClick={() => handleAction(w.id, "APPROVED")} className="rounded-lg bg-green-500 px-4 py-1.5 text-xs font-medium text-white hover:bg-green-600">
                    Approve
                  </button>
                  <input
                    value={rejectNotes[w.id] || ""}
                    onChange={(e) => setRejectNotes({ ...rejectNotes, [w.id]: e.target.value })}
                    placeholder="Rejection reason..."
                    className="flex-1 rounded-lg border px-3 py-1.5 text-xs bg-background"
                  />
                  <button onClick={() => handleAction(w.id, "REJECTED")} className="rounded-lg bg-red-500 px-4 py-1.5 text-xs font-medium text-white hover:bg-red-600">
                    Reject
                  </button>
                </div>
              )}

              {w.status === "APPROVED" && (
                <div className="mt-3">
                  <button
                    onClick={() => handleTransfer(w.id)}
                    disabled={sending[w.id]}
                    className="rounded-lg bg-blue-500 px-4 py-1.5 text-xs font-medium text-white hover:bg-blue-600 disabled:opacity-50"
                  >
                    {sending[w.id] ? "Sending..." : "Send Transfer"}
                  </button>
                </div>
              )}
              {w.notes && <p className="mt-2 text-xs text-muted-foreground">Notes: {w.notes}</p>}
            </div>
          ))}
          {withdrawals.length === 0 && <p className="p-6 text-sm text-muted-foreground text-center">No withdrawals</p>}
        </div>
      </div>
    </div>
  );
}
