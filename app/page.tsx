"use client";

import { useState } from "react";

const navItems = ["ダッシュボード", "環境分析", "カード相場", "動画制作", "投稿管理", "データソース"];
const metrics = [
  { label: "大会データ", value: "未接続", note: "データソース設定待ち" },
  { label: "分析対象リーダー", value: "—", note: "実データ取得後に表示" },
  { label: "相場トラッキング", value: "未接続", note: "価格データ連携待ち" },
  { label: "公開待ち動画", value: "0", note: "制作キューは空です" },
];

export default function Home() {
  const [active, setActive] = useState("ダッシュボード");
  return (
    <main className="min-h-screen">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0c1220] p-5 lg:block">
          <div className="mb-10">
            <div className="text-xs font-bold tracking-[0.22em] text-cyan-300">ONE PIECE CARD</div>
            <div className="mt-1 text-xl font-black tracking-tight">META NEWS</div>
            <div className="mt-2 text-xs text-slate-500">RESEARCH & VIDEO STUDIO</div>
          </div>
          <div className="mb-3 text-[10px] font-bold tracking-[0.2em] text-slate-500">WORKSPACE</div>
          <nav className="space-y-1">
            {navItems.map((item, i) => (
              <button key={item} onClick={() => setActive(item)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${active === item ? "bg-cyan-300/10 font-semibold text-cyan-200 ring-1 ring-cyan-300/20" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
                <span className="w-5 text-center text-xs">{["◫", "⌁", "◈", "▶", "◷", "◎"][i]}</span>{item}
              </button>
            ))}
          </nav>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-xs font-semibold text-slate-300">自動運営ステータス</div>
            <div className="mt-3 flex items-center gap-2 text-xs text-amber-300"><span className="h-2 w-2 rounded-full bg-amber-300" />初期セットアップ中</div>
            <p className="mt-2 text-[11px] leading-5 text-slate-500">データソースと各種APIを接続すると自動処理を開始できます。</p>
          </div>
          <div className="absolute bottom-5 text-[10px] text-slate-600">VERSION 0.1.0 · PRIVATE WORKSPACE</div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 md:px-8">
            <div>
              <div className="text-xs text-slate-500">ワークスペース / {active}</div>
              <h1 className="mt-1 text-lg font-bold">{active}</h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-xs text-amber-200">データ未接続</span>
              <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400">JST</span>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-6 p-5 md:p-8">
            <div className="relative overflow-hidden rounded-3xl border border-cyan-300/15 bg-gradient-to-br from-[#13263a] via-[#111b2d] to-[#17152a] p-6 md:p-8">
              <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
              <div className="relative max-w-2xl">
                <div className="text-xs font-bold tracking-[0.2em] text-cyan-300">CARD GAME INTELLIGENCE</div>
                <h2 className="mt-3 text-2xl font-black leading-tight md:text-3xl">環境分析から動画公開まで、<br className="hidden sm:block" />ひとつの場所で。</h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">大会メタ、デッキ採用傾向、カード市場の動きを集約し、毎日の動画コンテンツ制作につなげる運営基盤です。</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-lg bg-cyan-300 px-3 py-2 text-xs font-bold text-slate-950">目標：Shorts 2本 / 日</span>
                  <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200">横動画 1本 / 日</span>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map((m) => <div key={m.label} className="rounded-2xl border border-white/10 bg-[#101827] p-5">
                <div className="text-xs text-slate-500">{m.label}</div>
                <div className="mt-3 text-2xl font-bold">{m.value}</div>
                <div className="mt-2 text-[11px] text-slate-500">{m.note}</div>
              </div>)}
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.35fr_1fr]">
              <div className="rounded-2xl border border-white/10 bg-[#101827] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div><h3 className="font-bold">分析パイプライン</h3><p className="mt-1 text-xs text-slate-500">データ収集から動画化までの処理状況</p></div>
                  <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] text-slate-400">準備中</span>
                </div>
                <div className="mt-5 space-y-3">
                  {[
                    ["01", "データ収集", "大会結果・デッキリスト・カード価格", "未設定"],
                    ["02", "環境 / 市場分析", "使用率・勝率・対面・採用率・価格推移", "待機中"],
                    ["03", "台本・ナレーション", "Shorts / 横動画の構成と音声", "待機中"],
                    ["04", "動画生成・公開", "字幕・画像・グラフ・YouTube投稿", "待機中"],
                  ].map(([n, title, desc, status]) => <div key={n} className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-300/10 text-xs font-bold text-cyan-200">{n}</div>
                    <div className="min-w-0 flex-1"><div className="text-sm font-semibold">{title}</div><div className="mt-1 text-[11px] text-slate-500">{desc}</div></div>
                    <span className="shrink-0 text-[10px] text-slate-500">{status}</span>
                  </div>)}
                </div>
              </div>

              <div className="space-y-5">
                <div className="rounded-2xl border border-white/10 bg-[#101827] p-5">
                  <h3 className="font-bold">今日のコンテンツ枠</h3>
                  <p className="mt-1 text-xs text-slate-500">目標本数。実際の投稿数ではありません。</p>
                  <div className="mt-5 space-y-4">
                    {[["Shorts", "2本", "30〜60秒"], ["横動画", "1本", "5〜10分"]].map(([name, count, length]) => <div key={name} className="flex items-center justify-between border-b border-white/[0.07] pb-3 last:border-0 last:pb-0"><div><div className="text-sm font-semibold">{name}</div><div className="mt-1 text-[11px] text-slate-500">{length}</div></div><div className="text-xl font-bold text-cyan-200">{count}</div></div>)}
                  </div>
                </div>
                <div className="rounded-2xl border border-amber-300/15 bg-amber-300/[0.05] p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-amber-100"><span>ⓘ</span> データの信頼性について</div>
                  <p className="mt-2 text-xs leading-5 text-slate-400">取得元・取得日時・対象期間・サンプル数を記録します。許可のないスクレイピングは行わず、実測値と推定値を分けて表示します。</p>
                </div>
              </div>
            </div>
            <footer className="border-t border-white/10 pt-4 text-[10px] leading-5 text-slate-600">ONE PIECE CARD META NEWS · 初期UI · 表示項目は実データ未接続の状態です。</footer>
          </div>
        </section>
      </div>
    </main>
  );
}
