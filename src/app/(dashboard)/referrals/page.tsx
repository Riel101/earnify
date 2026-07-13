"use client";

import { useEffect, useState } from "react";
import { Users, Link as LinkIcon, Copy, DollarSign } from "lucide-react";
import toast from "react-hot-toast";

export default function ReferralsPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/referrals").then((r) => r.json()).then(setData);
  }, []);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Referrals</h1>
        <p className="text-muted-foreground">Earn 10% of your referrals' earnings</p>
      </div>

      <div className="rounded-xl border p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Your Referral Code</label>
          <div className="flex gap-2">
            <input
              readOnly
              value={data?.referralCode || "Loading..."}
              className="flex-1 rounded-lg border bg-muted px-3 py-2 text-sm font-mono"
            />
            <button
              onClick={() => copyToClipboard(data?.referralCode || "", "Referral code")}
              className="rounded-lg border px-3 py-2 hover:bg-accent"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Your Referral Link</label>
          <div className="flex gap-2">
            <input
              readOnly
              value={data?.referralLink || "Loading..."}
              className="flex-1 rounded-lg border bg-muted px-3 py-2 text-sm"
            />
            <button
              onClick={() => copyToClipboard(data?.referralLink || "", "Referral link")}
              className="rounded-lg border px-3 py-2 hover:bg-accent"
            >
              <LinkIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-5">
          <div className="flex items-center gap-2 text-blue-500">
            <Users className="h-5 w-5" />
            <span className="text-xs text-muted-foreground">Total Referrals</span>
          </div>
          <p className="mt-2 text-2xl font-bold">{data?.totalReferrals || 0}</p>
        </div>
        <div className="rounded-xl border p-5">
          <div className="flex items-center gap-2 text-green-500">
            <Users className="h-5 w-5" />
            <span className="text-xs text-muted-foreground">Active Referrals</span>
          </div>
          <p className="mt-2 text-2xl font-bold">{data?.activeReferrals || 0}</p>
        </div>
        <div className="rounded-xl border p-5">
          <div className="flex items-center gap-2 text-yellow-500">
            <DollarSign className="h-5 w-5" />
            <span className="text-xs text-muted-foreground">Referral Earnings</span>
          </div>
          <p className="mt-2 text-2xl font-bold">₦{Number(data?.totalEarnings || 0).toLocaleString()}</p>
        </div>
      </div>

      <div className="rounded-xl border">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold">Referral History</h2>
        </div>
        <div className="divide-y">
          {data?.referrals?.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">No referrals yet</p>
          ) : (
            data?.referrals?.map((ref: any) => (
              <div key={ref.id} className="flex items-center justify-between px-6 py-3">
                <div>
                  <p className="text-sm font-medium">{ref.referred.name}</p>
                  <p className="text-xs text-muted-foreground">{new Date(ref.createdAt).toLocaleDateString()}</p>
                </div>
                <span className="text-sm font-medium text-green-500">
                  ₦{Number(ref.earnings).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
