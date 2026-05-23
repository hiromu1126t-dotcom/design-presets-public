# Design Presets

LP・サイト制作用デザインプリセット集。30種のプリセット + ビルダー + パーツライブラリ。
日本語タイポグラフィ対応済み。AIツール（Claude Code / ChatGPT / Cursor 等）で即利用可能。

> **🌐 ブラウザだけで試したい方**: ダウンロード不要で公開版を直接開けます
> 👉 **https://hiromu1126t-dotcom.github.io/design-presets-public/gallery.html**
>
> プリセット30種・カスタムプリセット・アーカイブを閲覧可能。
> 「プロンプト」ボタンで DESIGN.md をコピー → ChatGPT / Claude / Gemini に貼り付けて使えます。

---

## セットアップ（ローカル）

```bash
git clone https://github.com/hiromu1126t-dotcom/design-presets-public.git
cd design-presets-public
bash setup.sh   # パスを自動設定（Claude Code 利用者は必須）
```

`setup.sh` を実行すると、CLAUDE.md / gallery.html 内の保存先パスがフォルダの実際の場所に自動で書き換わります。
ブラウザだけで使う方は `gallery.html` を開くだけでOKです。

---

## 使い方

### 方法1: ギャラリーから選ぶ（誰でも）

1. `gallery.html` をブラウザで開く
2. プリセット30種から選ぶ
3. **「プロンプト」ボタン**をクリック → DESIGN.md全文がクリップボードにコピーされる
4. AI チャット（Claude / ChatGPT / 何でも）に貼り付けて「このデザインで LP を作って」

```
ブラウザ版Claude / ChatGPT / Cursor → プロンプトボタンでコピペするだけ
```

### 方法2: Claude Code で直接使う

```bash
# プリセットをプロジェクトにコピー
cp ~/design-presets/presets/01-fintech-premium.md ./DESIGN.md

# あとは Claude Code に指示するだけ
# DESIGN.md が自動的に読み込まれてデザインシステムに従ったコードが生成される
```

### 方法3: ビルダーで新規作成（ブラウザ内で完結）

1. `gallery.html` → サイドバー「ビルダー」
2. 7ステップで選択: ジャンル → テーマ → カラー → フォント → 角丸 → シャドウ → 確認
3. 「保存」でカスタムプリセットとして保存される（localStorage）
4. 「プロンプト」ボタンで AI チャットにコピペ可能

### 方法4: Claude Code で対話的にカスタム作成

```
「カスタムプリセットを作りたい」と Claude Code に伝える
```

5つのモードが使える:
- **ゼロから作成**: 対話的に1つずつ選択
- **URLから抽出**: 参考サイトのデザインを自動抽出
- **スクリーンショットから**: 画像からデザイン要素を読み取り
- **既存プリセットベース**: プリセットの一部を変更
- **セクションミックス**: 複数プリセットの良いとこ取り

---

## LP制作の推奨フロー

```
1. プリセット選択（gallery.html or cp）
2. デザイン指示書を作成（セクション構成・レイアウト）
3. DESIGN.md + 指示書 → 骨格HTML生成（ダミーテキスト）
4. 実テキスト（コピー）を流し込む
5. 微調整
```

**重要**: テキスト全量を最初から渡すと「テキストばかり」の構成になりがち。先に骨格を作ってからコピーを入れること。

---

## ギャラリーの4つのメニュー

| メニュー | 内容 |
|---------|------|
| **プリセット** | 30種の既成プリセット。フィルター・検索付き |
| **カスタムプリセット** | 自分で作成したプリセット。カテゴリ・タグ編集可 |
| **ビルダー** | 7ステップでゼロからプリセットを作成 |
| **パーツ** | 19種のコンポーネント単位でデザイン作成・保存 |

---

## プリセット一覧（30種）

