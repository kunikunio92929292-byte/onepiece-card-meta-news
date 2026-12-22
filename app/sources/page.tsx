"use client";

import { useState } from "react";

type Result = {ok:boolean;connected?:boolean;supportedGameFound?:boolean;checkedAt?:string;note?:string;error?:string;message?:string;results?:{game:{id:string;name:string};tournaments:Record<string,unknown>[]}[];games?:{id?:string;name?:string}[]};
export default function SourcesPage() {
  const [result,setResult]=useState<Result|null>(null);
  const [busy,setBusy]=useState(false);
  async function check() {
    setBusy(true);setResult(null);
    try { const r=await fetch("/api/sources/limitless",{cache:"no-store"}); const data=await r.json();setResult(data); }
    catch(e){setResult({ok:false,error:e instanceof Error?e.message:"接続に失敗しました"});}
    finally{setBusy(false);}
  }
  return <main className="min-h-screen bg-[#090d16] px-5 py-8 text-slate-100 md:px-10"><div className="mx-auto max-w-5xl">
    <a href="/" className="text-sm text-cyan-300 hover:underline">← ダッシュボードへ戻る</a>
    <div className="mt-6"><div className="text-xs font-bold tracking-[0.2em] text-cyan-300">DATA SOURCES</div><h1 className="mt-2 text-3xl font-black">データソース</h1><p className="mt-3 text-sm text-slate-400">取得元ごとの対応状況と接続確認を管理します。</p></div>
    <section className="mt-7 rounded-2xl border border-white/10 bg-[#101827] p-5 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="text-xs font-bold tracking-wider text-cyan-300">TOURNAMENT DATA</div><h2 className="mt-2 text-xl font-bold">Limitless Tournament API</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">大会一覧・順位表・対戦情報の取得候補。APIドキュメント上でONE PIECEカードゲームが対応タイトルに含まれています。</p><a href="https://docs.limitlesstcg.com/developer.html" target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs text-cyan-300 underline">公式APIドキュメント</a></div><button onClick={check} disabled={busy} className="rounded-xl bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 disabled:opacity-50">{busy?"接続確認中...":"API接続を確認"}</button></div>
      {result&&<div className="mt-5 rounded-xl border border-white/10 bg-[#0b1220] p-4"><div className={`text-sm font-semibold ${result.ok?"text-emerald-300":"text-red-300"}`}>{result.ok?"接続確認結果":"接続エラー"}</div><p className="mt-2 text-sm text-slate-300">{result.error||result.message||"APIに接続しました。"}</p>{result.checkedAt&&<p className="mt-1 text-xs text-slate-500">確認日時：{new Date(result.checkedAt).toLocaleString("ja-JP")}</p>}
      {result.results?.map(group=><div key={group.game.id} className="mt-4"><div className="text-sm font-bold">{group.game.name} <span className="text-xs font-normal text-slate-500">({group.game.id})</span></div><div className="mt-2 space-y-2">{group.tournaments.map((t,i)=><div key={String(t.id??i)} className="rounded-lg border border-white/[0.07] p-3"><div className="text-sm font-semibold">{String(t.name??"名称未設定")}</div><div className="mt-1 text-xs text-slate-500">{String(t.date??"日付不明")} · 参加者 {String(t.players??"不明")}人 · ID {String(t.id??"—")}</div></div>)}{!group.tournaments.length&&<p className="text-xs text-slate-500">公開大会が見つかりませんでした。</p>}</div></div>)}
      {result.note&&<p className="mt-3 text-xs leading-5 text-slate-500">{result.note}</p>}</div>}
    </section>
    <section className="mt-5 rounded-2xl border border-white/10 bg-[#101827] p-5"><div className="text-xs font-bold tracking-wider text-violet-300">CARD MASTER DATA</div><h2 className="mt-2 text-lg font-bold">カードデータベース候補</h2><p className="mt-2 text-sm leading-6 text-slate-400">カード番号・名称・色・コストなどのマスターデータ候補。大会メタや日本国内の販売価格データとは別管理にします。</p><a href="https://cards.optcg.ch/docs/api" target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs text-cyan-300 underline">コミュニティAPIのドキュメント</a><p className="mt-2 text-xs text-slate-500">外部サービスの利用条件・対応言語・更新頻度を確認してから自動同期します。</p></section>
    <section className="mt-5 rounded-xl border border-amber-300/15 bg-amber-300/[0.05] p-4 text-xs leading-6 text-slate-400"><strong className="text-amber-100">重要：</strong>API接続テストは読み取りのみです。データの永続保存・定期同期はまだ有効化していません。利用条件とデータの再利用範囲を確認してから実装します。</section>
  </div></main>;
}
