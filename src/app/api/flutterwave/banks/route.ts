import { getBanks } from "@/lib/flutterwave";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await getBanks("NG");
    if (result.status === "success") {
      return NextResponse.json(result.data);
    }
    return NextResponse.json({ error: result.message || "Failed to fetch banks" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Failed to fetch banks" }, { status: 500 });
  }
}
