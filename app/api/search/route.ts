import { NextResponse } from "next/server";
import { searchQuran } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const mode = (searchParams.get("mode") as "normalized" | "uthmani") || "normalized";

  if (!q) return NextResponse.json({ results: [] });

  try {
    const results = searchQuran(q, mode, 50);
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [], error: "DB not available" });
  }
}