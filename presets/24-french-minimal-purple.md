# DESIGN.md — French Minimal Purple

ゴールデンアンバーの暖色世界で構成されたヨーロピアンラグジュアリー風デザイン。82pxの巨大な見出しがビルボードのように視界を占め、シャープな直角ジオメトリとアンバーシャドウが午後の陽射しを再現する。

## 1. Visual Theme & Atmosphere

ウォームアイボリー（`#fffaeb`）のキャンバスに、サンシャインゴールドからバーントオレンジまでの暖色だけで構成された、ヨーロピアンな自信と温もりのデザイン。見出しは82pxの巨大サイズでウェイト400、aggressive な負のトラッキング（-2.05px）で、ビルボードやプロテストポスターのような宣言的な力強さを持つ。角丸はほぼゼロ — シャープで建築的なジオメトリが、暖色の柔らかさとテンションを生む。

**Key Characteristics:**
- ゴールデンアンバーの色世界: ペールクリーム (`#fffaeb`) からバーントオレンジ (`#fa520f`) まで
- 巨大ディスプレイ（82px）と aggressive な負のトラッキング（-2.05px）
- ウォームゴールデンシャドウ: アンバーティントの rgba 値
- ブロックグラデーション: イエロー → アンバー → オレンジ
- ほぼゼロの border-radius — シャープで建築的
- ウェイト400のみ — サイズと色で階層を表現

## 2. Color Palette & Roles

### Primary
- **Vivid Orange** (`#fa520f`): コアアクセント — 鮮やかなオレンジレッド
- **Flame** (`#fb6424`): やや明るいオレンジ、ホバー状態
- **Block Orange** (`#ff8105`): グラデーション用の純粋なオレンジ

### Secondary & Accent
- **Sunshine 900** (`#ff8a00`): ディープゴールデンアンバー
- **Sunshine 700** (`#ffa110`): ウォームアンバーゴールド — コアのサンシャインアクセント
- **Sunshine 500** (`#ffb83e`): ミディアムゴールデン
- **Sunshine 300** (`#ffd06a`): ライトゴールデン
- **Block Gold** (`#ffe295`): ペールゴールド
- **Bright Yellow** (`#ffd900`): グラデーション最上部の最も明るいトーン

### Surface & Background
- **Warm Ivory** (`#fffaeb`): 最も明るいページ背景 — 微かにウォーム
- **Cream** (`#fff0c2`): プライマリウォームサーフェス、セカンダリボタン背景
- **Pure White** (`#ffffff`): 最大コントラスト用
- **Near Black** (`#1f1f1f`): プライマリダークサーフェス、ボタン、テキスト

### Neutrals & Text
- **Near Black** (`#1f1f1f`): プライマリテキスト — 純黒より温かい
- **Pure White** (`#ffffff`): ダークサーフェス上のテキスト

### Shadow
- **Golden Shadow**: `rgba(127, 99, 21, 0.12) -8px 16px 39px, rgba(127, 99, 21, 0.1) -33px 64px 72px, rgba(127, 99, 21, 0.06) -73px 144px 97px` — 5層のカスケーディングウォームシャドウ

### Gradient System
- **Block Gradient**: Yellow (`#ffd900`) → Gold (`#ffe295`) → Amber (`#ffa110`) → Orange (`#ff8105`) → Flame (`#fb6424`) → Orange (`#fa520f`)

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"DM Sans", Arial, ui-sans-serif, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"DM Sans", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 82px (5.13rem) | 400 | 1.4 | -2.05px | 0.02em | ビルボードスケール |
| Section Heading | 56px (3.5rem) | 400 | 1.4 | normal | 0.02em | フィーチャーセクション |
| Sub-heading Large | 48px (3rem) | 400 | 1.4 | normal | 0.02em | セカンダリタイトル |
| Sub-heading | 32px (2rem) | 400 | 1.5 | normal | 0.02em | カード見出し |
| Card Title | 30px (1.88rem) | 400 | 1.5 | normal | 0.02em | 中レベル見出し |
| Feature Title | 24px (1.5rem) | 400 | 1.6 | normal | 0.02em | 小見出し |
| Body / Button | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 本文、ボタン |
| Button Uppercase | 16px (1rem) | 400 | 1.0 | normal | 0.04em | 大文字CTAラベル |
| Caption | 14px (0.88rem) | 400 | 1.7 | normal | 0.02em | メタデータ |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `DM Sans` wght@400 + `Noto Sans JP` wght@400;700
- ウェイト400のみ使用 — サイズと色で階層を表現、ウェイトバリエーションなし