| # | Name | テイスト | 向いてるジャンル |
|---|------|---------|---------------|
| 01 | Fintech Premium | 紫 × 軽やか × 高級 | 金融, SaaS, BtoB |
| 02 | Dark Tech | 漆黒 × インディゴ | テック, SaaS, プロダクト |
| 03 | Warm Minimal | 温かい白 × 極薄シャドウ | メディア, プロダクト |
| 04 | Bold Impact | 極太 × ハイコントラスト | スタートアップ, DtoC |
| 05 | Elegant Serif | 明朝体 × ゴールド | コーチング, 美容, ホテル |
| 06 | Friendly Round | 丸ゴシック × コーラル | スクール, 個人サービス |
| 07 | Clean Corporate | ブルー × 整然 | BtoB, コーポレート, 士業 |
| 08 | Cinematic Luxury | 黒白交互 × シネマティック | ブランド, 自動車, 不動産 |
| 09 | Monochrome Precision | モノトーン × 精密 | ポートフォリオ, 建築 |
| 10 | Emerald Dark | エメラルド × ダーク | Fintech, ダッシュボード |
| 11 | Gradient Dark Editor | グラデーション × ダーク | 開発ツール, エディタ |
| 12 | Vivid Gradient Enterprise | ビビッド × グラデ | エンタープライズ, SaaS |
| 13 | Warm Coral Marketplace | コーラル × 温かみ | マーケットプレイス, EC |
| 14 | Chrome Gradient Launcher | クローム × グラデ | ランチャー, アプリ |
| 15 | Minimal Dark Mono | ミニマル × ダーク | ポートフォリオ, ツール |
| 16 | Green Docs Clean | グリーン × クリーン | ドキュメント, ナレッジ |
| 17 | Playful Dark Analytics | ポップ × ダーク | アナリティクス, BIツール |
| 18 | Data Dense Purple | パープル × データ密度 | データ分析, ダッシュボード |
| 19 | Trust Blue Crypto | 信頼ブルー × 暗号資産 | Crypto, Web3 |
| 20 | Friendly Blue Messaging | フレンドリーブルー | メッセージ, チャットアプリ |
| 21 | Warm Orange Automation | オレンジ × 自動化 | 自動化ツール, ワークフロー |
| 22 | Bright Yellow Canvas | イエロー × キャンバス | クリエイティブ, デザインツール |
| 23 | Organic Soft Creative | オーガニック × ソフト | 自然食品, ヨガ, ウェルネス |
| 24 | French Minimal Purple | フレンチ × パープル | ファッション, アート |
| 25 | Clean White Code | ホワイト × コード | 技術ドキュメント, API |
| 26 | Neon Dark Bold | ネオン × ダーク × ボールド | ゲーム, エンタメ |
| 27 | Playful Gradient Dev | ポップ × グラデ | 開発者向けツール |
| 28 | Terminal Block Dark | ターミナル × ブロック | CLI, DevOps |
| 29 | Yellow Technical Data | イエロー × テクニカル | テクニカルデータ |
| 30 | Void Emerald Terminal | ボイド × エメラルド | ターミナル, セキュリティ |

---

## DESIGN.md の構成

各プリセットは以下を含む完全なデザインシステム:

### 9セクション
1. Visual Theme & Atmosphere
2. Color Palette & Roles
3. Typography Rules（日本語対応）
4. Component Stylings（19コンポーネント）
5. Layout Principles
6. Depth & Elevation
7. Do's and Don'ts
8. Responsive Behavior
9. Agent Prompt Guide

### 19コンポーネント
Buttons / Cards / Input Fields / Badge / Header / Footer / Tabs / Accordion・FAQ / Table / Pricing Table / Testimonial / Alert / Step・Timeline / Checklist / CTA Banner / Logo Bar / Progress Bar / Modal / Floating CTA

### 日本語タイポグラフィ
- 行間: 1.75以上
- 字間: 0.03〜0.06em（負の値は使わない）
- 本文最小: 16px
- font-display: swap
- 英語フォント → 日本語フォントの順で指定

---

## ファイル構成

```
design-presets/
├── gallery.html          # メインUI（ブラウザで開くだけ）
├── presets-data.js        # 全プリセットのMDデータ（プロンプトコピー用）
├── setup.sh               # 初回セットアップスクリプト
├── SETUP.md               # セットアップガイド（配布用手順書）
├── CLAUDE.md              # Claude Code 用ワークフロー定義
├── README.md              # このファイル
├── presets/               # 30種のプリセット
│   ├── 01-fintech-premium.md
│   ├── 01-fintech-premium-preview.html
│   ├── ...
│   └── 61-void-emerald-terminal-preview.html
└── custom/                # カスタムプリセット（自作）
    ├── natural-craft-ec.md
    └── natural-craft-ec-preview.html
```

---

## 各AIツールでの使い方

### Claude Code（CLI / VS Code）

```bash
# 方法A: ファイルコピーで使う
cd your-project
cp ~/design-presets/presets/05-elegant-serif.md ./DESIGN.md
# → Claude Code が自動的に DESIGN.md を読み込む

# 方法B: カスタム作成
# 「カスタムプリセットを作りたい」と伝える → CLAUDE.md のフローが起動
```

### Claude（ブラウザ版 claude.ai）

1. `gallery.html` を開く
2. 好きなプリセットの「プロンプト」ボタンをクリック
3. Claude のチャットに貼り付け
4. 「このデザインで〇〇のLPを作って」と追加で指示

### ChatGPT

1. `gallery.html` を開く
2. 「プロンプト」ボタンでコピー
3. ChatGPT に貼り付け
4. 「このデザインシステムでHTML/CSSを生成して」と指示

### Cursor / Windsurf / その他AIエディタ

