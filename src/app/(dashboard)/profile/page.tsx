"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { User, Shield, Banknote, Mail, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import toast from "react-hot-toast";

const statusIcons: Record<string, any> = { ACTIVE: CheckCircle, SUSPENDED: XCircle, FRAUD_REVIEW: AlertTriangle };
const statusColors: Record<string, string> = { ACTIVE: "text-green-500", SUSPENDED: "text-red-500", FRAUD_REVIEW: "text-yellow-500" };

export default function ProfilePage() {
  const { data: session } = useSession();
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (form.newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    const res = await fetch("/api/auth/change-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      toast.success("Password changed successfully!");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } else {
      toast.error(data.error || "Failed to change password");
    }
  }

  const user = session?.user as any;
  const StatusIcon = statusIcons[user?.status] || CheckCircle;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-muted-foreground">Manage your account settings</p>
      </div>

      <div className="rounded-xl border p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <User className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-lg">{user?.name}</h2>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Mail className="h-3 w-3" />
              {user?.email}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <StatusIcon className={`h-5 w-5 ${statusColors[user?.status] || "text-green-500"}`} />
          <span className="text-sm font-medium">{user?.status || "ACTIVE"}</span>
        </div>
      </div>

      <div className="rounded-xl border p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Change Password
        </h2>
        <form onSubmit={handleChangePassword} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Current Password</label>
            <input
              type="password"
              required
              value={form.currentPassword}
              onChange={(e) => setForm({ ...form, currentPassword: e.target.value })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">New Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Confirm New Password</label>
            <input
              type="password"
              required
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Change Password
          </button>
        </form>
      </div>

      <div className="rounded-xl border p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Banknote className="h-5 w-5" />
          Payment Settings
        </h2>
        <p className="text-sm text-muted-foreground">
          Your payment details are managed during withdrawal requests.
        </p>
      </div>
    </div>
  );
}
