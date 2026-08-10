# external-api-integration-gas

Google Apps Script（GAS）から外部APIを呼び出すための実装例をまとめたリポジトリです。
`UrlFetchApp` によるGET/POST通信、JSONの解析、エラーハンドリング、APIキーの安全な管理、そしてGemini APIとの連携までを、性質の異なる複数の外部APIを通して段階的に実装しています。

## できること

| ファイル | 内容 | 通信方式 | 特徴 |
|---|---|---|---|
| `testApiFetch.gs` | JSONPlaceholderからテストデータを取得 | GET | フラットなJSON構造の処理 |
| `weatherApiFetch.gs` | Open-Meteoから実際の気象データを取得 | GET | ネストしたJSON構造の処理 |
| `geminiApiFetch.gs` | 気温データをもとにGemini APIで文章生成 | POST | 外部データ×生成AIの連携 |

## データの流れ

```mermaid
flowchart LR
    A[Open-Meteo API] -->|GET: 気温取得| B[weatherApiFetch.gs]
    B -->|temperatureを渡す| C[geminiApiFetch.gs]
    C -->|POST: プロンプト送信| D[Gemini API]
    D -->|生成された文章| E[実行ログ]
```

`weatherApiFetch.gs` が取得した気温を `geminiApiFetch.gs` に渡し、実際の数値を根拠にした文章をGeminiに生成させる構成になっています。

## 技術的なポイント

- `UrlFetchApp.fetch(url, options)` によるGET/POST両対応
- `muteHttpExceptions: true` を用いた、自前でのステータスコード判定（2xx/4xx/5xxの切り分け）
- `JSON.parse` / `JSON.stringify` によるデータの相互変換
- ネストしたオブジェクト・配列（`candidates[0].content.parts[0].text` 等）へのアクセス
- `PropertiesService` によるAPIキー管理（**コード内にキーを一切含めない設計**）
- clasp + VS Code（`@types/google-apps-script` 導入）によるローカル開発環境

## セットアップ

1. `clasp clone <スクリプトID>` または `clasp create` でプロジェクトを紐付ける
2. GASエディタの「プロジェクトの設定」→「スクリプト プロパティ」で `GEMINI_API_KEY` を登録する（[Google AI Studio](https://aistudio.google.com/apikey) で無料発行可能）
3. `clasp push` でコードを反映する
4. 各関数（`testApiFetch` / `testWeatherFetch` / `geminiApiFetch`）をGASエディタから実行する

## セキュリティについて

APIキーはコード内にハードコードせず、`PropertiesService.getScriptProperties()` からのみ取得する設計にしています。そのためこのリポジトリを公開しても、キーが漏洩することはありません。

## 使用している外部API

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/)（テスト用ダミーAPI）
- [Open-Meteo](https://open-meteo.com/)（無料・認証不要の気象API）
- [Gemini API](https://ai.google.dev/)（Google製生成AI）

## 今後の拡張予定

- POSTリクエストの応用（Slack Webhook通知連携など）
- モデル名を `PropertiesService` 側で管理し、保守性を高める