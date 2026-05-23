# DESIGN.md — Bright Yellow Canvas

明るくクリエイティブなコラボレーション感を演出するデザイン。白いキャンバスにパステルアクセントと幾何学的なフォントで、視覚的思考を促すオープンな雰囲気を作る。

## 1. Visual Theme & Atmosphere

ホワイトキャンバスにニアブラック（`#1c1c1e`）のテキストと、コーラル・ローズ・ティール・オレンジ・イエロー・モスのパステルアクセントカラーを配した、明るく協調的なデザイン。見出しはミディアムウェイトの幾何学サンセリフで自信を持たせ、影は極力排除してパステル色面のコントラストで奥行きを出す。

**Key Characteristics:**
- 白いキャンバスにニアブラック（`#1c1c1e`）テキスト
- パステルアクセントパレット: コーラル、ローズ、ティール、オレンジ、イエロー、モス（明暗ペア）
- Blue 450（`#5b76fe`）をプライマリインタラクティブカラーとして使用
- 成功表示にグリーン（`#00b473`）
- 寛大な border-radius: 8px〜50px
- リングシャドウ: `rgb(224,226,232) 0px 0px 0px 1px`

## 2. Color Palette & Roles

### Primary
- **Near Black** (`#1c1c1e`): メインテキスト
- **White** (`#ffffff`): 主要サーフェス
- **Blue 450** (`#5b76fe`): プライマリインタラクティブカラー
- **Actionable Pressed** (`#2a41b6`): 押下状態

### Pastel Accents (Light/Dark pairs)
- **Coral**: Light `#ffc6c6` / Dark `#600000`
- **Rose**: Light `#ffd8f4`
- **Teal**: Light `#c3faf5` / Dark `#187574`
- **Orange**: Light `#ffe6cd`
- **Yellow**: Dark `#746019`
- **Moss**: Dark `#187574`
- **Pink** (`#fde0f0`): ソフトピンクサーフェス
- **Red** (`#fbd4d4`): ライトレッドサーフェス
- **Dark Red** (`#e3c5c5`): ミュートレッド

### Semantic
- **Success** (`#00b473`): 成功状態

### Neutral
- **Slate** (`#555a6a`): 二次テキスト
- **Input Placeholder** (`#a5a8b5`): プレースホルダー
- **Border** (`#c7cad5`): ボタンボーダー
- **Ring** (`rgb(224,226,232)`): シャドウボーダー

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"DM Sans", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"DM Sans", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード・数値**: `"Source Code Pro", "SF Mono", monospace`
- font-family 指定順: 英語フォント → 日本語フォント（英数字に英語フォントを適用）

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 56px (3.5rem) | 500 | 1.15 | -1.68px | 0.02em | 最大見出し |
| Section Heading | 48px (3rem) | 500 | 1.15 | -1.44px | 0.02em | セクション見出し |
| Card Title | 24px (1.5rem) | 500 | 1.4 | -0.72px | 0.03em | カード見出し |
| Sub-heading | 22px (1.375rem) | 400 | 1.5 | -0.44px | 0.03em | サブ見出し |
| Feature | 18px (1.125rem) | 600 | 1.5 | normal | 0.04em | フィーチャーラベル |
| Body | 18px (1.125rem) | 400 | 1.6 | normal | 0.04em | 本文（大） |
| Body Standard | 16px (1rem) | 400 | 1.7 | -0.16px | 0.04em | 本文 |
| Button | 17.5px (1.09rem) | 700 | 1.29 | 0.175px | 0.04em | ボタンラベル |
| Caption | 14px (0.875rem) | 400 | 1.71 | normal | 0.02em | キャプション |
| Small | 12px (0.75rem) | 400 | 1.4 | -0.36px | 0.02em | 最小テキスト |
| Micro Uppercase | 10.5px | 400 | 1.4 | uppercase | 0.06em | マイクロラベル |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `DM Sans` wght@400;500;600;700 + `Noto Sans JP` wght@400;500;700

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#5b76fe`
- Text: `#ffffff`
- Padding: 7px 12px
- Radius: 8px
- Font: 17.5px / weight 700
- Hover: `#2a41b6`

