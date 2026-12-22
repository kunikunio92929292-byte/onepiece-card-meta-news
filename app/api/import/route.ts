import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseServerConfigured } from "@/lib/supabase-admin";
import { parseCsv, required } from "@/lib/csv";

export const runtime = "nodejs";
export const maxDuration = 30;

const text = (row: Record<string,string>, key: string) => row[key]?.trim() || null;
const number = (row: Record<string,string>, key: string, line: number, fallback = 0) => {
  const raw = row[key]?.trim();
  if (!raw) return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 0) throw new Error(`${line}行目: 「${key}」は0以上の整数で入力してください。`);
  return value;
};

export async function POST(request: NextRequest) {
  try {
    const configuredSecret = process.env.IMPORT_API_SECRET;
    const form = await request.formData();
    const submittedSecret = String(form.get("import_secret") || "");
    if (!configuredSecret || submittedSecret !== configuredSecret) {
      return NextResponse.json({ error: "取込用パスワードが違うか、IMPORT_API_SECRETが未設定です。" }, { status: 401 });
    }
    if (!isSupabaseServerConfigured()) {
      return NextResponse.json({ error: "Supabase未設定です。.env.local / Vercel環境変数を設定してください。" }, { status: 503 });
    }
    const file = form.get("file");
    const type = String(form.get("type") || "");
    const sourceName = String(form.get("source_name") || "").trim();
    const sourceUrl = String(form.get("source_url") || "").trim() || null;
    const eventName = String(form.get("event_name") || "").trim();
    const eventDate = String(form.get("event_date") || "").trim();
    const region = String(form.get("region") || "JP").trim();
    if (!(file instanceof File)) return NextResponse.json({ error: "CSVファイルを選択してください。" }, { status: 400 });
    if (type !== "entries" && type !== "matches") return NextResponse.json({ error: "取込形式が不正です。" }, { status: 400 });
    if (!sourceName || !eventName || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      return NextResponse.json({ error: "大会名・大会日・データ出典を入力してください。" }, { status: 400 });
    }
    if (sourceUrl && !/^https?:\/\//i.test(sourceUrl)) return NextResponse.json({ error: "出典URLはhttp://またはhttps://で入力してください。" }, { status: 400 });
    if (file.size > 2_000_000) return NextResponse.json({ error: "CSVは2MB以下にしてください。" }, { status: 413 });
    const rows = parseCsv(await file.text());
    if (rows.length > 5000) return NextResponse.json({ error: "1回の取込上限は5,000行です。" }, { status: 400 });

    const records = rows.map((row, index) => {
      const line = index + 2;
      const common = { event_name:eventName,event_date:eventDate,source_name:sourceName,source_url:sourceUrl,region };
      if (type === "entries") return {
        ...common,
        player_name: required(row,"player_name",line),
        leader: required(row,"leader",line),
        placement: number(row,"placement",line,0) || null,
        wins: number(row,"wins",line), losses:number(row,"losses",line), draws:number(row,"draws",line),
        player_count:number(row,"player_count",line,0) || null,
        format:text(row,"format"), notes:text(row,"notes"),
      };
      const winner = required(row,"winner",line);
      if (!["player1","player2","draw"].includes(winner)) throw new Error(`${line}行目: winnerはplayer1/player2/drawのいずれかです。`);
      return {
        ...common,
        round_number:number(row,"round_number",line,0) || null,
        player1:required(row,"player1",line), player1_leader:required(row,"player1_leader",line),
        player2:required(row,"player2",line), player2_leader:required(row,"player2_leader",line), winner,
      };
    });

    const admin = getSupabaseAdmin();
    const {data:run,error:runError} = await admin.from("import_runs").insert({
      import_type:type,source_name:sourceName,source_url:sourceUrl,event_name:eventName,
      event_date:eventDate,region,row_count:records.length,status:"processing",
    }).select("id").single();
    if (runError || !run) throw new Error(runError?.message || "取込履歴を作成できませんでした。");
    const table = type === "entries" ? "tournament_entries" : "tournament_matches";
    const batchSize = 500;
    for (let start=0; start<records.length; start+=batchSize) {
      const batch = records.slice(start,start+batchSize).map(record=>({...record,import_run_id:run.id}));
      const {error} = await admin.from(table).insert(batch);
      if (error) {
        await admin.from(table).delete().eq("import_run_id",run.id);
        await admin.from("import_runs").update({status:"failed"}).eq("id",run.id);
        throw new Error(error.message);
      }
    }
    await admin.from("import_runs").update({status:"completed"}).eq("id",run.id);
    return NextResponse.json({ok:true,imported:records.length,importRunId:run.id});
  } catch(error) {
    const message = error instanceof Error ? error.message : "予期しないエラーが発生しました。";
    return NextResponse.json({error:message},{status:400});
  }
}
