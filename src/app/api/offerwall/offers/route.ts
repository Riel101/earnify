import { auth } from "@/lib/auth";
import { fetchAllOffers } from "@/lib/offerwall";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const offers = await fetchAllOffers(session.user.id);
    return NextResponse.json(offers);
  } catch {
    return NextResponse.json({ error: "Failed to fetch offers" }, { status: 500 });
  }
}
