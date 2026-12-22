import { NextResponse } from "next/server";
import { isSupabaseServerConfigured } from "@/lib/supabase-admin";

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: "onepiece-card-meta-news",
    status: "初期構築済み",
    supabaseConfigured: isSupabaseServerConfigured(),
  });
}
