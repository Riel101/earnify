"use client";

import { useEffect, useState } from "react";
import { Plus, PauseCircle, PlayCircle, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminTasksPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", instructions: "", reward: "", category: "Surveys", timeEstimate: "", link: "" });

  useEffect(() => {
    fetch("/api/admin/tasks").then((r) => r.json()).then(setTasks);
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, reward: parseFloat(form.reward) }),
    });
    if (res.ok) {
      toast.success("Task created!");
      setShowForm(false);
      setForm({ title: "", description: "", instructions: "", reward: "", category: "Surveys", timeEstimate: "", link: "" });
      fetch("/api/admin/tasks").then((r) => r.json()).then(setTasks);
    } else {
      toast.error("Failed to create task");
    }
  }

  async function toggleStatus(task: any) {
    const newStatus = task.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
    const res = await fetch(`/api/admin/tasks/${task.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      toast.success(`Task ${newStatus === "ACTIVE" ? "activated" : "paused"}`);
      fetch("/api/admin/tasks").then((r) => r.json()).then(setTasks);
    }
  }

  async function deleteTask(id: string) {
    if (!confirm("Delete this task?")) return;
    const res = await fetch(`/api/admin/tasks/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Task deleted");
      fetch("/api/admin/tasks").then((r) => r.json()).then(setTasks);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Tasks</h1>
        <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" /> New Task
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="rounded-xl border p-6 space-y-4">
          <h2 className="font-semibold">Create Task</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm bg-background" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm bg-background">
                <option>Surveys</option>
                <option>App Installs</option>
                <option>Sign-Ups</option>
                <option>Videos</option>
                <option>Social Tasks</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full rounded-lg border px-3 py-2 text-sm bg-background" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1">Instructions</label>
              <textarea value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} rows={3} className="w-full rounded-lg border px-3 py-2 text-sm bg-background" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Reward (₦)</label>
              <input type="number" required value={form.reward} onChange={(e) => setForm({ ...form, reward: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm bg-background" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Time Estimate</label>
              <input value={form.timeEstimate} onChange={(e) => setForm({ ...form, timeEstimate: e.target.value })} placeholder="e.g. 5-10 mins" className="w-full rounded-lg border px-3 py-2 text-sm bg-background" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1">Task Link</label>
              <input value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} className="w-full rounded-lg border px-3 py-2 text-sm bg-background" />
            </div>
          </div>
          <button type="submit" className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Create Task</button>
        </form>
      )}

      <div className="rounded-xl border">
        <div className="divide-y">
          {tasks.map((task: any) => (
            <div key={task.id} className="flex items-center justify-between px-6 py-4">
              <div>
                <p className="font-medium">{task.title}</p>
                <p className="text-sm text-muted-foreground">₦{Number(task.reward).toLocaleString()} - {task.category} - {task._count?.completions || 0} completions</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleStatus(task)} className="rounded-lg p-2 hover:bg-accent">
                  {task.status === "ACTIVE" ? <PauseCircle className="h-4 w-4 text-yellow-500" /> : <PlayCircle className="h-4 w-4 text-green-500" />}
                </button>
                <button onClick={() => deleteTask(task.id)} className="rounded-lg p-2 hover:bg-accent hover:text-red-500">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
          {tasks.length === 0 && <p className="p-6 text-sm text-muted-foreground text-center">No tasks</p>}
        </div>
      </div>
    </div>
  );
}
