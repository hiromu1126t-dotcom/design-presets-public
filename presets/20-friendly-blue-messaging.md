# DESIGN.md — Friendly Blue Messaging

温かみのあるオフホワイトキャンバスにオレンジアクセントを配した、親しみやすいカスタマーサポート・メッセージング系デザイン。極端な負のレタースペーシングとライン高さ1.00の見出しで、看板のような圧縮されたヘッドラインを実現。シャープな4pxラジアスとスケールホバーが特徴。

## 1. Visual Theme & Atmosphere

温かみのあるオフホワイトキャンバス (`#faf9f6`) にオフブラック (`#111111`) テキスト、シグネチャーオレンジ (`#ff5600`) が唯一の鮮やかなアクセント。マガジンのような親密な読書体験を提供する。見出しは極端な負のレタースペーシング（英語のみ）と一貫した1.00のライン高さで、ビルボードのような圧縮されたヘッドラインを生み出す。

**Key Characteristics:**
- 温かみのあるオフホワイトキャンバス (`#faf9f6`) + オート調ボーダー (`#dedbd6`)
- 英語見出しに極端な負のトラッキング（-2.4px at 80px）+ ライン高さ1.00
- シグネチャーオレンジ (`#ff5600`) が唯一のブランドアクセント
- シャープな4px border-radius — ニア矩形のボタン
- Scale(1.1) ホバー + scale(0.85) アクティブ — 物理的なボタンインタラクション
- 大文字ラベル + ワイドトラッキング（0.6px-1.2px）のモノスペースラベル
- oklab カラー値によるソフィスティケートな不透明度管理

## 2. Color Palette & Roles

### Primary
- **Off Black** (`#111111`): プライマリテキスト、ボタン背景
- **Pure White** (`#ffffff`): プライマリサーフェス
- **Warm Cream** (`#faf9f6`): ボタン背景、カードサーフェス
- **Signature Orange** (`#ff5600`): プライマリブランドアクセント
- **Report Orange** (`#fe4c02`): データ可視化

### Report Palette
- **Report Blue** (`#65b5ff`)
- **Report Green** (`#0bdf50`)
- **Report Red** (`#c41c1c`)
- **Report Pink** (`#ff2067`)
- **Report Lime** (`#b3e01c`)
- **Green** (`#00da00`)
- **Deep Blue** (`#0007cb`)

### Neutral Scale (Warm)
- **Black 80** (`#313130`): ダークニュートラル
- **Black 60** (`#626260`): ミッドニュートラル
- **Black 50** (`#7b7b78`): ミュートテキスト
- **Content Tertiary** (`#9c9fa5`): ターシャリコンテンツ
- **Oat Border** (`#dedbd6`): ウォームボーダー
- **Warm Sand** (`#d3cec6`): ライトウォームニュートラル

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"DM Sans", ui-sans-serif, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"DM Sans", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **セリフ（エディトリアル）**: `"Shippori Mincho", "Noto Serif JP", Georgia, serif`
- **モノスペース**: `"DM Mono", ui-monospace, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 80px (5rem) | 400 | 1.4 | -2.4px | 0.02em | 最大インパクト |
| Section Heading | 54px (3.375rem) | 400 | 1.4 | -1.6px | 0.02em | セクションタイトル |
| Sub-heading | 40px (2.5rem) | 400 | 1.4 | -1.2px | 0.02em | サブ見出し |
| Card Title | 32px (2rem) | 400 | 1.4 | -0.96px | 0.02em | カード見出し |
| Feature Title | 24px (1.5rem) | 400 | 1.5 | -0.48px | 0.03em | フィーチャータイトル |
| Body Emphasis | 20px (1.25rem) | 400 | 1.5 | -0.2px | 0.03em | 強調本文 |
| Nav / UI | 18px (1.125rem) | 400 | 1.5 | normal | 0.04em | ナビゲーション |
| Body | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 標準本文 |
| Body Light | 16px (1rem) | 300 | 1.7 | normal | 0.04em | 軽い本文 |
| Button | 16px (1rem) | 400 | 1.5 | normal | 0.04em | ボタンラベル |
| Button Bold | 16px (1rem) | 700 | 1.4 | 0.16px | 0.04em | 強調ボタン |
| Serif Body | 16px (1rem) | 300 | 1.7 | normal | 0.04em | エディトリアル本文 |
| Mono Label | 12px (0.75rem) | 500 | 1.5 | 0.6px-1.2px | 0.06em | `text-transform: uppercase` |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は絶対に適用しない（英語のみ負のトラッキング使用）
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `DM Sans` wght@300;400;700 + `DM Mono` wght@400;500 + `Shippori Mincho` wght@300;400 + `Noto Sans JP` wght@400;700
- 日本語見出しは行間 1.4 以上を確保（英語見出しが1.00でも日本語は1.4）

## 4. Component Stylings

### Buttons

**Primary Dark**
- Background: `#111111`
- Text: `#ffffff`
- Padding: 0px 14px
- Radius: 4px
- Hover: 白背景、ダークテキスト、scale(1.1)
- Active: グリーン背景 (`#2c6415`)、scale(0.85)

