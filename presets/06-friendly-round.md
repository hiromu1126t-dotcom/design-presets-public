# DESIGN.md — Friendly Round

丸ゴシック体と大きな角丸で親しみやすさと安心感を伝えるデザイン。コーチング、教育、福祉、個人サービスなど「人」が主役のビジネスに最適。

## 1. Visual Theme & Atmosphere

柔らかい角丸、丸ゴシックの見出し、暖色系のアクセントで安心感と親しみやすさを演出。写真は人物中心で、イラストやアイコンはFilled系の丸みのあるもの。全体的にゆったりとした余白と穏やかな色使い。

**Key Characteristics:**
- 丸ゴシック見出し + ゴシック本文
- 大きな角丸（16-24px）、pill shape ボタン
- 暖色のアクセント（コーラル / オレンジ）
- 淡いグラデーション背景
- 極薄シャドウ、柔らかい印象

## 2. Color Palette & Roles

### Primary
- **Near Black** (`#333333`): 見出し色。重すぎないダークグレー
- **Off White** (`#fefcfa`): メイン背景。ほんのりクリーム
- **Pure White** (`#ffffff`): カード面

### Accent
- **Warm Coral** (`#f07060`): CTA、重要なアクセント
- **Coral Dark** (`#d85848`): ホバー時
- **Coral Light** (`#fde8e4`): バッジ背景、薄いアクセント面
- **Soft Orange** (`#ff9f43`): セカンダリアクセント（装飾）

### Text
- **Primary** (`#333333`): 見出し
- **Body** (`#555555`): 本文
- **Secondary** (`#888888`): 説明文
- **Muted** (`#bbbbbb`): プレースホルダー

### Surface
- **Warm Cream** (`#fff5ef`): セクション背景
- **Soft Pink** (`#fff0ee`): 特別なセクション背景
- **Light Gray** (`#f8f8f8`): ニュートラルセクション

### Border & Shadow
- **Border** (`rgba(0,0,0,0.06)`): 薄いボーダー
- **Shadow** (`0 2px 12px rgba(0,0,0,0.05)`): 極薄の柔らかい影

## 3. Typography Rules

### Font Family
- **見出し（日本語）**: `"Zen Maru Gothic", "M PLUS Rounded 1c", sans-serif`
- **見出し（英語）**: `"Nunito", "Poppins", sans-serif`
- **本文（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文（英語）**: `"Nunito", "Inter", sans-serif`
- **ボタン・強調**: `"Zen Maru Gothic", sans-serif`

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | フォント | 備考 |
|------|--------|--------|------|-----------|-----------|---------|------|
| Display Hero | 40px (2.5rem) | 700 | 1.5 | normal | 0.04em | 丸ゴシック | 最大見出し |
| Display Large | 32px (2rem) | 700 | 1.6 | normal | 0.04em | 丸ゴシック | セカンダリ |
| Section Heading | 26px (1.625rem) | 700 | 1.6 | normal | 0.04em | 丸ゴシック | セクション |
| Sub-heading | 22px (1.375rem) | 700 | 1.7 | normal | 0.04em | 丸ゴシック | サブ |
| Body Large | 18px (1.125rem) | 400 | 1.9 | normal | 0.06em | ゴシック | リード |
| Body | 16px (1rem) | 400 | 1.9 | normal | 0.06em | ゴシック | 本文 |
| Emphasis | 16px (1rem) | 500 | 1.9 | normal | 0.06em | 丸ゴシック | 強調 |
| Button | 16px (1rem) | 700 | 1.0 | 0.04em | 0.08em | 丸ゴシック | ボタン |
| Caption | 14px (0.875rem) | 400 | 1.7 | normal | 0.04em | ゴシック | 注釈 |

### Japanese Typography Notes
- 丸ゴシックは見出し・ボタン・強調のみ。本文は通常ゴシック（読みやすさ）
- 本文の行間は 1.9 と広め（ゆったり感）
- 本文の字間は 0.06em（読みやすさ重視）
- 本文最小 16px
- Google Fonts: `Zen Maru Gothic` wght@400;500;700 + `Noto Sans JP` wght@400 + `Nunito` wght@400;700

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#f07060`
- Text: `#ffffff`
- Padding: 16px 36px
- Radius: 9999px（pill shape）
- Font: 16px / weight 700 / 丸ゴシック
- Hover: `#d85848`
- Shadow: `0 4px 12px rgba(240,112,96,0.3)`（アクセント色の影）
- `letter-spacing: 0.08em`

