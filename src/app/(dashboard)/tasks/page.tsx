"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, DollarSign, ExternalLink, ClipboardList, Smartphone, Users, Video, Globe } from "lucide-react";

const categoryIcons: Record<string, any> = {
  Surveys: ClipboardList,
  "App Installs": Smartphone,
  "Sign-Ups": Users,
  Videos: Video,
  "Social Tasks": Globe,
};

const categoryColors: Record<string, string> = {
  Surveys: "bg-blue-500/10 text-blue-500",
  "App Installs": "bg-green-500/10 text-green-500",
  "Sign-Ups": "bg-purple-500/10 text-purple-500",
  Videos: "bg-orange-500/10 text-orange-500",
  "Social Tasks": "bg-pink-500/10 text-pink-500",
};

export default function TasksPage() {
  const { data: session } = useSession();
  const [tasks, setTasks] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    fetch("/api/tasks").then((res) => res.json()).then(setTasks);
  }, []);

  const categories = ["All", ...new Set(tasks.map((t) => t.category))];
  const filtered = selectedCategory === "All" ? tasks : tasks.filter((t) => t.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tasks</h1>
        <p className="text-muted-foreground">Complete tasks and earn rewards</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((task: any) => {
          const Icon = categoryIcons[task.category] || ClipboardList;
          const colorClass = categoryColors[task.category] || "bg-gray-500/10 text-gray-500";
          return (
            <Link
              key={task.id}
              href={`/tasks/${task.id}`}
              className="rounded-xl border p-5 transition-colors hover:border-primary/50"
            >
              <div className="flex items-start justify-between">
                <div className={`rounded-lg p-2 ${colorClass}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="flex items-center gap-1 text-sm font-medium text-green-500">
                  <DollarSign className="h-4 w-4" />
                  {Number(task.reward).toLocaleString()}
                </span>
              </div>
              <h3 className="mt-3 font-semibold">{task.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{task.description}</p>
              {task.timeEstimate && (
                <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {task.timeEstimate}
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
