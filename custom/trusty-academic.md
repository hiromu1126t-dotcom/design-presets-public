# DESIGN.md — Trusty Academic

深いロイヤルブルーとイエローアクセントが信頼感と活力を両立する教育系デザイン。ゴシック体ベースの明快な見出しにセリフ体のキャッチコピーが格式を添え、完全角丸ボタンとカードレイアウトがモダンな印象を作る。ブルーグラデーションのヒーローが力強く、余白と淡い背景色が情報を整理する。

## 1. Visual Theme & Atmosphere

ファーストビューは深いブルーグラデーション（`#00468c` → `#00aed9`）のヒーローが信頼と希望を伝え、本文エリアはオフホワイト（`#fafafa`）が読みやすさを確保する。アクセントのイエロー（`#ffda55`）がCTAやバッジで目を引き、グリーン（`#238c00`）やオレンジ（`#d96d00`）がセマンティックカラーとして機能する。

**Key Characteristics:**
- ゴシック体見出し × セリフ体キャッチ — 明快さと格式の両立
- ロイヤルブルー基調 — 信頼・誠実・知性
- イエローアクセント — 活力・希望・注目
- 完全角丸ボタン（9999px）— モダン・親しみやすさ
- ブルーグラデーション — ヒーロー・CTAバナーで使用
- カードシャドウ控えめ — 情報を整理しつつ上品に

## 2. Color Palette & Roles

### Primary
- **Royal Blue** (`#00468c`): メインカラー。ヘッダー、CTA、見出しアクセント
- **Sky Blue** (`#0085b2`): セカンダリブルー。リンク、サブアクション
- **Off White** (`#fafafa`): メイン背景
- **Pure White** (`#ffffff`): カード面、コンテンツエリア

### Blue Scale
- **Blue Dark** (`#003366`): ホバー時、押下時
- **Blue Light** (`#eff6fa`): 薄いアクセント面、セクション背景
- **Blue Subtle** (`rgba(0,70,140,0.08)`): ホバー背景

### Accent
- **Yellow** (`#ffda55`): CTA強調、バッジ、ハイライト
- **Yellow Dark** (`#fbc734`): ホバー時
- **Yellow Subtle** (`#fff8e3`): バッジ背景、ハイライト面

### Semantic
- **Green** (`#238c00`): 成功、合格、達成
- **Orange** (`#d96d00`): 注意、残りわずか
- **Red** (`#c62828`): エラー、締切
- **Info Blue** (`#0085b2`): お知らせ

### Text
- **Primary** (`#1c1c1c`): 見出し。ほぼ黒
- **Body** (`#3c3c3c`): 本文
- **Secondary** (`#666666`): 説明文、キャプション
- **Muted** (`#999999`): プレースホルダー、無効状態
- **On Dark** (`#ffffff`): ダーク背景上のテキスト
- **On Dark Sub** (`rgba(255,255,255,0.8)`): ダーク背景上のサブテキスト

### Surface
- **Light Blue** (`#eff6fa`): セクション背景の切り替え
- **Warm Yellow** (`#fff8e3`): 強調セクション背景
- **Light Gray** (`#f2f2f2`): テーブルヘッダー等
- **Card** (`#ffffff`): コンテンツカード

### Border
- **Border Default** (`#dddddd`): 標準ボーダー
- **Border Subtle** (`rgba(0,0,0,0.08)`): 極薄ボーダー
- **Border Accent** (`#fbc734`): アクセントボーダー

### Shadow
- **Shadow Subtle** (`0 2px 4px rgba(0,0,0,0.06)`): 微細シャドウ
- **Shadow Card** (`0 6px 6px -6px #cccccc`): カードシャドウ
- **Shadow Elevated** (`0 6px 16px rgba(0,0,0,0.1)`): モーダル等

## 3. Typography Rules

