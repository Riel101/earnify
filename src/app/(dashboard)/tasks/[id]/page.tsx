"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, DollarSign, ArrowLeft, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";

export default function TaskDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [task, setTask] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/tasks/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTask(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  async function handleStart() {
    if (task.link) {
      window.open(task.link, "_blank");
    }
  }

  async function handleComplete() {
    setSubmitting(true);
    const res = await fetch(`/api/tasks/${id}`, { method: "POST" });
    const data = await res.json();

    if (res.ok) {
      toast.success("Task submitted for verification!");
      router.refresh();
    } else {
      toast.error(data.error || "Failed to submit");
    }
    setSubmitting(false);
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="h-4 w-96 animate-pulse rounded bg-muted" />
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (!task) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold">Task not found</h2>
        <p className="mt-2 text-muted-foreground">This task may have been removed.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to tasks
      </button>

      <div>
        <h1 className="text-2xl font-bold">{task.title}</h1>
        <p className="mt-1 text-muted-foreground">{task.description}</p>
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2 rounded-lg bg-green-500/10 px-4 py-2 text-sm font-medium text-green-500">
          <DollarSign className="h-4 w-4" />
          Reward: ₦{Number(task.reward).toLocaleString()}
        </div>
        {task.timeEstimate && (
          <div className="flex items-center gap-2 rounded-lg bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-500">
            <Clock className="h-4 w-4" />
            {task.timeEstimate}
          </div>
        )}
        <div className="rounded-lg bg-muted px-4 py-2 text-sm text-muted-foreground">
          {task.category}
        </div>
      </div>

      {task.instructions && (
        <div className="rounded-xl border p-6">
          <h2 className="font-semibold mb-3">Instructions</h2>
          <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
            {task.instructions}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        {task.link && (
          <button
            onClick={handleStart}
            className="inline-flex items-center gap-2 rounded-lg border px-6 py-2.5 text-sm font-medium hover:bg-accent"
          >
            Start Task <ExternalLink className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={handleComplete}
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit Completion"}
        </button>
      </div>
    </div>
  );
}
