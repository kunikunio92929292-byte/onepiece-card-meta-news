import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true, app: "onepiece-card-meta-news", status: "初期構築済み" });
}
