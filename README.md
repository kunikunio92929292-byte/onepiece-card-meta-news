# One Piece Card Meta News

ワンピースカードゲームの大会データ・環境分析・カード市場情報を集約し、動画制作とYouTube公開を支援するWebアプリです。

## 開発環境

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS 4
- Supabase（次の実装段階で接続）

## セットアップ

```bash
npm install
npm run dev
```

## データ取り扱い方針

- 利用規約・許諾に従うデータソースのみ利用する
- 取得元、取得日時、対象期間、サンプル数を記録する
- 実測値と推定値を明確に区別する
- カード価格は参考情報として扱い、将来価格を保証する表現をしない


## 大会データ取り込み（初期版）

1. Supabaseプロジェクトを作成
2. `supabase/migrations/202612220001_initial_tournament_data.sql` をSupabase SQL Editorで実行
3. VercelのEnvironment Variablesに以下を登録
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`（サーバー専用・公開しない）
   - `IMPORT_API_SECRET`（長いランダム文字列。CSV取込APIの保護用）
4. 再デプロイ
5. `/import` で取込用パスワードを入力し、大会結果CSVまたは対戦ログCSVを登録
6. `/environment` でリーダー別集計と対面集計を確認

大会結果CSV：`player_name,leader,placement,wins,losses,draws,player_count,format,notes`

対戦ログCSV：`round_number,player1,player1_leader,player2,player2_leader,winner`

対戦ログのwinnerは `player1` / `player2` / `draw`。大会名・大会日・出典名は取込画面で入力します。

## データソース

- 大会情報候補：Limitless Tournament API（公式開発者ドキュメントを確認し、接続テストを実装）
- カードマスター候補：cards.optcg.ch API（コミュニティ提供。利用条件・対応範囲を確認してから同期）
- 大会データは許諾・公開範囲を確認したものだけを保存します。
- `/sources` からLimitless APIの接続確認ができます。接続テスト自体はデータを保存しません。
