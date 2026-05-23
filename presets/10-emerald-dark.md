# DESIGN.md — Emerald Dark

ダークモードネイティブのデベロッパー向けデザイン。深い黒背景にエメラルドグリーンのアクセントを配し、プレミアムなコードエディタのような雰囲気を演出する。

## 1. Visual Theme & Atmosphere

ニアブラック（`#0f0f0f`、`#171717`）の深い背景にエメラルドグリーン（`#3ecf8e`、`#00c573`）のアクセントを配した、ダークモードネイティブのデザイン。ターミナルウィンドウから生まれ、洗練されたマーケティング面に進化したような、開発者の魂を失わない美しさ。

ジオメトリックなサンセリフ体の丸みのあるターミナルがテクニカルなエッジを和らげる。HSL ベースのカラートークンとアルファチャンネルで半透明レイヤリングを実現し、最小限のカラー素材から豊かで立体的なパレットを生む。

**Key Characteristics:**
- ダークモードネイティブ: ニアブラック背景（`#0f0f0f`、`#171717`）— 純黒は使わない
- エメラルドグリーン（`#3ecf8e`、`#00c573`）はアイデンティティマーカーとして控えめに使用
- ジオメトリック・サンセリフ体（丸みのあるターミナル）
- 等幅フォントの大文字ラベル（letter-spacing 1.2px）
- HSL ベースカラートークン＋アルファで半透明レイヤリング
- ピルボタン（9999px）が CTA、6px が二次要素
- ボーダー階層（`#242424` → `#2e2e2e` → `#363636`）で奥行きを表現
- シャドウほぼ不使用 — ボーダーコントラストと透明度で深度を表現

## 2. Color Palette & Roles

### Brand
- **Emerald Green** (`#3ecf8e`): ブランドカラー、ロゴ、アクセントボーダー
- **Green Link** (`#00c573`): リンク、アクション用グリーン
- **Green Border** (`rgba(62, 207, 142, 0.3)`): 微細なグリーンボーダーアクセント

### Neutral Scale (Dark Mode)
- **Near Black** (`#0f0f0f`): プライマリボタン背景、最深面
- **Dark** (`#171717`): ページ背景、プライマリキャンバス
- **Dark Border** (`#242424`): 水平ルール、セクション区切り
- **Border Dark** (`#2e2e2e`): カードボーダー、タブボーダー
- **Mid Border** (`#363636`): ボタンボーダー、区切り
- **Border Light** (`#393939`): 二次ボーダー
- **Charcoal** (`#434343`): 三次ボーダー
- **Dark Gray** (`#4d4d4d`): 濃い二次テキスト
- **Mid Gray** (`#898989`): ミュートテキスト、リンク色
- **Light Gray** (`#b4b4b4`): 二次リンクテキスト
- **Near White** (`#efefef`): 薄いボーダー
- **Off White** (`#fafafa`): プライマリテキスト、ボタンテキスト

### Surface & Overlay
- **Glass Dark** (`rgba(41, 41, 41, 0.84)`): 半透明ダークオーバーレイ
- **Slate Alpha** (`hsla(210, 87.8%, 16.1%, 0.031)`): 超微細なブルーウォッシュ

### Shadow
- シャドウほぼ不使用。奥行きはボーダーコントラストとサーフェス色差で表現
- Focus: `rgba(0, 0, 0, 0.1) 0px 4px 12px` — 最小限、機能的

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", Helvetica Neue, Helvetica, Arial, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード・ラベル**: `"Source Code Pro", "Office Code Pro", Menlo, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 72px (4.5rem) | 400 | 1.4 | normal | 0.02em | 最大密度、ゼロ無駄 |
| Section Heading | 36px (2.25rem) | 400 | 1.5 | normal | 0.02em | セクション見出し |
| Card Title | 24px (1.5rem) | 400 | 1.5 | -0.16px | 0.03em | 微細な負トラッキング |
| Sub-heading | 18px (1.13rem) | 400 | 1.6 | normal | 0.03em | 二次見出し |
| Body | 16px (1rem) | 400 | 1.7 | normal | 0.04em | 標準本文 |
| Nav Link | 14px (0.875rem) | 500 | 1.43 | normal | 0.02em | ナビゲーション |
| Button | 14px (0.875rem) | 500 | 1.14 | normal | 0.02em | ボタンラベル |
| Caption | 14px (0.875rem) | 400-500 | 1.43 | normal | 0.02em | メタデータ |
| Small | 12px (0.75rem) | 400 | 1.5 | normal | 0.02em | フッターリンク |
| Code Label | 12px (0.75rem) | 400 | 1.33 | 1.2px | — | `text-transform: uppercase` |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `Inter` wght@400;500 + `Noto Sans JP` wght@400;700 + `Source Code Pro` wght@400
- ウェイト抑制: ほぼ全テキスト weight 400、ナビ・ボタンのみ 500

## 4. Component Stylings

### Buttons

