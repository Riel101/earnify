"use client";

import { useEffect, useState } from "react";
import { Search, Shield, Ban, CheckCircle, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const params = search ? `?search=${encodeURIComponent(search)}` : "";
    fetch(`/api/admin/users${params}`).then((r) => r.json()).then(setUsers);
  }, [search]);

  async function updateUser(id: string, data: any) {
    const res = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      toast.success("User updated");
      setUsers((prev) => prev.map((u) => u.id === id ? { ...u, ...data } : u));
    } else {
      toast.error("Failed to update user");
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Users</h1>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users by name or email..."
          className="w-full rounded-lg border border-input bg-background pl-10 pr-3 py-2 text-sm"
        />
      </div>

      <div className="rounded-xl border">
        <div className="divide-y">
          {users.map((user: any) => (
            <div key={user.id} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Wallet: ₦{Number(user.wallet?.availableBalance || 0).toLocaleString()} available
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  user.status === "ACTIVE" ? "bg-green-500/10 text-green-500" :
                  user.status === "SUSPENDED" ? "bg-red-500/10 text-red-500" :
                  "bg-yellow-500/10 text-yellow-500"
                }`}>{user.status}</span>
                {user.status !== "ACTIVE" && (
                  <button onClick={() => updateUser(user.id, { status: "ACTIVE" })} className="rounded-lg p-2 text-green-500 hover:bg-green-500/10" title="Activate">
                    <CheckCircle className="h-4 w-4" />
                  </button>
                )}
                {user.status !== "SUSPENDED" && (
                  <button onClick={() => updateUser(user.id, { status: "SUSPENDED" })} className="rounded-lg p-2 text-red-500 hover:bg-red-500/10" title="Suspend">
                    <Ban className="h-4 w-4" />
                  </button>
                )}
                {user.status !== "FRAUD_REVIEW" && (
                  <button onClick={() => updateUser(user.id, { status: "FRAUD_REVIEW" })} className="rounded-lg p-2 text-yellow-500 hover:bg-yellow-500/10" title="Flag for fraud">
                    <AlertTriangle className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
          {users.length === 0 && (
            <p className="p-6 text-sm text-muted-foreground text-center">No users found</p>
          )}
        </div>
      </div>
    </div>
  );
}
