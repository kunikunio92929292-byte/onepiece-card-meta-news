import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const base = "https://play.limitlesstcg.com/api";
    const gamesResponse = await fetch(`${base}/games`, { signal: controller.signal, headers: { Accept: "application/json" }, cache: "no-store" });
    if (!gamesResponse.ok) throw new Error(`Limitless games API returned HTTP ${gamesResponse.status}`);
    const games = await gamesResponse.json();
    if (!Array.isArray(games)) throw new Error("Limitless APIのゲーム一覧形式を確認できませんでした。");
    const matches = games.filter((game: {id?:string;name?:string}) => /one\s*piece/i.test(game.name ?? ""));
    if (!matches.length) {
      return NextResponse.json({ ok:true, connected:true, supportedGameFound:false, message:"APIには接続できましたが、One PieceのゲームIDを一覧から特定できませんでした。", games:games.map((g: {id?:string;name?:string})=>({id:g.id,name:g.name})) });
    }
    const all: {game:{id:string;name:string};tournaments:unknown[]}[] = [];
    for (const game of matches as {id:string;name:string}[]) {
      const url = new URL(`${base}/tournaments`);
      url.searchParams.set("game",game.id);
      url.searchParams.set("limit","30");
      const response = await fetch(url, { signal:controller.signal, headers:{Accept:"application/json"}, cache:"no-store" });
      if (!response.ok) throw new Error(`Limitless tournaments API returned HTTP ${response.status}`);
      const tournaments = await response.json();
      all.push({game,tournaments:Array.isArray(tournaments)?tournaments:[]});
    }
    return NextResponse.json({ok:true,connected:true,supportedGameFound:true,results:all,checkedAt:new Date().toISOString(),note:"これは接続確認用の読み取りです。大会データはまだデータベースへ保存していません。"});
  } catch(error) {
    const message = error instanceof Error ? error.message : "Limitless API接続エラー";
    return NextResponse.json({ok:false,error:message}, {status:502});
  } finally {
    clearTimeout(timeout);
  }
}