**Primary Pill (Dark)**
- Background: `#0f0f0f`
- Text: `#fafafa`
- Padding: 8px 32px
- Radius: 9999px（フルピル）
- Border: `1px solid #fafafa`（ダーク上の白ボーダー）
- Focus shadow: `rgba(0, 0, 0, 0.1) 0px 4px 12px`

**Secondary Pill (Dark, Muted)**
- Background: `#0f0f0f`
- Text: `#fafafa`
- Padding: 8px 32px
- Radius: 9999px
- Border: `1px solid #2e2e2e`（ダークボーダー）
- Opacity: 0.8

**Ghost Button**
- Background: transparent
- Text: `#fafafa`
- Padding: 8px
- Radius: 6px
- Border: `1px solid transparent`

### Cards & Containers
- Background: `#171717` or やや明るめ
- Border: `1px solid #2e2e2e` or `#363636`
- Radius: 8px-16px
- シャドウなし — ボーダーでエッジ定義
- Internal padding: 16px-24px

### Tabs
- Border: `1px solid #2e2e2e`
- Radius: 9999px（ピルタブ）
- Active: グリーンアクセントまたは明るめサーフェス

### Links
- **Green**: `#00c573` — ブランドリンク
- **Primary Light**: `#fafafa` — ダーク上の標準リンク
- **Secondary**: `#b4b4b4` — ミュートリンク
- **Muted**: `#898989` — 三次リンク

### Header / Navigation
- Background: `rgba(23, 23, 23, 0.85)`
- Backdrop: `blur(12px)`
- Position: fixed top, z-index 100
- Height: 64px
- Border-bottom: `1px solid #242424`
- Nav links: 14px / weight 500 / `#898989`
- Nav hover: `#fafafa`
- Mobile: hamburger menu icon (`#fafafa`), slide-in drawer

### Footer
- Background: `#0f0f0f`
- Text: `#fafafa` (heading), `#898989` (links), `#4d4d4d` (muted)
- Layout: 4-column grid → 1-column mobile
- Padding: 48px 0
- Bottom bar: `border-top: 1px solid #242424`, padding 24px 0
- Link hover: `#fafafa`

### Tabs

**Underline Variant**
- Container border-bottom: `1px solid #2e2e2e`
- Tab text: 14px / weight 500 / `#898989`
- Active: `#3ecf8e`, border-bottom `2px solid #3ecf8e`
- Hover: `#fafafa`
- Padding: 10px 16px

**Pill Variant**
- Active: background `#3ecf8e`, text `#0f0f0f`, radius 9999px
- Inactive: background `#171717`, text `#898989`, border `1px solid #2e2e2e`, radius 9999px
- Padding: 6px 16px
- Gap: 4px

### Accordion / FAQ
- Container: background `#171717`, border `1px solid #2e2e2e`, radius 8px
- Question: 16px / weight 600 / `#fafafa`, padding 16px 20px
- Answer: 16px / weight 400 / `#b4b4b4`, padding 0 20px 16px
- Divider: `1px solid #2e2e2e`
- Chevron: `#898989`, 20px, rotate 180deg on open
- Hover: border `1px solid #363636`

### Table
- Header: background `#0f0f0f`, border-bottom `1px solid #2e2e2e`
- Header text: 13px / weight 600 / uppercase / `#fafafa`
- Row border-bottom: `1px solid #2e2e2e`
- Cell padding: 12px 16px
- Row hover: background `rgba(62, 207, 142, 0.05)`
- Text: 14px / weight 400 / `#b4b4b4`

### Pricing Table
- Card: background `#171717`, border `1px solid #2e2e2e`, radius 8px
- Recommended: border `1px solid rgba(62, 207, 142, 0.3)`, badge background `rgba(62, 207, 142, 0.15)` text `#3ecf8e` radius 9999px
- Plan name: 24px / weight 400 / `#fafafa`
- Price: 36px / weight 700 / `#fafafa`
- Feature list: 16px / weight 400 / `#b4b4b4`, checkmark `#3ecf8e`
- CTA: full-width pill, background `#0f0f0f`, text `#fafafa`, border `1px solid #fafafa`, radius 9999px, padding 12px 0
- Card padding: 32px

### Testimonial Card
- Background: `#171717`
- Border: `1px solid #2e2e2e`
- Radius: 8px
- Padding: 24px
- Quote: 15px / weight 400 / `#b4b4b4`, line-height 1.7
- Author name: 14px / weight 600 / `#fafafa`
- Author role: 14px / weight 400 / `#898989`
- Avatar: 40px, border-radius 50%

### Alert / Notice

**Info**
- Background: `rgba(62, 207, 142, 0.1)`
- Border-left: `4px solid #3ecf8e`
- Radius: 8px
- Padding: 16px 20px
- Text: 14px / weight 500 / `#fafafa`

**Success**
- Background: `rgba(62, 207, 142, 0.1)`
- Border-left: `4px solid #3ecf8e`

**Warning**
- Background: `rgba(245, 158, 11, 0.1)`
- Border-left: `4px solid #f59e0b`