**Outlined**
- Background: transparent
- Text: `#1c1c1e`
- Border: `1px solid #c7cad5`
- Padding: 7px 12px
- Radius: 8px

**White Circle**
- Background: `#ffffff`
- Radius: 50%
- Shadow: リングシャドウ

### Cards
- Background: パステルカラー（コーラル、ローズ、ティール等）
- Radius: 12px〜24px
- Shadow: `rgb(224,226,232) 0px 0px 0px 1px`
- Padding: 24px

### Input Fields
- Background: `#ffffff`
- Border: `1px solid #e9eaef`
- Radius: 8px
- Padding: 16px

### Header / Navigation
- Background: `rgba(255,255,255,0.85)`, `backdrop-filter: blur(12px)`
- Position: `fixed`, top 0, `z-index: 100`, height 64px
- Nav links: 14px weight 500, `#555a6a`, hover `#1c1c1e`
- CTA in nav: Primary CTA (8px radius, `#5b76fe`)
- Mobile: ハンバーガーメニュー、768px 以下で切替

### Footer
- Background: `#1c1c1e`
- Text: `#ffffff`, リンク `#5b76fe` hover
- Layout: 4カラムグリッド → モバイル1カラム
- Bottom bar: `border-top: 1px solid #555a6a`
- Padding: 48px 0

### Tabs

**Underline Variant**
- Border-bottom: `2px solid transparent`（非アクティブ）
- Active: `border-bottom: 2px solid #5b76fe`
- Text: 14px weight 500, `#555a6a`、active `#1c1c1e`

**Pill Variant**
- Active: background `#5b76fe`, text `#ffffff`
- Inactive: background `#ffffff`, text `#555a6a`, shadow `rgb(224,226,232) 0px 0px 0px 1px`
- Radius: 9999px
- Padding: 8px 16px

### Accordion / FAQ
- Container: shadow `rgb(224,226,232) 0px 0px 0px 1px`, radius 12px
- Question: 16px weight 600, `#1c1c1e`
- Answer: 16px weight 400, `#555a6a`, line-height 1.7
- Chevron: `#555a6a`, 回転アニメーション
- Divider: `1px solid #e9eaef`
- Padding: 16px 20px

### Table
- Header bg: `#f5f5f7`（パステル系ライトサーフェス）
- Header text: 13px weight 600 uppercase, `#555a6a`
- Row border: `1px solid #e9eaef`
- Row hover: `rgba(91,118,254,0.04)`
- Cell padding: 12px 16px

### Pricing Table
- Card: shadow `rgb(224,226,232) 0px 0px 0px 1px`, radius 12px
- Recommended: `border: 2px solid #5b76fe`, バッジ `#5b76fe` bg + `#ffffff` text
- Price: 36px weight 700, `#1c1c1e`
- Feature list: checkmark `#5b76fe`, 16px weight 400
- CTA: フル幅 Primary CTA (8px radius)

### Testimonial Card
- Background: `#ffffff`
- Shadow: `rgb(224,226,232) 0px 0px 0px 1px`, radius 12px
- Quote: 15px weight 400, `#1c1c1e`, line-height 1.7
- Author: 14px weight 600, `#1c1c1e`
- Avatar: 40px, `border-radius: 50%`

### Alert / Notice

**Info**
- Background: `rgba(91,118,254,0.1)`
- Border-left: `4px solid #5b76fe`
- Radius: 8px
- Text: 14px weight 500, `#1c1c1e`

**Success**
- Background: `rgba(0,180,115,0.1)`
- Border-left: `4px solid #00b473`

**Warning**
- Background: `rgba(255,180,0,0.1)`
- Border-left: `4px solid #ffb400`