### Font Family
- **見出し（日本語）**: `"Noto Sans JP", "Hiragino Sans", "Yu Gothic Medium", sans-serif`
- **見出し（英語）**: `"Inter", Arial, sans-serif`
- **キャッチコピー（日本語）**: `"Shippori Mincho", "Yu Mincho", "游明朝", "Hiragino Mincho Pro", serif`
- **キャッチコピー（英語）**: `"Palatino", "Times New Roman", serif`
- **本文（日本語）**: `"Noto Sans JP", "Hiragino Sans", "Meiryo", sans-serif`
- **本文（英語）**: `"Inter", Arial, sans-serif`
- **ボタン**: `"Noto Sans JP", "Inter", sans-serif`
- **数値・価格**: `"Inter", "Noto Sans JP", sans-serif`（weight 600-700）
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | フォント | 備考 |
|------|--------|--------|------|-----------|-----------|---------|------|
| Hero Catch | 46px (2.875rem) | 600 | 1.4 | -0.3px | 0.06em | Serif | ヒーロー見出し |
| Display Large | 36px (2.25rem) | 700 | 1.5 | normal | 0.04em | Sans-serif | セクション大見出し |
| Section Heading | 28px (1.75rem) | 700 | 1.5 | normal | 0.04em | Sans-serif | セクション見出し |
| Sub-heading | 24px (1.5rem) | 600 | 1.6 | normal | 0.04em | Sans-serif | サブ見出し |
| Card Title | 22px (1.375rem) | 600 | 1.5 | normal | 0.03em | Sans-serif | カードタイトル |
| Body Large | 18px (1.125rem) | 400 | 1.8 | normal | 0.04em | Sans-serif | リード文 |
| Body | 16px (1rem) | 400 | 1.9 | normal | 0.04em | Sans-serif | 本文 |
| Button | 16px (1rem) | 600 | 1.0 | 0.04em | 0.08em | Sans-serif | ボタン |
| Number Large | 36px (2.25rem) | 700 | 1.0 | normal | — | Sans-serif | 数値強調 |
| Caption | 14px (0.875rem) | 400 | 1.7 | normal | 0.02em | Sans-serif | 注釈 |
| Small | 13px (0.8125rem) | 400 | 1.6 | normal | 0.02em | Sans-serif | 補足 |

### Mobile Sizes

| 役割 | PC | SP |
|------|-----|-----|
| Hero Catch | 46px | 32px |
| Display Large | 36px | 24px |
| Section Heading | 28px | 20px |
| Sub-heading | 24px | 20px |
| Card Title | 22px | 18px |
| Body | 16px | 15px |

### Japanese Typography Notes
- ゴシック体をベースにし、キャッチコピーのみ明朝体で格式を出す
- 明朝体は weight 600 で上品に（700 は避ける）
- 明朝体の字間は 0.06em で広めに取ると上品
- 本文（ゴシック）の行間は 1.9 と余裕を持つ
- 14px 以下の明朝体は使わない（可読性低下）
- Windows 対策: `-webkit-font-smoothing: antialiased`
- Google Fonts: `Noto Sans JP` wght@400;500;600;700 + `Shippori Mincho` wght@400;600 + `Inter` wght@400;500;600;700
- `font-display: swap` を必ず指定
- 英語フォントを font-family の先頭に配置

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#00468c`
- Text: `#ffffff`
- Padding: 16px 40px
- Radius: 9999px
- Font: 16px / weight 600 / Sans-serif
- Min-width: 270px
- Height: 60px
- Hover: `#003366`
- `letter-spacing: 0.08em`
- `transition: all 0.3s ease`

**Yellow CTA**
- Background: `#ffda55`
- Text: `#1c1c1c`
- Padding: 16px 40px
- Radius: 9999px
- Font: 16px / weight 600 / Sans-serif
- Hover: `#fbc734`

**Secondary**
- Background: transparent
- Text: `#00468c`
- Border: `2px solid #00468c`
- Padding: 14px 36px
- Radius: 9999px
- Hover: background `#00468c`, text `#ffffff`

