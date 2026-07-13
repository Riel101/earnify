import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }
    return NextResponse.json(task);
  } catch {
    return NextResponse.json({ error: "Failed to fetch task" }, { status: 500 });
  }
}

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    const existing = await prisma.taskCompletion.findFirst({
      where: { userId: session.user.id, taskId: id },
    });
    if (existing) {
      return NextResponse.json({ error: "Task already completed or pending" }, { status: 409 });
    }

    const completion = await prisma.taskCompletion.create({
      data: {
        userId: session.user.id,
        taskId: id,
        reward: task.reward,
        status: "PENDING",
      },
    });

    await prisma.wallet.update({
      where: { userId: session.user.id },
      data: { pendingBalance: { increment: task.reward } },
    });

    await prisma.transaction.create({
      data: {
        userId: session.user.id,
        type: "TASK_REWARD",
        amount: task.reward,
        description: `Task reward: ${task.title}`,
        reference: completion.id,
      },
    });

    return NextResponse.json({ success: true, completion }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to complete task" }, { status: 500 });
  }
}
