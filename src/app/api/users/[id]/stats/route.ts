import { mockGetUserStats } from "@/lib/mockApi";
import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const stats = await mockGetUserStats(id);
    return NextResponse.json(stats);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bilinmeyen hata";
    return NextResponse.json({ message }, { status: 404 });
  }
}
