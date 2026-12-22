"use client";

import { useEffect, useState } from "react";

type Data = { configured:boolean; leaders?:{leader:string;entries:number;wins:number;losses:number;draws:number;top8:number;usageRate:number;winRate:number|null}[]; matchups?:{leaders:string[];games:number;wins:number;losses:number;draws:number;firstLeaderWinRate:number}[]; importCount?:number; provenance?:{entryRows:number;matchRows:number;latestEventDate:string|null;sources:string[]}; error?:string };
export default function EnvironmentPage() {
  const [data,setData] = useState<Data|null>(null);
  const [loading,setLoading] = useState(true);
  useEffect(()=>{ fetch("/api/environment").then(r=>r.json()).then(setData).catch(()=>setData({configured:false})).finally(()=>setLoading(false)); },[]);
  return <main className="min-h-screen bg-[#090d16] px-5 py-8 text-slate-100 md:px-10"><div className="mx-auto max-w-6xl">
    <a href="/" className="text-sm text-cyan-300 hover:underline">← ダッシュボードへ戻る</a>
    <div className="mt-6"><div className="text-xs font-bold tracking-[0.2em] text-cyan-300">META ANALYSIS</div><h1 className="mt-2 text-3xl font-black">環境分析</h1><p className="mt-3 text-sm text-slate-400">取り込んだ大会結果と対戦ログを集計します。</p></div>
    {loading?<p className="mt-8 text-sm text-slate-400">集計中...</p>:!data?.configured?<div className="mt-8 rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] p-6"><h2 className="font-bold text-amber-100">Supabaseの接続待ち</h2><p className="mt-2 text-sm leading-6 text-slate-400">Supabaseプロジェクトを作成し、SQLマイグレーションを実行して環境変数を設定すると、ここに実データが表示されます。</p><a className="mt-4 inline-block text-sm text-cyan-300 underline" href="/import">大会データ取り込みへ</a></div>:data.error?<p className="mt-8 text-sm text-red-300">{data.error}</p>:<>
      <div className="mt-7 grid gap-3 sm:grid-cols-3"><Metric label="取込履歴" value={String(data.importCount??0)} /><Metric label="大会結果行" value={String(data.provenance?.entryRows??0)} /><Metric label="対戦ログ行" value={String(data.provenance?.matchRows??0)} /></div>
      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-[#101827] p-5"><h2 className="font-bold">リーダー別集計</h2><p className="mt-1 text-xs text-slate-500">使用率は登録プレイヤー行に占める割合。勝率は勝ち＋引き分け0.5換算。</p><div className="mt-4 overflow-x-auto"><table className="w-full text-left text-xs"><thead className="text-slate-500"><tr><th className="pb-3">リーダー</th><th className="pb-3">件数</th><th className="pb-3">使用率</th><th className="pb-3">勝率</th><th className="pb-3">Top8</th></tr></thead><tbody>{(data.leaders??[]).map(x=><tr key={x.leader} className="border-t border-white/[0.07]"><td className="py-3 font-semibold">{x.leader}</td><td>{x.entries}</td><td>{x.usageRate.toFixed(1)}%</td><td>{x.winRate===null?"—":x.winRate.toFixed(1)+"%"}</td><td>{x.top8}</td></tr>)}</tbody></table>{!data.leaders?.length&&<p className="py-6 text-center text-slate-500">大会結果データがまだありません。</p>}</div></section>
        <section className="rounded-2xl border border-white/10 bg-[#101827] p-5"><h2 className="font-bold">対面相性</h2><p className="mt-1 text-xs text-slate-500">両リーダー間の対戦ログから集計。サンプル数を必ず確認してください。</p><div className="mt-4 space-y-2">{(data.matchups??[]).map((m,i)=><div key={i} className="rounded-xl border border-white/[0.07] p-3"><div className="flex justify-between gap-3 text-sm"><strong>{m.leaders.join(" vs ")}</strong><span className="text-cyan-200">{m.games}試合</span></div><div className="mt-2 text-xs text-slate-400">{m.leaders[0]}側の勝率（暫定集計）：{m.firstLeaderWinRate.toFixed(1)}% · 勝 {m.wins} / 負 {m.losses} / 分 {m.draws}</div></div>)}{!data.matchups?.length&&<p className="py-6 text-center text-slate-500">対戦ログデータがまだありません。</p>}</div></section>
      </div>
      <p className="mt-5 text-xs leading-6 text-slate-500">最終大会日：{data.provenance?.latestEventDate??"—"} ／ 出典：{data.provenance?.sources?.join("、")||"—"}。同一大会・同一プレイヤーの重複登録は集計に影響します。取込前にデータを確認してください。</p>
    </>}
    <a href="/import" className="mt-6 inline-block rounded-xl bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950">大会データを取り込む</a>
  </div></main>;
}
function Metric({label,value}:{label:string;value:string}) { return <div className="rounded-xl border border-white/10 bg-[#101827] p-4"><div className="text-xs text-slate-500">{label}</div><div className="mt-2 text-2xl font-bold">{value}</div></div>; }