```bash
# DESIGN.md をプロジェクトルートに配置するだけ
cp ~/design-presets/presets/02-dark-tech.md ./DESIGN.md
# → AIがコンテキストとして読み込み、デザインに従ったコードを生成
```

---

## MCP連携（Claude Desktop / Claude Code）

デザインプリセットをMCPサーバーとして接続すると、AIから直接プリセット取得・検索・適用ができます。

- `CLAUDE.md` の設定不要（全プロジェクトから利用可能）
- Claude Desktop のコネクタに表示・ON/OFF切替可能
- 自然言語で操作: 「ダーク系のプリセット検索して」「05番を適用して」

### 利用できるツール（12種）

| ツール名 | 機能 | 使用例 |
|---------|------|--------|
| `list_presets` | 30種プリセット一覧 | 「プリセット一覧見せて」 |
| `get_preset` | プリセットの DESIGN.md 取得 | 「01番のプリセット見せて」 |
| `apply_preset` | プロジェクトに DESIGN.md 配置 | 「05番を適用して」 |
| `search_presets` | タグ・キーワード検索 | 「SaaS向けのプリセット検索」 |
| `list_custom_presets` | カスタムプリセット一覧 | 「カスタムプリセット一覧」 |
| `get_custom_preset` | カスタムの DESIGN.md 取得 | 「C01のプリセット見せて」 |
| `list_swipes` | スワイプファイル一覧 | 「スワイプ一覧」 |
| `get_swipe` | スワイプ全文テキスト取得 | 「S01のテキスト見せて」 |
| `list_archives` | アーカイブ一覧 | 「アーカイブ一覧」 |
| `get_archive` | アーカイブHTML取得 | 「A01を見せて」 |
| `save_archive` | アーカイブ保存 | 「このHTMLをアーカイブに保存」 |
| `save_swipe` | スワイプ保存 | 「このLPをスワイプに保存」 |

### セットアップ

**前提**: Node.js v18以上

```bash
cd ~/design-presets
npm install @modelcontextprotocol/sdk zod
```

### Claude Code に登録

```bash
claude mcp add --transport stdio --scope user design-presets -- node ~/design-presets/mcp-server/index.mjs
```

確認:

```bash
claude mcp list
# design-presets: ... - ✓ Connected と表示されればOK
```

### Claude Desktop に登録

設定ファイル `~/Library/Application Support/Claude/claude_desktop_config.json` （Mac）の `mcpServers` に追加:

```json
{
  "mcpServers": {
    "design-presets": {
      "command": "node",
      "args": ["/Users/あなたのユーザー名/design-presets/mcp-server/index.mjs"]
    }
  }
}
```

Claude Desktop を完全再起動（Cmd+Q）。設定 → MCP Servers に「design-presets」が表示されれば成功。

### 環境変数でパスを切り替える

デフォルトは `~/design-presets`。別の場所にある場合:

```json
{
  "mcpServers": {
    "design-presets": {
      "command": "node",
      "args": ["/path/to/mcp-server/index.mjs"],
      "env": { "DESIGN_PRESETS_PATH": "/path/to/design-presets" }
    }
  }
}
```

### 使い方の例

**LP制作の流れ:**
1. 「ダーク系でSaaS向けのプリセットを検索して」 → 候補が表示される
2. 「02番をこのプロジェクトに適用して」 → `DESIGN.md` が自動配置
3. 「この `DESIGN.md` で LP を作って」 → デザインシステムに沿って生成

**スワイプを参考にしたLP制作:**
1. 「スワイプ一覧見せて」 → 2. 「S01のテキスト見せて」 → 3. 「この構成で、プリセット05のデザインで作って」

### CLAUDE.md方式 vs MCP方式

| 項目 | CLAUDE.md 方式 | MCP方式 |
|------|---------------|---------|
| セットアップ | CLAUDE.md にパスを記載 | MCP設定に1行追加 |
| プリセット選択 | gallery.html で見る → 手動コピー | AIが直接取得・適用 |
| 検索 | gallery.html のフィルター | 自然言語で横断検索 |
| プロジェクト間 | 各プロジェクトに CLAUDE.md 必要 | 設定不要、どこからでも利用可 |
| 対応環境 | Claude Code のみ | Claude Desktop + Claude Code |

### トラブルシューティング

- **Claude Desktop に表示されない**: `claude_desktop_config.json` のJSON構文とパスを確認 → Cmd+Q で完全再起動
- **Claude Code で Connected にならない**: `node ~/design-presets/mcp-server/index.mjs` を直接実行してエラー確認 → `npm install` 完了確認 → `node --version` で v18+ 確認
- **ツールが見つからない**: 新しいチャットを開始（MCP設定変更後は新セッション必須）

---

## ライセンス

MIT License — 商用利用・再配布・改変すべて自由。
