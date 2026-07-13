"use client";

import { useEffect, useState } from "react";
import { Shield, AlertTriangle, CheckCircle, UserX } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminFraudPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/admin/fraud").then((r) => r.json()).then(setData);
  }, []);

  async function clearFlag(id: string) {
    const res = await fetch(`/api/admin/fraud/${id}`, { method: "PATCH" });
    if (res.ok) {
      toast.success("Flag resolved");
      fetch("/api/admin/fraud").then((r) => r.json()).then(setData);
    }
  }

  async function suspendUser(id: string) {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "SUSPENDED" }),
    });
    if (res.ok) {
      toast.success("User suspended");
      fetch("/api/admin/fraud").then((r) => r.json()).then(setData);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Shield className="h-6 w-6" />
        <h1 className="text-2xl font-bold">Fraud Detection</h1>
      </div>

      <div className="rounded-xl border">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
            Open Flags
          </h2>
        </div>
        <div className="divide-y">
          {data?.flags?.filter((f: any) => f.status === "OPEN").map((flag: any) => (
            <div key={flag.id} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="font-medium">{flag.user.name} ({flag.user.email})</p>
                <p className="text-sm text-muted-foreground">{flag.reason}</p>
                <p className="text-xs text-muted-foreground">Severity: {flag.severity} - {new Date(flag.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => clearFlag(flag.id)} className="rounded-lg p-2 text-green-500 hover:bg-green-500/10" title="Clear flag">
                  <CheckCircle className="h-4 w-4" />
                </button>
                <button onClick={() => suspendUser(flag.userId)} className="rounded-lg p-2 text-red-500 hover:bg-red-500/10" title="Suspend user">
                  <UserX className="h-4 w-4" />
                </button>
              </div>
            </div>
          )) || <p className="p-6 text-sm text-muted-foreground text-center">No open flags</p>}
        </div>
      </div>

      <div className="rounded-xl border">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold">Users Under Review</h2>
        </div>
        <div className="divide-y">
          {data?.suspiciousUsers?.map((user: any) => (
            <div key={user.id} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="font-medium">{user.name} ({user.email})</p>
                <p className="text-sm text-muted-foreground">Flags: {user.fraudFlags?.length} - Balance: ₦{Number(user.wallet?.availableBalance || 0).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => suspendUser(user.id)} className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600">
                  Suspend
                </button>
              </div>
            </div>
          )) || <p className="p-6 text-sm text-muted-foreground text-center">No users under review</p>}
        </div>
      </div>
    </div>
  );
}
