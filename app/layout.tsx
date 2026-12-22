import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONE PIECE CARD META NEWS",
  description: "ワンピースカードゲームの環境分析・カード市場・動画制作ダッシュボード",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}