**Secondary**
- Background: `#ffffff`
- Text: `#f07060`
- Border: `2px solid #f07060`
- Padding: 14px 34px
- Radius: 9999px
- Hover: background `#fde8e4`

**Soft**
- Background: `#fde8e4`
- Text: `#d85848`
- Padding: 12px 24px
- Radius: 9999px

### Cards
- Background: `#ffffff`
- Border: none
- Radius: 20px
- Shadow: `0 2px 12px rgba(0,0,0,0.05)`
- Padding: 28px-32px
- Hover: shadow `0 4px 20px rgba(0,0,0,0.08)`

### Input Fields
- Background: `#ffffff`
- Border: `2px solid #e0e0e0`
- Radius: 12px
- Padding: 14px 18px
- Focus: border `#f07060`, shadow `0 0 0 4px rgba(240,112,96,0.15)`
- Placeholder: `#bbbbbb`

### Badge
- Background: `#fde8e4`
- Text: `#d85848`
- Radius: 9999px
- Padding: 6px 16px
- Font: 13px / weight 500

### Header / Navigation
- Background: `rgba(254,252,250,0.85)`
- Height: 64px
- Position: `fixed`, `top: 0`, `z-index: 100`
- Backdrop: `backdrop-filter: blur(12px)`
- Border bottom: `1px solid rgba(0,0,0,0.06)`
- Logo: 18px / weight 700 / `#333333` / 丸ゴシック
- Nav links: 14px / weight 500 / `#888888`
- Nav link hover: `#333333`
- Mobile: ハンバーガーメニュー（3本線、24px）

### Footer
- Background: `#333333`
- Padding: 64px 0 32px
- Text: `#bbbbbb`
- Link hover: `#f07060`
- 4列グリッド → モバイルで1列
- Bottom bar: border-top `1px solid rgba(255,255,255,0.1)`, padding 24px 0, font-size 13px

### Tabs
**Underline Tabs**
- Border bottom: 2px solid `rgba(0,0,0,0.06)`
- Active tab: border-bottom 2px solid `#f07060`, color `#333333`
- Inactive: color `#888888`, no border
- Font: 14px / weight 500
- Padding: 12px 20px
- Gap: 0（隣接配置）

**Pill Tabs**
- Background (inactive): `#f8f8f8`
- Background (active): `#f07060`
- Text (active): `#ffffff`
- Radius: 9999px
- Padding: 8px 20px
- Font: 14px / weight 500

### Accordion / FAQ
- Container border: `1px solid rgba(0,0,0,0.06)`
- Container radius: 20px
- Item border-bottom: `1px solid rgba(0,0,0,0.06)`
- Question: 16px / weight 600 / `#333333`
- Question padding: 20px 24px
- Answer: 16px / weight 400 / `#555555`
- Answer padding: 0 24px 20px
- Toggle icon: chevron, 20px, `#bbbbbb`, rotate 180deg on open
- Hover: background `#fff5ef`

### Table
- Header background: `#fff5ef`
- Header text: `#333333` / 13px / weight 600 / uppercase / letter-spacing 0.05em
- Header padding: 12px 16px
- Row border-bottom: `1px solid rgba(0,0,0,0.06)`
- Row padding: 14px 16px
- Row hover: `#fff5ef`
- Alternate rows: `#fefcfa` (optional)
- Font: 14px / weight 400

### Pricing Table
- Card background: `#ffffff`
- Card border: none
- Card radius: 20px
- Recommended card: border `2px solid #f07060`, optional badge
- Plan name: 20px / weight 600 / 丸ゴシック
- Price: 36px / weight 700 / `#333333`
- Price period: 14px / weight 400 / `#888888`
- Feature list: 14px, checkmark icon `#f07060`, line-height 2.0
- CTA: full-width Primary CTA style（pill shape）

### Testimonial Card
- Background: `#ffffff`
- Border: none
- Radius: 20px
- Padding: 24px
- Shadow: `0 2px 12px rgba(0,0,0,0.05)`
- Quote text: 15px / weight 400 / `#555555` / italic style optional
- Author name: 14px / weight 600 / `#333333`
- Author role: 13px / weight 400 / `#888888`
- Avatar: 40px circle, background `#fde8e4`

### Alert / Notice
**Info**
- Background: `rgba(240,112,96,0.1)`
- Border-left: 4px solid `#f07060`
- Text: `#555555`
- Radius: 12px
- Padding: 16px 20px