## 4. Component Stylings

### Buttons

**Cream Surface**
- Background: Cream (`#fff0c2`)
- Text: `#1f1f1f`
- Padding: 12px 24px
- Radius: 0px（シャープ）
- ウォームなセカンダリCTA

**Dark Solid**
- Background: `#1f1f1f`
- Text: `#ffffff`
- Padding: 12px 24px
- Radius: 0px（シャープ）
- プライマリアクション

**Ghost / Transparent**
- Background: transparent（微暗オーバーレイ）
- Text: `#1f1f1f`
- Opacity: 0.4

**Text / Underline**
- Background: transparent
- Text: `#1f1f1f`
- Padding: 8px 0px 0px

### Cards & Containers
- Background: Warm Ivory (`#fffaeb`)、Cream (`#fff0c2`)、または Pure White
- Border: なし — 背景色でコンテナを定義
- Radius: ほぼゼロ — シャープな直角
- Shadow: ゴールデン多層（`rgba(127, 99, 21, 0.12) -8px 16px 39px` を含む5層）
- Padding: 32px

### Input Fields
- Border: `hsl(240, 5.9%, 90%)`
- Focus: アクセントカラーリング
- Radius: 0px

### Header / Navigation
- Background: `rgba(255,250,235,0.85)`, `backdrop-filter: blur(12px)`
- Position: `fixed`, top 0, `z-index: 100`, height 64px
- Nav links: 14px weight 400, `#1f1f1f` at 60% opacity, hover `#1f1f1f`
- CTA in nav: Dark Solid (0px radius)
- Mobile: ハンバーガーメニュー、640px 以下で切替

### Footer
- Background: `#1f1f1f`
- Text: `#ffffff`, リンク `#ffa110` hover
- Layout: 4カラムグリッド → モバイル1カラム
- Bottom bar: `border-top: 1px solid rgba(255,255,255,0.15)`
- Padding: 48px 0

### Tabs

**Underline Variant**
- Border-bottom: `2px solid transparent`（非アクティブ）
- Active: `border-bottom: 2px solid #fa520f`
- Text: 14px weight 400, `#1f1f1f` at 60% opacity、active `#1f1f1f`

**Pill Variant**
- Active: background `#fa520f`, text `#ffffff`
- Inactive: background `#fff0c2`, text `#1f1f1f`
- Radius: 9999px
- Padding: 8px 16px

### Accordion / FAQ
- Container: border none, radius 0px（シャープ）
- Question: 16px weight 400, `#1f1f1f`（サイズで階層表現）
- Answer: 16px weight 400, `#1f1f1f` at 70% opacity, line-height 1.8
- Chevron: `#1f1f1f` at 50% opacity, 回転アニメーション
- Divider: `1px solid hsl(240, 5.9%, 90%)`
- Padding: 16px 0

### Table
- Header bg: `#fff0c2`
- Header text: 13px weight 400 uppercase, `#1f1f1f`
- Row border: `1px solid hsl(240, 5.9%, 90%)`
- Row hover: `rgba(250,82,15,0.04)`
- Cell padding: 12px 16px

### Pricing Table
- Card: background `#fffaeb`, radius 0px（シャープ）
- Recommended: `border: 2px solid #fa520f`, バッジ `#fa520f` bg + `#ffffff` text
- Price: 36px weight 400, `#1f1f1f`
- Feature list: checkmark `#fa520f`, 16px weight 400
- CTA: フル幅 Dark Solid (0px radius)
- Shadow: `rgba(127,99,21,0.12) -8px 16px 39px, rgba(127,99,21,0.1) -33px 64px 72px, rgba(127,99,21,0.06) -73px 144px 97px`

### Testimonial Card
- Background: `#fffaeb`
- Border: none, radius 0px
- Shadow: `rgba(127,99,21,0.12) -8px 16px 39px, rgba(127,99,21,0.1) -33px 64px 72px, rgba(127,99,21,0.06) -73px 144px 97px`
- Quote: 15px weight 400, `#1f1f1f`, line-height 1.8
- Author: 14px weight 400, `#1f1f1f`
- Avatar: 40px, `border-radius: 50%`

### Alert / Notice

**Info**
- Background: `rgba(250,82,15,0.1)`
- Border-left: `4px solid #fa520f`
- Radius: 0px
- Text: 14px weight 400, `#1f1f1f`

**Success**
- Background: `rgba(255,161,16,0.15)`
- Border-left: `4px solid #ffa110`

**Warning**
- Background: `rgba(255,217,0,0.15)`
- Border-left: `4px solid #ffd900`

