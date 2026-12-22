"use client";

import { useState } from "react";

const entryHeaders = "player_name,leader,placement,wins,losses,draws,player_count,format,notes";
const matchHeaders = "round_number,player1,player1_leader,player2,player2_leader,winner";
const entrySample = "Taro,赤紫ルフィ,1,6,1,0,64,スタンダード,サンプルデータ";
const matchSample = "1,Taro,赤紫ルフィ,Jiro,黒ティーチ,player1";

export default function ImportPage() {
  const [type,setType] = useState<"entries"|"matches">("entries");
  const [file,setFile] = useState<File|null>(null);
  const [source,setSource] = useState("");
  const [importSecret,setImportSecret] = useState("");
  const [url,setUrl] = useState("");
  const [event,setEvent] = useState("");
  const [date,setDate] = useState(new Date().toLocaleDateString("sv-SE"));
  const [region,setRegion] = useState("JP");
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const [error,setError] = useState(false);
  async function submit() {
    if (!file || !source.trim() || !event.trim() || !date) { setError(true); setMessage("ファイル・大会名・大会日・出典名を入力してください。"); return; }
    setBusy(true); setMessage(""); setError(false);
    const form = new FormData();
    form.set("file",file); form.set("type",type); form.set("source_name",source); form.set("import_secret",importSecret);
    form.set("source_url",url); form.set("event_name",event); form.set("event_date",date); form.set("region",region);
    try {
      const response = await fetch("/api/import", { method:"POST", body:form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "取込に失敗しました。");
      setMessage(`${data.imported}件を取り込みました。取込ID: ${data.importRunId}`);
      setFile(null);
    } catch(e) { setError(true); setMessage(e instanceof Error ? e.message : "通信エラー"); }
    finally { setBusy(false); }
  }
  const headers = type === "entries" ? entryHeaders : matchHeaders;
  const sample = type === "entries" ? entrySample : matchSample;
  return <main className="min-h-screen bg-[#090d16] px-5 py-8 text-slate-100 md:px-10">
    <div className="mx-auto max-w-4xl">
      <a href="/" className="text-sm text-cyan-300 hover:underline">← ダッシュボードへ戻る</a>
      <div className="mt-6"><div className="text-xs font-bold tracking-[0.2em] text-cyan-300">DATA INGESTION</div><h1 className="mt-2 text-3xl font-black">大会データ取り込み</h1><p className="mt-3 text-sm leading-6 text-slate-400">大会結果または対戦ログのCSVを登録します。取り込んだデータはリーダー使用率・勝率・対面集計に利用します。</p></div>
      <div className="mt-7 rounded-2xl border border-white/10 bg-[#101827] p-5 md:p-7">
        <div className="flex flex-wrap gap-2">
          <button onClick={()=>setType("entries")} className={`rounded-lg px-4 py-2 text-sm ${type==="entries"?"bg-cyan-300 font-bold text-slate-950":"bg-white/5 text-slate-300"}`}>大会結果・順位表</button>
          <button onClick={()=>setType("matches")} className={`rounded-lg px-4 py-2 text-sm ${type==="matches"?"bg-cyan-300 font-bold text-slate-950":"bg-white/5 text-slate-300"}`}>対戦ログ</button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="text-xs text-slate-400">大会名<input value={event} onChange={e=>setEvent(e.target.value)} placeholder="例：店舗大会 / エリア大会" className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-3 text-sm text-white outline-none focus:border-cyan-300"/></label>
          <label className="text-xs text-slate-400">大会日<input type="date" value={date} onChange={e=>setDate(e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-3 text-sm text-white outline-none focus:border-cyan-300"/></label>
          <label className="text-xs text-slate-400">取込用パスワード<input type="password" value={importSecret} onChange={e=>setImportSecret(e.target.value)} placeholder="Vercelに設定したIMPORT_API_SECRET" className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-3 text-sm text-white outline-none focus:border-cyan-300"/></label>
          <label className="text-xs text-slate-400">データ出典名<input value={source} onChange={e=>setSource(e.target.value)} placeholder="例：大会主催者提供 / Limitless" className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-3 text-sm text-white outline-none focus:border-cyan-300"/></label>
          <label className="text-xs text-slate-400">出典URL（任意）<input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://" className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-3 text-sm text-white outline-none focus:border-cyan-300"/></label>
          <label className="text-xs text-slate-400">地域<select value={region} onChange={e=>setRegion(e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1220] px-3 py-3 text-sm text-white"><option value="JP">日本</option><option value="EN">海外（英語環境）</option><option value="OTHER">その他</option></select></label>
          <label className="text-xs text-slate-400">CSVファイル<input type="file" accept=".csv,text/csv" onChange={e=>setFile(e.target.files?.[0]??null)} className="mt-2 block w-full text-sm text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-300 file:px-3 file:py-2 file:text-xs file:font-bold file:text-slate-950"/></label>
        </div>
        <div className="mt-5 rounded-xl border border-white/10 bg-[#0b1220] p-4">
          <div className="text-sm font-semibold">CSV形式</div>
          <p className="mt-1 text-xs leading-5 text-slate-500">{type==="entries"?"1行につき1プレイヤーの順位・勝敗データ。":"1行につき1試合。winnerはplayer1 / player2 / draw。"} ヘッダー行は必須です。</p>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-black/20 p-3 text-[11px] leading-5 text-cyan-100">{headers}\n{sample}</pre>
          <button onClick={()=>navigator.clipboard.writeText(headers+"\n"+sample)} className="mt-3 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 hover:bg-white/5">CSVサンプルをコピー</button>
        </div>
        <button disabled={busy} onClick={submit} className="mt-6 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 disabled:opacity-50">{busy?"取り込み中...":"CSVを取り込む"}</button>
        {message && <p className={`mt-4 rounded-lg p-3 text-sm ${error?"bg-red-400/10 text-red-200":"bg-emerald-400/10 text-emerald-200"}`}>{message}</p>}
      </div>
      <div className="mt-5 rounded-xl border border-amber-300/15 bg-amber-300/[0.05] p-4 text-xs leading-6 text-slate-400"><strong className="text-amber-100">利用上の注意：</strong>取得・保存する権利があるデータのみ登録してください。非公開情報や利用規約で再利用が禁止されたデータを取り込まないでください。サンプル行は動作例であり、実際の大会結果ではありません。</div>
    </div>
  </main>;
}