**Ghost**
- Background: transparent
- Text: `#00468c`
- Border: none
- Padding: 12px 24px
- Hover: background `rgba(0,70,140,0.08)`
- `text-decoration: underline` on hover

### Cards

**Standard Card**
- Background: `#ffffff`
- Border: `1px solid #dddddd`
- Radius: 5px
- Shadow: `0 6px 6px -6px #cccccc`
- Padding: 30px（PC）/ 15px（SP）

**Feature Card**
- Background: `#ffffff`
- Border: none
- Radius: 5px
- Shadow: `0 2px 4px rgba(0,0,0,0.06)`
- Padding: 30px
- Icon: 48px, color `#00468c`
- Hover: shadow `0 6px 16px rgba(0,0,0,0.1)`, `transform: translateY(-2px)`

**Highlight Card**
- Background: `#fff8e3`
- Border: `2px solid #fbc734`
- Radius: 5px
- Padding: 30px

### Input Fields
- Background: `#ffffff`
- Border: `1px solid #dddddd`
- Radius: 5px
- Padding: 14px 16px
- Focus: border `#00468c`, shadow `0 0 0 3px rgba(0,70,140,0.12)`
- Label: 14px / weight 600 / `#3c3c3c` / Sans-serif
- Placeholder: `#999999`

### Badge / Pill

**Default Badge**
- Background: `#eff6fa`
- Text: `#00468c`
- Radius: 9999px
- Padding: 4px 14px
- Font: 13px / weight 600

**Yellow Badge**
- Background: `#ffda55`
- Text: `#1c1c1c`
- Radius: 9999px
- Padding: 4px 14px
- Font: 13px / weight 700

**Green Badge**
- Background: `rgba(35,140,0,0.1)`
- Text: `#238c00`

**Red Badge**
- Background: `rgba(198,40,40,0.1)`
- Text: `#c62828`

### Header / Navigation
- Background: `#ffffff`
- Height: 72px
- Position: `fixed`, `top: 0`, `z-index: 100`
- Border bottom: `1px solid #dddddd`
- Shadow: `0 2px 4px rgba(0,0,0,0.06)`
- Logo: 24px / weight 700 / `#00468c` / Serif（Palatino系）
- Nav links: 15px / weight 500 / `#3c3c3c` / Sans-serif
- Nav link hover: `#00468c`
- CTA button in nav: 小サイズ Primary CTA
- Mobile: ハンバーガーメニュー（3本線、24px）
- Mobile SP logo: 22px

### Footer
- Background: `#00468c`
- Padding: 64px 0 32px
- Text: `rgba(255,255,255,0.7)`
- Link: `#ffffff`, hover `#ffda55`
- 4列グリッド → モバイルで1列
- Bottom bar: border-top `1px solid rgba(255,255,255,0.2)`, padding 24px 0, font-size 13px, `rgba(255,255,255,0.5)`

### Tabs

**Underline Tabs**
- Border bottom: 3px solid `#dddddd`
- Active tab: border-bottom 3px solid `#00468c`, color `#00468c`, weight 600
- Inactive: color `#666666`, no border
- Font: 15px / weight 500
- Padding: 14px 24px
- Gap: 0

**Pill Tabs**
- Background (inactive): `#f2f2f2`
- Background (active): `#00468c`
- Text (active): `#ffffff`
- Radius: 9999px
- Padding: 10px 24px
- Font: 14px / weight 600

### Accordion / FAQ
- Container border: `1px solid #dddddd`
- Container radius: 5px
- Item border-bottom: `1px solid #dddddd`
- Question: 16px / weight 600 / `#1c1c1c`
- Question padding: 20px 24px
- Answer: 16px / weight 400 / `#3c3c3c`
- Answer padding: 0 24px 20px
- Toggle icon: chevron, 20px, `#999999`, rotate 180deg on open
- Hover: background `#eff6fa`

### Table
- Header background: `#eff6fa`
- Header text: `#00468c` / 14px / weight 700
- Header padding: 14px 16px
- Row border-bottom: `1px solid #dddddd`
- Row padding: 14px 16px
- Row hover: `#f2f2f2`
- Alternate rows: `#fafafa`
- Font: 15px / weight 400

