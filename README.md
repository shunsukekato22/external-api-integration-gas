# external-api-integration-gas

Google Apps Script（GAS）から外部APIを呼び出すための実装例をまとめたリポジトリです。
`UrlFetchApp` によるGET/POST通信、JSONの解析、エラーハンドリング、自動リトライ、APIキー等の安全な管理、そしてGemini API・Slackとの連携までを、性質の異なる複数の外部サービスを通して段階的に実装しています。

## できること

| ファイル | 内容 | 通信方式 | 特徴 |
|---|---|---|---|
| `fetchWithRetry.gs` | 全スクリプト共通の通信部品 | GET/POST両対応 | 5xx・429時のみ自動リトライ、それ以外は即座に諦める汎用設計 |
| `testApiFetch.gs` | JSONPlaceholderからテストデータを取得 | GET | フラットなJSON構造の処理 |
| `weatherApiFetch.gs` | Open-Meteoから実際の気象データを取得 | GET | ネストしたJSON構造の処理 |
| `geminiApiFetch.gs` | 気温データをもとにGemini APIで文章生成 | POST | 外部データ×生成AIの連携 |
| `slackNotify.gs` | 生成された文章をSlackに自動投稿 | POST | Webhook URLのみで認証不要の通知連携 |

## データの流れ

```mermaid
flowchart LR
    A[Open-Meteo API] -->|GET: 気温取得| B[weatherApiFetch.gs]
    B -->|temperatureを渡す| C[geminiApiFetch.gs]
    C -->|POST: プロンプト送信| D[Gemini API]
    D -->|生成された文章を渡す| E[slackNotify.gs]
    E -->|POST: メッセージ投稿| F[Slack]
    B -.->|経由| G[fetchWithRetry.gs]
    C -.->|経由| G
    E -.->|経由| G
```

`weatherApiFetch.gs` が取得した気温を `geminiApiFetch.gs` に渡し、生成された文章を `slackNotify.gs` がSlackに投稿する、3段階の呼び出し連鎖になっています。すべての通信は `fetchWithRetry.gs` を経由するため、一時的なサーバー不調（5xx）やレート制限（429）が起きても自動で再試行されます。

## 技術的なポイント

- `UrlFetchApp.fetch(url, options)` によるGET/POST両対応
- `muteHttpExceptions: true` を用いた、自前でのステータスコード判定（2xx/4xx/5xxの切り分け）
- `for` 文・`break` ・`Utilities.sleep()` を用いた自動リトライ（5xx・429のみ対象、それ以外の4xxは即座に諦める設計）
- 関数の引数・戻り値（`return`）を用いた、関数間でのデータ受け渡し
- `JSON.parse` / `JSON.stringify` によるデータの相互変換
- ネストしたオブジェクト・配列（`candidates[0].content.parts[0].text` 等）へのアクセス
- `PropertiesService` によるAPIキー・Webhook URL・モデル名の管理（**コード内に秘匿情報を一切含めない設計**）
- clasp + VS Code（`@types/google-apps-script` 導入）によるローカル開発環境

## セットアップ

1. `clasp clone <スクリプトID>` または `clasp create` でプロジェクトを紐付ける
2. GASエディタの「プロジェクトの設定」→「スクリプト プロパティ」で以下を登録する

   | プロパティ名 | 値 | 取得先 |
   |---|---|---|
   | `GEMINI_API_KEY` | Gemini APIキー | [Google AI Studio](https://aistudio.google.com/apikey) |
   | `GEMINI_MODEL` | 使用するモデル名（例: `gemini-3.6-flash`） | [Gemini公式モデル一覧](https://ai.google.dev/) |
   | `SLACK_WEBHOOK_URL` | Slack Incoming Webhook URL | [Slack API管理画面](https://api.slack.com/apps) |

3. `clasp push` でコードを反映する
4. 各関数（`testApiFetch` / `testWeatherFetch` / `geminiApiFetch` / `slackNotify`）をGASエディタから実行する

## セキュリティについて

APIキー・Webhook URL・モデル名はいずれもコード内にハードコードせず、`PropertiesService.getScriptProperties()` からのみ取得する設計にしています。そのためこのリポジトリを公開しても、秘匿情報が漏洩することはありません。

## 使用している外部サービス

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/)（テスト用ダミーAPI）
- [Open-Meteo](https://open-meteo.com/)（無料・認証不要の気象API）
- [Gemini API](https://ai.google.dev/)（Google製生成AI）
- [Slack Incoming Webhooks](https://api.slack.com/messaging/webhooks)（チャンネルへの自動投稿）

## 今後の拡張予定

- 時間主導型トリガーによる定期実行（毎朝自動で天気アドバイスをSlackに投稿する等）
- 複数チャンネル・複数ユーザー向けの通知先の出し分け