**Outlined**
- Background: transparent
- Text: `#111111`
- Border: `1px solid #111111`
- Radius: 4px
- 同じスケールホバー/アクティブ動作

**Warm Card Button**
- Background: `#faf9f6`
- Text: `#111111`
- Padding: 16px
- Border: `1px solid` (10%不透明度)

### Cards & Containers
- Background: `#faf9f6`（ウォームクリーム）
- Border: `1px solid #dedbd6`（ウォームオート）
- Radius: 8px
- シャドウなし

### Navigation
- 16px リンク
- オフブラックテキスト on ホワイト
- 4px-6px ラジアスボタン
- オレンジアクセント for AI機能

### Header / Navigation
- Background: `rgba(250,249,246,0.85)`, `backdrop-filter: blur(12px)`
- Position: `fixed`, top 0, `z-index: 100`, height 64px
- Nav links: 14px weight 500, `#7b7b78`, hover `#111111`
- CTA in nav: Primary Dark (4px radius)
- Mobile: ハンバーガーメニュー、530px 以下で切替

### Footer
- Background: `#111111`
- Text: `#ffffff`, リンク `#ff5600` hover
- Layout: 4カラムグリッド → モバイル1カラム
- Bottom bar: `border-top: 1px solid #313130`
- Padding: 48px 0

### Tabs

**Underline Variant**
- Border-bottom: `2px solid transparent`（非アクティブ）
- Active: `border-bottom: 2px solid #ff5600`
- Text: 14px weight 500, `#7b7b78`、active `#111111`

**Pill Variant**
- Active: background `#ff5600`, text `#ffffff`
- Inactive: background `#faf9f6`, text `#7b7b78`
- Radius: 9999px
- Padding: 8px 16px

### Accordion / FAQ
- Container: `1px solid #dedbd6`, radius 8px
- Question: 16px weight 600, `#111111`
- Answer: 16px weight 400, `#626260`, line-height 1.8
- Chevron: `#7b7b78`, 回転アニメーション
- Divider: `1px solid #dedbd6`
- Padding: 16px 20px

### Table
- Header bg: `#faf9f6`
- Header text: 13px weight 600 uppercase, `#7b7b78`
- Row border: `1px solid #dedbd6`
- Row hover: `rgba(255,86,0,0.04)`
- Cell padding: 12px 16px

### Pricing Table
- Card: `1px solid #dedbd6`, radius 8px
- Recommended: `border: 2px solid #ff5600`, バッジ `#ff5600` bg + `#ffffff` text
- Price: 36px weight 700, `#111111`
- Feature list: checkmark `#ff5600`, 16px weight 400
- CTA: フル幅 Primary Dark (4px radius)

### Testimonial Card
- Background: `#faf9f6`
- Border: `1px solid #dedbd6`, radius 8px
- Quote: 15px weight 400, `#111111`, line-height 1.8
- Author: 14px weight 600, `#111111`
- Avatar: 40px, `border-radius: 50%`