### Step / Timeline
- Vertical line: `2px solid #fff0c2`
- Circle: 32px, background `#fa520f`, text `#ffffff`
- Step title: 18px weight 400, `#1f1f1f`
- Step body: 16px weight 400, `#1f1f1f` at 70% opacity

### Checklist
- Checkmark: `#fa520f` icon
- Circle bg: `rgba(250,82,15,0.15)`, 24px
- Text: 16px weight 400, `#1f1f1f`, line-height 2.0

### CTA Banner
- Background: `#fa520f`
- Heading: 24px weight 400, `#ffffff`
- Button: `#ffffff` bg, `#fa520f` text, 0px radius
- Padding: 48px

### Logo Bar
- Filter: `grayscale(1)`, opacity `0.5` → hover `1.0`
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `#fff0c2`, radius 3px
- Fill: `#fa520f`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Card: `#fffaeb` bg, radius 0px
- Shadow: `rgba(127,99,21,0.12) -8px 16px 39px, rgba(127,99,21,0.1) -33px 64px 72px, rgba(127,99,21,0.06) -73px 144px 97px`
- Max-width: 560px
- Padding: 32px

### Floating CTA
- Position: fixed, bottom-right (24px offset)
- Background: `#fa520f`
- Text: `#ffffff`, 14px weight 400
- Radius: 9999px
- Padding: 12px 24px
- Shadow: `rgba(127,99,21,0.12) -8px 16px 39px`

## 5. Layout Principles

### Spacing Scale
4px — micro gap
8px — tight element spacing
12px — button padding
16px — standard padding
24px — component gap
32px — section inner padding
48px — medium section gap
80px — large section gap
100px — hero section padding

### Grid
- Max width: 1280px
- Columns: 12
- Gutter: 24px
- Margin (mobile): 20px
- Margin (desktop): auto center

### Whitespace
- セクション間は 80px-100px の十分な余白
- 巨大な見出し周りにジェネラスなホワイトスペース
- ウォームアイボリー/クリームの背景で空白自体に温かみ

### Border Radius Scale
- ほぼゼロが基本 — シャープで建築的な直角
- 暖色の柔らかさと硬質ジオメトリのテンション

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | ページ背景、テキストブロック |
| Level 1 | `rgba(127,99,21,0.12) -8px 16px 39px, rgba(127,99,21,0.1) -33px 64px 72px, rgba(127,99,21,0.06) -73px 144px 97px` (5層) | フィーチャーカード、ゴールデンアワー効果 |

## 7. Do's and Don'ts

### Do
- ウォームカラースペクトラムのみ使用: アイボリー、クリーム、アンバー、ゴールド、オレンジ
- ディスプレイは82px以上、字間-2.05pxでヒーローセクション
- ブロックグラデーション（イエロー→アンバー→オレンジ）をブランドモーメントに
- ウォームゴールデンシャドウ（アンバーティント rgba）
- テキストは `#1f1f1f` — 純黒 `#000000` は使わない
- ウェイト400のみ — サイズと色で階層を
- シャープな直角 — border-radius ほぼゼロ
- ボタンラベルとセクションマーカーに uppercase

### Don't
- クールカラー（青、緑、紫）を導入しない
- ウェイト700以上を使わない — 400のみ
- 角丸を付けない — シャープなジオメトリが意図的
- クールトーンのシャドウを使わない — アンバーウォーム必須
- 純白をページ背景にしない — 常にウォームティント（`#fffaeb` 以上）
- ヒーローテキストをデスクトップで48px未満にしない
- ウォームスペクトラム外のグラデーションを追加しない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 640px | 1列、ヒーロー 32px、padding 20px |
| Tablet | 640-768px | 微調整 |
| Small Desktop | 768-1024px | 2列レイアウト開始 |
| Desktop | > 1024px | フルレイアウト、82px見出し、max-width 1280px |

- モバイルではヒーロー: 82px → 56px → 48px → 32px
- タッチターゲット最小 44px × 44px

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Brand Orange: #fa520f
Page Background: #fffaeb (Warm Ivory)
Warm Surface: #fff0c2 (Cream)
Primary Text: #1f1f1f
Sunshine Amber: #ffa110
Bright Gold: #ffd900
Text on Dark: #ffffff

Heading font: DM Sans 400 (EN) + Noto Sans JP 400 (JP)
Body font: DM Sans 400 (EN) + Noto Sans JP 400 (JP)

Radius: 0px (sharp corners)
Max width: 1280px
Section gap: 80-100px
Shadow: rgba(127, 99, 21, 0.12) golden cascade
```