### Step / Timeline
- Vertical line: `2px solid #c7cad5`
- Circle: 32px, background `#5b76fe`, text `#ffffff`
- Step title: 18px weight 600, `#1c1c1e`
- Step body: 16px weight 400, `#555a6a`

### Checklist
- Checkmark: `#5b76fe` icon
- Circle bg: `rgba(91,118,254,0.15)`, 24px
- Text: 16px weight 400, `#1c1c1e`, line-height 2.0

### CTA Banner
- Background: `#5b76fe`
- Heading: 24px weight 700, `#ffffff`
- Button: `#ffffff` bg, `#5b76fe` text, 8px radius
- Padding: 48px

### Logo Bar
- Filter: `grayscale(1)`, opacity `0.5` → hover `1.0`
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `#c7cad5`, radius 3px
- Fill: `#5b76fe`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Card: `#ffffff` bg, radius 16px
- Shadow: `rgb(224,226,232) 0px 0px 0px 1px`
- Max-width: 560px
- Padding: 32px

### Floating CTA
- Position: fixed, bottom-right (24px offset)
- Background: `#5b76fe`
- Text: `#ffffff`, 14px weight 700
- Radius: 9999px
- Padding: 12px 24px
- Shadow: `rgb(224,226,232) 0px 0px 0px 1px`

## 5. Layout Principles

### Spacing Scale
1px — ヘアライン
4px — マイクロ間隔
8px — ベース間隔
12px — タイト要素間隔
16px — 標準パディング
24px — コンポーネント間隔

### Grid
- Max width: 1200px
- Columns: 12
- Gutter: 24px
- Margin (mobile): 16px
- Margin (desktop): auto center

### Border Radius Scale
- 8px: ボタン
- 10px〜12px: カード
- 20px〜24px: パネル
- 40px〜50px: 大型コンテナ

### Whitespace
- セクション間は十分な余白を取る
- カード間は 16px〜24px
- パステル色面をセクション背景に使い、視覚的リズムを作る

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | フラットな要素 |
| Level 1 | `rgb(224,226,232) 0px 0px 0px 1px` | リングシャドウ（カード、コンテナ） |

### Shadow Philosophy
影は最小限に抑え、パステルサーフェスの色コントラストで奥行きを表現する。リングシャドウ（`0px 0px 0px 1px`）が主な境界手法。

## 7. Do's and Don'ts

### Do
- パステル明暗ペアでフィーチャーセクションを彩る
- Blue 450（`#5b76fe`）をインタラクティブ要素に使用
- 寛大な border-radius（12px〜50px）で柔らかい印象を保つ
- 1セクションにつきパステル2色以内に抑える

### Don't
- 重いシャドウを使わない
- 1セクションにパステル3色以上を混ぜない
- border-radius を 8px 未満にしない（シャープすぎる印象を避ける）
- 純黒 `#000000` をメインテキストに使わない（Near Black `#1c1c1e` を使う）

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列レイアウト、見出し 36px、padding 16px |
| Tablet | 768-1024px | 2列グリッド、見出し 48px |
| Desktop | > 1024px | 12列グリッド、見出し 56px、max-width 1200px |

- モバイルではタッチターゲット最小 44px × 44px
- カードは横スクロールではなく縦積みに変更

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Primary Text: #1c1c1e
Interactive: #5b76fe
Background: #ffffff
Secondary Text: #555a6a
Border: #c7cad5
Ring Shadow: rgb(224,226,232) 0px 0px 0px 1px

Heading font: DM Sans 500 (EN) + Noto Sans JP 700 (JP)
Body font: DM Sans 400 (EN) + Noto Sans JP 400 (JP)

Radius: 8-24px
Max width: 1200px

Pastel accents: Coral #ffc6c6, Rose #ffd8f4, Teal #c3faf5, Orange #ffe6cd, Pink #fde0f0
```