### Step / Timeline
- Vertical line: `2px solid #2e2e2e`
- Circle: 32px, background `#3ecf8e`, text `#0f0f0f`, border-radius 50%
- Step title: 18px / weight 600 / `#fafafa`
- Step description: 16px / weight 400 / `#b4b4b4`
- Gap between steps: 32px

### Checklist
- Checkmark: `#3ecf8e`, 24px circle background `rgba(62, 207, 142, 0.15)`
- Text: 16px / weight 400 / `#b4b4b4`, line-height 2.0
- Gap between items: 8px

### CTA Banner
- Background: `#3ecf8e`
- Text: 24px / weight 700 / `#0f0f0f`
- Sub-text: 16px / weight 400 / `rgba(15, 15, 15, 0.8)`
- Button: background `#0f0f0f`, text `#3ecf8e`, radius 9999px, padding 12px 28px
- Padding: 48px
- Radius: 8px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Alignment: center, flex-wrap
- Filter: brightness(0) invert(1) (for dark bg)
- Transition: opacity 0.3s ease

### Progress Bar
- Track: 6px height, background `#2e2e2e`, radius 3px
- Fill: background `#3ecf8e`, radius 3px
- Animation: transition width 0.4s ease

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: background `#171717`, border `1px solid #363636`, radius 12px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 4px 12px`
- Max-width: 560px
- Padding: 32px
- Close button: 24px, `#898989`, hover `#fafafa`

### Floating CTA
- Position: fixed, bottom 24px, right 24px
- Background: `#3ecf8e`
- Text: `#0f0f0f`, 14px / weight 500
- Radius: 9999px
- Padding: 12px 24px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 4px 12px`
- Hover: background `#00c573`
- z-index: 90

## 5. Layout Principles

### Spacing Scale
8px — base unit
1px, 4px, 6px — micro
8px, 12px, 16px, 20px, 24px — standard
32px, 40px, 48px — component gap
90px, 96px, 128px — major section gap

### Grid
- Centered content with generous max-width
- フルワイドダークセクション＋制約付き内部コンテンツ
- フィーチャーグリッド: アイコンベースのグリッド
- フッター: ダーク背景の多列レイアウト

### Whitespace
- セクション間 90-128px のドラマチックなスペーシング
- セクション内はタイト（16-24px）— 集中した情報クラスター
- ボーダーで空間を定義（余白＋シャドウではなく）

### Border Radius Scale
- Standard (6px): ゴーストボタン、小要素
- Comfortable (8px): カード、コンテナ
- Medium (11-12px): 中サイズパネル
- Large (16px): フィーチャーカード
- Pill (9999px): プライマリボタン、タブ

## 6. Depth & Elevation

| Level | Treatment | 用途 |
|-------|-----------|------|
| Flat (Level 0) | なし、border `#2e2e2e` | デフォルト、ほとんどの面 |
| Subtle Border (Level 1) | Border `#363636` or `#393939` | インタラクティブ要素、ホバー |
| Focus (Level 2) | `rgba(0, 0, 0, 0.1) 0px 4px 12px` | フォーカス状態のみ |
| Green Accent (Level 3) | Border `rgba(62, 207, 142, 0.3)` | ブランドハイライト要素 |

## 7. Do's and Don'ts

### Do
- ニアブラック背景（`#0f0f0f`、`#171717`）を使用
- エメラルドグリーン（`#3ecf8e`、`#00c573`）は控えめに — ボーダー、リンク、小アクセント
- ほぼ全テキスト weight 400、ボタン・ナビのみ 500
- Hero テキストの行間を 1.4 に（密度がシグネチャー）
- ボーダー色差（`#242424` → `#2e2e2e` → `#363636`）で奥行き
- ピル形状（9999px）はプライマリ CTA とタブ専用
- 等幅大文字ラベルで開発者文脈マーカー

### Don't
- box-shadow を追加しない — ダーク背景では不可視
- bold（700）を使わない — 400 と 500 のみ
- グリーンを背景や大面積に使わない
- Hero 行間を 1.4 以上にしない（日本語本文を除く）
- ボタンに大きな角丸（16px+）を使わない — ピル（9999px）か標準（6px）
- `#171717` より明るい背景をプライマリ面に使わない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | <600px | 1列、スタック、コンデンスナビ |
| Desktop | >600px | 多列グリッド、フルナビ |

- Hero 72px → 比例縮小
- セクション間: 90-128px → 48-64px
- ボタン: インライン → フルワイドスタック
- タッチターゲット最小 44x44px

## 9. Agent Prompt Guide

```
Background: #0f0f0f (button), #171717 (page)
Text: #fafafa (primary), #b4b4b4 (secondary), #898989 (muted)
Brand green: #3ecf8e (brand), #00c573 (links)
Borders: #242424 (subtle), #2e2e2e (standard), #363636 (prominent)
Green border: rgba(62, 207, 142, 0.3) (accent)

Heading font: Inter 400 (EN) + Noto Sans JP 400 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)
Code font: Source Code Pro 400

Radius: 6-8px (cards), 9999px (CTA pills)
Section gap: 90-128px
```