### Pricing Table
- Card background: `#ffffff`
- Card border: `1px solid #dddddd`
- Card radius: 5px
- Card shadow: `0 6px 6px -6px #cccccc`
- Recommended card: border `3px solid #00468c`, 上部に `#ffda55` バッジ「おすすめ」
- Plan name: 22px / weight 700 / Sans-serif / `#00468c`
- Price: 40px / weight 700 / `#1c1c1c`
- Price period: 14px / weight 400 / `#666666`
- Feature list: 15px, checkmark icon `#238c00`, line-height 2.0
- CTA: full-width Primary CTA style（9999px radius）

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid #dddddd`
- Radius: 5px
- Padding: 30px
- Quote text: 16px / weight 400 / `#3c3c3c` / line-height 1.9
- Author name: 15px / weight 600 / `#1c1c1c`
- Author role: 13px / weight 400 / `#666666`
- Avatar: 48px circle, background `#eff6fa`, border `2px solid #00468c`
- Star rating: `#ffda55`（★）

### Alert / Notice

**Info**
- Background: `#eff6fa`
- Border-left: 4px solid `#0085b2`
- Text: `#3c3c3c`
- Radius: 5px
- Padding: 16px 20px

**Success**
- Background: `rgba(35,140,0,0.08)`
- Border-left: 4px solid `#238c00`

**Warning**
- Background: `rgba(217,109,0,0.08)`
- Border-left: 4px solid `#d96d00`

**Error**
- Background: `rgba(198,40,40,0.08)`
- Border-left: 4px solid `#c62828`

### Step / Timeline
- Line: 3px solid `#dddddd`, vertical
- Step circle: 40px, background `#00468c`, text `#ffffff`, font 16px weight 700
- Completed circle: background `#238c00`
- Step title: 18px / weight 600 / `#1c1c1c`
- Step description: 15px / weight 400 / `#3c3c3c`
- Connector line position: left 19px (center of circle)

### Checklist
- Icon: ✓ checkmark, 16px, color `#ffffff`
- Icon background: `#00468c`, 24px circle
- Text: 16px / weight 400 / `#3c3c3c`
- Line-height: 2.0
- Item gap: 14px

### CTA Banner
- Background: `linear-gradient(135deg, #00468c, #00aed9)`
- Text: `#ffffff` / 28px / weight 700 / Sans-serif
- Sub-text: `rgba(255,255,255,0.85)` / 16px
- Button: `#ffda55` bg, `#1c1c1c` text, 9999px radius
- Button hover: `#fbc734`
- Padding: 56px 40px
- Radius: 5px

### Logo Bar
- Background: `#f2f2f2`
- Logos: grayscale, opacity 0.4, hover opacity 1.0
- Height: 36px per logo
- Gap: 48px
- Padding: 40px 0
- 横スクロール or 折り返し

### Progress Bar
- Track: `#dddddd`, height 8px, radius 4px
- Fill: `linear-gradient(90deg, #00468c, #0085b2)`, radius 4px
- Label: 14px / weight 600 / `#3c3c3c`

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.5)`
- Background: `#ffffff`
- Radius: 8px
- Shadow: `0 6px 16px rgba(0,0,0,0.1)`
- Header: border-bottom `1px solid #dddddd`, padding 20px 24px
- Body: padding 24px
- Footer: border-top `1px solid #dddddd`, padding 16px 24px, flex justify-end
- Close button: top-right, 24px, `#999999`, hover `#1c1c1c`
- Max-width: 600px

### Floating CTA
- Position: fixed bottom-right, 24px margin
- Background: `#ffda55`
- Text: `#1c1c1c`
- Radius: 9999px
- Shadow: `0 4px 16px rgba(0,0,0,0.12)`
- Padding: 16px 32px
- Font: 15px / weight 600
- Hover: `#fbc734`
- Mobile: full-width, fixed bottom 0, radius 0

