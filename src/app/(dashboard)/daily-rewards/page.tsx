"use client";

import { useState, useEffect } from "react";
import { Gift, Flame, Check } from "lucide-react";
import toast from "react-hot-toast";

const streakRewards = [
  { day: 1, reward: 50 },
  { day: 2, reward: 75 },
  { day: 3, reward: 100 },
  { day: 4, reward: 125 },
  { day: 5, reward: 150 },
  { day: 6, reward: 175 },
  { day: 7, reward: 250 },
];

export default function DailyRewardsPage() {
  const [claimed, setClaimed] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    fetch("/api/transactions?type=DAILY_BONUS")
      .then((r) => r.json())
      .then((txs) => {
        if (txs.length > 0) {
          const last = new Date(txs[0].createdAt);
          const today = new Date();
          const claimedToday = last.toDateString() === today.toDateString();
          setClaimed(claimedToday);
          if (!claimedToday) {
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            if (last.toDateString() === yesterday.toDateString()) {
              setCurrentStreak((prev) => Math.min(prev + 1, 7));
            } else {
              setCurrentStreak(0);
            }
          }
        }
      });
  }, []);

  async function handleClaim() {
    setClaiming(true);
    const res = await fetch("/api/daily-rewards/claim", { method: "POST" });
    const data = await res.json();

    if (res.ok) {
      toast.success(`Claimed ₦${data.dailyReward.reward}! Day ${data.streak}`);
      setClaimed(true);
      setCurrentStreak(data.streak);
    } else {
      toast.error(data.error || "Failed to claim");
    }
    setClaiming(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Daily Rewards</h1>
        <p className="text-muted-foreground">Check in daily and build your streak</p>
      </div>

      <div className="rounded-xl border p-8 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Gift className="h-10 w-10 text-primary" />
        </div>
        <h2 className="mt-4 text-xl font-bold">Daily Check-In</h2>
        {currentStreak > 0 && (
          <div className="mt-2 flex items-center justify-center gap-1 text-sm text-orange-500">
            <Flame className="h-4 w-4" />
            Day {currentStreak} Streak
          </div>
        )}
        <p className="mt-1 text-sm text-muted-foreground">
          {claimed ? "Come back tomorrow for your next reward!" : "Claim your daily reward!"}
        </p>

        <button
          onClick={handleClaim}
          disabled={claimed || claiming}
          className={`mt-6 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-sm font-medium ${
            claimed
              ? "bg-green-500 text-white cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          } disabled:opacity-50`}
        >
          {claimed ? (
            <><Check className="h-4 w-4" /> Claimed Today</>
          ) : claiming ? (
            "Claiming..."
          ) : (
            <><Gift className="h-4 w-4" /> Claim Reward</>
          )}
        </button>
      </div>

      <div className="rounded-xl border">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold">Reward Streak</h2>
        </div>
        <div className="grid grid-cols-7 divide-x">
          {streakRewards.map((sr) => (
            <div
              key={sr.day}
              className={`p-4 text-center ${
                currentStreak >= sr.day ? "bg-primary/5" : ""
              }`}
            >
              <p className="text-xs text-muted-foreground">Day {sr.day}</p>
              <p className={`mt-1 text-sm font-bold ${
                currentStreak >= sr.day ? "text-primary" : "text-muted-foreground"
              }`}>
                ₦{sr.reward}
              </p>
              {currentStreak >= sr.day && (
                <Check className="mx-auto mt-1 h-4 w-4 text-green-500" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