**Success**
- Background: `rgba(16,185,129,0.1)`
- Border-left: 4px solid `#10b981`

**Warning**
- Background: rgba(245,158,11,0.1)
- Border-left: 4px solid #f59e0b

### Step / Timeline
- Line: 2px solid `rgba(0,0,0,0.06)`, vertical
- Step circle: 32px, background `#f07060`, text `#ffffff`, font 14px weight 600
- Step title: 18px / weight 600 / `#333333`
- Step description: 14px / weight 400 / `#555555`
- Connector line position: left 15px (center of circle)

### Checklist
- Icon: ✓ checkmark, 16px, color `#f07060`
- Icon background: `rgba(240,112,96,0.15)`, 24px circle
- Text: 16px / weight 400 / `#555555`
- Line-height: 2.0
- Item gap: 12px

### CTA Banner
- Background: linear-gradient(135deg, `#f07060`, `#ff9f43`)
- Text: `#ffffff` / 24px / weight 700
- Sub-text: `rgba(255,255,255,0.8)` / 16px
- Button: `#ffffff` bg, `#f07060` text, 9999px radius
- Padding: 48px
- Radius: 20px

### Logo Bar
- Background: transparent
- Logos: grayscale, opacity 0.5, hover opacity 1.0
- Height: 32px per logo
- Gap: 48px
- 横スクロール or 折り返し

### Progress Bar
- Track: `rgba(0,0,0,0.06)`, height 6px, radius 3px
- Fill: `#f07060`, radius 3px
- Label: 13px / weight 500 / `#888888`

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Background: `#ffffff`
- Radius: 24px
- Shadow: `0 8px 32px rgba(0,0,0,0.1)`
- Header: border-bottom `1px solid rgba(0,0,0,0.06)`, padding 20px 24px
- Body: padding 24px
- Footer: border-top `1px solid rgba(0,0,0,0.06)`, padding 16px 24px, flex justify-end
- Close button: top-right, 24px, `#bbbbbb`, hover `#333333`
- Max-width: 560px

### Floating CTA
- Position: fixed bottom-right, 24px margin
- Background: `#f07060`
- Text: `#ffffff`
- Radius: 9999px
- Shadow: `0 4px 20px rgba(0,0,0,0.08)`
- Padding: 14px 28px
- Font: 15px / weight 600
- Mobile: full-width, fixed bottom 0, radius 0

## 5. Layout Principles

### Spacing Scale
4px — 8px — 12px — 16px — 24px — 32px — 48px — 64px — 80px — 120px

### Grid
- Max width: 1120px
- Columns: 12
- Gutter: 24px

### Whitespace
- セクション間 80px-120px
- カード間 24px
- ゆったり感を最優先。密度を上げすぎない

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | フラット |
| Level 1 | `0 2px 12px rgba(0,0,0,0.05)` | カード |
| Level 2 | `0 4px 20px rgba(0,0,0,0.08)` | ホバー |
| Level 3 | `0 8px 32px rgba(0,0,0,0.1)` | モーダル |

- 影は薄く柔らかく。ハードシャドウは使わない

## 7. Do's and Don'ts

### Do
- 丸ゴシックは見出しと強調ポイントに限定
- アイコンは Filled 系（Lucide Filled, Phosphor Fill）
- 人物写真を積極的に使う
- 背景に淡いグラデーション（`#fff → #fff5ef`）
- ボタンは pill shape で柔らかく

### Don't
- 本文に丸ゴシックを使わない（読みづらくなる）
- 角張ったデザイン（radius 4px以下）にしない
- ダークモードにしない（このプリセットはライトモード専用）
- 冷たいグレー（青みがかったグレー）を使わない
- 影を濃くしない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、見出し 28px、ボタン full-width |
| Tablet | 768-1024px | 2列、見出し 32px |
| Desktop | > 1024px | max-width 1120px、見出し 40px |

- タッチターゲット 48px × 48px
- モバイルではカード間 16px

## 9. Agent Prompt Guide

```
Background: #fefcfa
Card: #ffffff
Surface: #fff5ef
Accent: #f07060
Accent Hover: #d85848
Text Primary: #333333
Text Body: #555555
Border: rgba(0,0,0,0.06)

Heading JP: Zen Maru Gothic 700
Heading EN: Nunito 700
Body: Noto Sans JP 400 / Nunito 400

Radius: 20px (cards) / 9999px (buttons) / 12px (inputs)
Max width: 1120px
```