### Alert / Notice

**Info**
- Background: `rgba(255,86,0,0.1)`
- Border-left: `4px solid #ff5600`
- Radius: 8px
- Text: 14px weight 500, `#111111`

**Success**
- Background: `rgba(0,218,0,0.1)`
- Border-left: `4px solid #00da00`

**Warning**
- Background: `rgba(255,180,0,0.1)`
- Border-left: `4px solid #ffb400`

### Step / Timeline
- Vertical line: `2px solid #dedbd6`
- Circle: 32px, background `#ff5600`, text `#ffffff`
- Step title: 18px weight 600, `#111111`
- Step body: 16px weight 400, `#626260`

### Checklist
- Checkmark: `#ff5600` icon
- Circle bg: `rgba(255,86,0,0.15)`, 24px
- Text: 16px weight 400, `#111111`, line-height 2.0

### CTA Banner
- Background: `#ff5600`
- Heading: 24px weight 700, `#ffffff`
- Button: `#ffffff` bg, `#ff5600` text, 4px radius
- Padding: 48px

### Logo Bar
- Filter: `grayscale(1)`, opacity `0.5` → hover `1.0`
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `#dedbd6`, radius 3px
- Fill: `#ff5600`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Card: `#ffffff` bg, radius 12px
- Border: `1px solid #dedbd6`
- Max-width: 560px
- Padding: 32px

### Floating CTA
- Position: fixed, bottom-right (24px offset)
- Background: `#ff5600`
- Text: `#ffffff`, 14px weight 600
- Radius: 9999px
- Padding: 12px 24px

## 5. Layout Principles

### Spacing Scale
8px — base
10px — tight
12px — compact
14px — button
16px — standard
20px — comfortable
24px — component gap
32px — section inner
40px — medium
48px — section gap
60px — large
64px — section
80px — major
96px — hero

### Grid
- Max width: 約1200px
- センタードコンテンツセクション
- フル幅ダークフッター

### Whitespace
- 温かみのある呼吸感。セクション間に十分な余白
- ボーダーカラーとサーフェスティントで深度を表現

### Border Radius Scale
- 4px: ボタン
- 6px: ナビアイテム
- 8px: カード、コンテナ

## 6. Depth & Elevation

最小限のシャドウ。ウォームボーダーカラーとサーフェスティントで深度を表現。

| Level | Treatment | 用途 |
|-------|-----------|------|
| Flat (Level 0) | シャドウなし | デフォルト |
| Bordered (Level 1) | `1px solid #dedbd6` | カード、コンテナ |
| Strong Border | `1px solid #111111` | 強調区切り |

## 7. Do's and Don'ts

### Do
- 英語見出しに負のトラッキングとライン高さ1.00を適用（日本語見出しは1.4以上）
- ボタンに4px radius — シャープなジオメトリがアイデンティティ
- オレンジ (`#ff5600`) はAI/ブランドアクセントのみ
- ボタンに scale(1.1) ホバーを適用
- ウォームニュートラル (#faf9f6, #dedbd6) を使用

### Don't
- ボタンを4px以上に丸くしない
- オレンジを装飾的に使わない
- クールグレーボーダーを使わない — 常にウォームオートトーン
- 日本語テキストに負のトラッキングを適用しない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | <530px | 1カラム、縮小パディング |
| Mobile Large | 530-768px | わずかな水平余裕 |
| Tablet | 768-896px | 2カラムグリッド |
| Desktop | >896px | フルレイアウト |

- ヒーロー: 80px → 40px にスケール
- タッチターゲット最小 44px × 44px

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Text: #111111
Background: #faf9f6
Accent: #ff5600
Border: #dedbd6
Muted: #7b7b78

Heading font: DM Sans 400 (EN) + Noto Sans JP 400 (JP)
Body font: DM Sans 400 (EN) + Noto Sans JP 400 (JP)
Serif: Shippori Mincho 300 (EN/JP)
Mono: DM Mono 500

Radius: 4px (buttons) / 8px (cards)
Max width: 1200px
Section gap: 48-96px
```
