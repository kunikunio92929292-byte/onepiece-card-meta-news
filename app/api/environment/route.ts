import { NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseServerConfigured } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isSupabaseServerConfigured()) return NextResponse.json({ configured: false, entries: [], matchups: [], importCount: 0 });
  try {
    const db = getSupabaseAdmin();
    const [{ data: entries, error: entriesError }, { data: matches, error: matchesError }, { count, error: countError }] = await Promise.all([
      db.from("tournament_entries").select("leader,wins,losses,draws,placement,event_name,event_date,source_name,source_url,region"),
      db.from("tournament_matches").select("player1_leader,player2_leader,winner,event_name,event_date,source_name,source_url,region"),
      db.from("import_runs").select("*", { count: "exact", head: true }).eq("status", "completed"),
    ]);
    if (entriesError) throw entriesError;
    if (matchesError) throw matchesError;
    if (countError) throw countError;
    const leaderMap = new Map<string,{entries:number;wins:number;losses:number;draws:number;top:number}>();
    for (const e of entries ?? []) {
      const item = leaderMap.get(e.leader) ?? { entries:0,wins:0,losses:0,draws:0,top:0 };
      item.entries++;
      item.wins += e.wins ?? 0; item.losses += e.losses ?? 0; item.draws += e.draws ?? 0;
      if (e.placement && e.placement <= 8) item.top++;
      leaderMap.set(e.leader,item);
    }
    const leaders = [...leaderMap.entries()].map(([leader,v]) => ({
      leader, entries:v.entries, wins:v.wins, losses:v.losses, draws:v.draws, top8:v.top,
      usageRate: (entries?.length ?? 0) ? v.entries / entries!.length * 100 : 0,
      winRate: (v.wins+v.losses+v.draws) ? (v.wins + v.draws/2) / (v.wins+v.losses+v.draws) * 100 : null,
    })).sort((a,b)=>b.entries-a.entries);
    const matchupMap = new Map<string,{games:number;wins:number;losses:number;draws:number}>();
    for (const m of matches ?? []) {
      const key = [m.player1_leader,m.player2_leader].sort((a,b)=>a.localeCompare(b)).join("|||");
      const item = matchupMap.get(key) ?? {games:0,wins:0,losses:0,draws:0};
      item.games++;
      if (m.winner === "draw") item.draws++;
      else if ((m.winner === "player1" && m.player1_leader === key.split("|||")[0]) || (m.winner === "player2" && m.player2_leader === key.split("|||")[0])) item.wins++;
      else item.losses++;
      matchupMap.set(key,item);
    }
    const matchups = [...matchupMap.entries()].map(([key,v])=>({
      leaders:key.split("|||"),...v, firstLeaderWinRate:(v.games ? (v.wins+v.draws/2)/v.games*100 : 0),
    })).sort((a,b)=>b.games-a.games);
    const provenance = {
      entryRows: entries?.length ?? 0, matchRows: matches?.length ?? 0,
      latestEventDate: [...(entries ?? []).map(x=>x.event_date),...(matches ?? []).map(x=>x.event_date)].sort().at(-1) ?? null,
      sources: [...new Set([...(entries ?? []).map(x=>x.source_name),...(matches ?? []).map(x=>x.source_name)])],
    };
    return NextResponse.json({ configured:true, leaders, matchups, importCount:count ?? 0, provenance });
  } catch (error) {
    const message = error instanceof Error ? error.message : "集計エラー";
    return NextResponse.json({ configured:true, error:message }, { status:500 });
  }
}