## 5. Layout Principles

### Spacing Scale
4px — 8px — 12px — 16px — 24px — 32px — 48px — 64px — 100px — 128px

### Grid
- Max width: 1200px
- Columns: 12
- Gutter: 30px（デスクトップ）/ 15px（モバイル）

### Whitespace
- セクション間 80px-100px（PC）/ 50px（SP）
- カードグリッド間 30px
- テキストブロックの最大幅 760px（長文の可読性）
- 余白でセクションを区切り、交互背景色も併用

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | `1px solid #dddddd` | ボーダーのみ（デフォルト） |
| Level 1 | `0 2px 4px rgba(0,0,0,0.06)` | カード通常時 |
| Level 2 | `0 6px 6px -6px #cccccc` | カード強調 |
| Level 3 | `0 6px 16px rgba(0,0,0,0.1)` | ホバー、ドロップダウン |
| Level 4 | `0 12px 50px rgba(0,0,0,0.15)` | モーダル、オーバーレイ |

- ヒーロー内テキストには `text-shadow: 0 2px 8px rgba(0,0,0,0.3)` 可
- カードホバーで Level 1 → Level 3 にトランジション

## 7. Do's and Don'ts

### Do
- ブルーグラデーションはヒーローとCTAバナーに限定して使う
- イエロー (`#ffda55`) はCTAボタンとバッジの強調に使う
- ボタンは完全角丸（9999px）で統一する
- セクション背景は `#fafafa` と `#eff6fa` を交互に使い、リズムを作る
- 見出しに `#00468c` のアクセントカラーを使い、視線誘導する
- キャッチコピーのみ明朝体を使い、本文はゴシック体で統一する
- 数値（実績・人数等）は大きく太く表示して目を引く

### Don't
- イエローを背景全面に使わない（`#fff8e3` のサブトーンを使う）
- 明朝体を本文やボタンに使わない（キャッチコピーのみ）
- ブルーグラデーションを小さなUI要素に使わない
- border-radius を中途半端にしない（5px or 9999px の二択）
- 3色以上のアクセントカラーを同一セクションに混ぜない
- ダーク背景にダーク文字を置かない（コントラスト比 4.5:1 以上を維持）
- カード内にカードを入れ子にしない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、見出し最大24px、padding 15px、ボタン幅220px・高さ50px |
| Tablet | 768-991px | 2列グリッド、見出し最大28px |
| Desktop | > 991px | 12列、見出し最大46px、max-width 1200px |

- ヒーロー高さ: PC 940px → SP 600px
- タッチターゲット最小 44px × 44px
- モバイルではフローティングCTAを画面下端に固定表示
- テーブルは横スクロール可能にする（モバイル）
- ヒーローのセリフ体はモバイルでも維持（32px以上）

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Background: #fafafa
Card: #ffffff
Surface Alt 1: #eff6fa (blue tint)
Surface Alt 2: #fff8e3 (yellow tint)
Surface Gray: #f2f2f2

Accent Primary: #00468c
Accent Secondary: #0085b2
Accent Hover: #003366
Accent Yellow: #ffda55
Accent Yellow Hover: #fbc734

Text Primary: #1c1c1c
Text Body: #3c3c3c
Text Secondary: #666666
Text Muted: #999999
Text On Dark: #ffffff

Border: #dddddd
Shadow Card: 0 6px 6px -6px #cccccc
Shadow Subtle: 0 2px 4px rgba(0,0,0,0.06)

Gradient Hero: linear-gradient(135deg, #00468c, #00aed9)

Success: #238c00
Warning: #d96d00
Error: #c62828

Heading JP: Noto Sans JP 700
Catch JP: Shippori Mincho 600
Body JP: Noto Sans JP 400
Heading EN: Inter 700
Body EN: Inter 400
Button: Noto Sans JP 600

Radius Small: 5px
Radius Pill: 9999px (buttons, badges)
Max width: 1200px
Section gap: 80-100px (PC) / 50px (SP)
```
