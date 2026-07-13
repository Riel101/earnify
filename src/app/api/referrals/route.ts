import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { referralCode: true },
    });

    const referrals = await prisma.referral.findMany({
      where: { referrerId: session.user.id },
      include: {
        referred: { select: { name: true, email: true, createdAt: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const totalEarnings = referrals.reduce((sum, r) => sum + Number(r.earnings), 0);
    const activeReferrals = referrals.filter((r) => r.status === "ACTIVE").length;

    return NextResponse.json({
      referralCode: user?.referralCode,
      referralLink: `${process.env.NEXTAUTH_URL}/register?ref=${user?.referralCode}`,
      totalReferrals: referrals.length,
      activeReferrals,
      totalEarnings,
      referrals,
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch referrals" }, { status: 500 });
  }
}
