"use client";

const cards = [
  { href:"/environment", tag:"META ANALYSIS", title:"環境分析", desc:"リーダー使用率・勝率・Top8・対面相性を集計", icon:"⌁" },
  { href:"/import", tag:"DATA INGESTION", title:"大会データ取り込み", desc:"大会結果CSVと対戦ログCSVを登録", icon:"⇧" },
  { href:"/sources", tag:"SOURCE CONTROL", title:"データソース", desc:"Limitless APIなどの接続状況を確認", icon:"◎" },
];
export default function Home() {
  return <main className="min-h-screen bg-[#090d16] px-5 py-8 text-slate-100 md:px-10">
    <div className="mx-auto max-w-6xl">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div><div className="text-xs font-bold tracking-[0.22em] text-cyan-300">ONE PIECE CARD</div><h1 className="mt-1 text-2xl font-black">META NEWS</h1><p className="mt-1 text-xs text-slate-500">RESEARCH & VIDEO STUDIO</p></div>
        <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs text-amber-200">データ接続・初期設定中</span>
      </header>
      <section className="relative mt-8 overflow-hidden rounded-3xl border border-cyan-300/15 bg-gradient-to-br from-[#13263a] via-[#111b2d] to-[#17152a] p-7 md:p-10">
        <div className="text-xs font-bold tracking-[0.2em] text-cyan-300">CARD GAME INTELLIGENCE</div>
        <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">大会データを、<br/>毎日の分析コンテンツへ。</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">大会結果・対戦ログを取り込み、リーダー別の使用率や勝率、対面相性を可視化するための運営基盤です。取得元とサンプル数を記録し、根拠のある分析を目指します。</p>
        <div className="mt-6 flex flex-wrap gap-2"><span className="rounded-lg bg-cyan-300 px-3 py-2 text-xs font-bold text-slate-950">Shorts 2本 / 日を目標</span><span className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200">横動画 1本 / 日を目標</span></div>
      </section>
      <section className="mt-7 grid gap-4 md:grid-cols-2">
        {cards.map(c=><a key={c.href} href={c.href} className="group rounded-2xl border border-white/10 bg-[#101827] p-6 transition hover:border-cyan-300/40 hover:bg-[#142033]"><div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[0.2em] text-cyan-300">{c.tag}</span><span className="text-2xl text-cyan-200">{c.icon}</span></div><h3 className="mt-4 text-xl font-bold">{c.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{c.desc}</p><div className="mt-5 text-sm font-semibold text-cyan-200">開く →</div></a>)}
      </section>
      <section className="mt-6 rounded-2xl border border-amber-300/15 bg-amber-300/[0.05] p-5"><h3 className="font-bold text-amber-100">データの取り扱い</h3><p className="mt-2 text-xs leading-6 text-slate-400">許可されたデータのみ登録してください。取得元・取得日時・対象期間・サンプル数を保持し、実測値と推定値を区別します。現在、統計値は未接続のため表示していません。</p></section>
      <footer className="mt-8 border-t border-white/10 pt-4 text-[10px] text-slate-600">ONE PIECE CARD META NEWS · VERSION 0.2.0</footer>
    </div>
  </main>;
}
