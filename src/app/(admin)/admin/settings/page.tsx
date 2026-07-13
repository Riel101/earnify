"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const defaultSettings = {
  minimum_withdrawal: "500",
  referral_percentage: "10",
  daily_reward_base: "50",
  daily_reward_max: "250",
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>(defaultSettings);

  useEffect(() => {
    fetch("/api/admin/settings").then((r) => r.json()).then((data) => {
      setSettings({ ...defaultSettings, ...data });
    });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });

    if (res.ok) {
      toast.success("Settings saved!");
    } else {
      toast.error("Failed to save settings");
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <form onSubmit={handleSave} className="rounded-xl border p-6 space-y-4 max-w-lg">
        <div>
          <label className="block text-sm font-medium mb-1">Minimum Withdrawal Amount (₦)</label>
          <input
            type="number"
            value={settings.minimum_withdrawal}
            onChange={(e) => setSettings({ ...settings, minimum_withdrawal: e.target.value })}
            className="w-full rounded-lg border px-3 py-2 text-sm bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Referral Percentage (%)</label>
          <input
            type="number"
            value={settings.referral_percentage}
            onChange={(e) => setSettings({ ...settings, referral_percentage: e.target.value })}
            className="w-full rounded-lg border px-3 py-2 text-sm bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Daily Reward Base Amount (₦)</label>
          <input
            type="number"
            value={settings.daily_reward_base}
            onChange={(e) => setSettings({ ...settings, daily_reward_base: e.target.value })}
            className="w-full rounded-lg border px-3 py-2 text-sm bg-background"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Daily Reward Max Amount (₦)</label>
          <input
            type="number"
            value={settings.daily_reward_max}
            onChange={(e) => setSettings({ ...settings, daily_reward_max: e.target.value })}
            className="w-full rounded-lg border px-3 py-2 text-sm bg-background"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}
