# DESIGN.md — Dark Tech

ダークモードネイティブのテック・プロダクト系デザイン。ほぼ無彩色の漆黒キャンバスに、インディゴバイオレットの単一アクセントカラーが星のように光る。極めて精密で、エンジニアリングされた印象。

## 1. Visual Theme & Atmosphere

漆黒のキャンバス（`#08090a`）から情報が浮かび上がるダークモードファーストのデザイン。色のバリエーションではなく、白の透明度の微妙なグラデーションで階層を表現する。単一のブランドアクセント（インディゴバイオレット）のみが彩度を持つ。

**Key Characteristics:**
- ダークモードネイティブ — 暗闇が基盤、光が情報
- ほぼ無彩色のパレット + 単一アクセント
- 半透明の白ボーダー（`rgba(255,255,255,0.05-0.08)`）
- 見出しウェイト500前後の中間的な太さ
- 攻撃的な負のレタースペーシング（英語見出し）

## 2. Color Palette & Roles

### Background Surfaces
- **Canvas Black** (`#08090a`): メインキャンバス、ヒーローセクション
- **Panel Dark** (`#0f1011`): パネル、サイドバー背景
- **Surface Elevated** (`#191a1b`): カード、ドロップダウン背景
- **Surface Hover** (`#28282c`): ホバー状態の背景

### Text
- **Primary Text** (`#f7f8f8`): メインテキスト。純白ではなく微温白
- **Secondary Text** (`#d0d6e0`): 本文、説明文
- **Tertiary Text** (`#8a8f98`): プレースホルダー、メタデータ
- **Muted Text** (`#62666d`): タイムスタンプ、無効状態

### Brand Accent
- **Brand Indigo** (`#5e6ad2`): CTA背景、ブランドマーク
- **Accent Violet** (`#7170ff`): リンク、アクティブ状態
- **Accent Hover** (`#828fff`): ホバー時の明るいアクセント

### Status
- **Success Green** (`#27a644`): アクティブ、進行中
- **Emerald** (`#10b981`): 完了、成功バッジ

### Border
- **Border Subtle** (`rgba(255,255,255,0.05)`): デフォルトの極細ボーダー
- **Border Standard** (`rgba(255,255,255,0.08)`): カード、入力のボーダー
- **Border Solid** (`#23252a`): より明確な区切り

### Overlay
- **Modal Overlay** (`rgba(0,0,0,0.85)`): モーダル背景

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", sans-serif`
- **コード**: `"JetBrains Mono", "SF Mono", ui-monospace, monospace`

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display XL | 56px (3.5rem) | 600 | 1.3 | -1.2px | 0.01em | ヒーロー最大 |
| Display Large | 48px (3rem) | 600 | 1.3 | -1.0px | 0.01em | セカンダリヒーロー |
| Section Heading | 36px (2.25rem) | 600 | 1.4 | -0.72px | 0.01em | セクション見出し |
| Sub-heading | 24px (1.5rem) | 500 | 1.5 | -0.48px | 0.02em | カード見出し |
| Body Large | 18px (1.125rem) | 400 | 1.75 | normal | 0.03em | リード文 |
| Body | 16px (1rem) | 400 | 1.75 | normal | 0.03em | 本文 |
| Button | 15px (0.9375rem) | 500 | 1.0 | normal | 0.04em | ボタン |
| Caption | 14px (0.875rem) | 400 | 1.6 | normal | 0.02em | 注釈 |
| Code | 14px (0.875rem) | 400 | 1.6 | normal | — | コード |

### Japanese Typography Notes
- ダークモードでは日本語フォントの weight 300 は使わない（細すぎて読めない）
- 本文最小 15px、行間 1.75 以上
- `font-display: swap` 指定
- `-webkit-font-smoothing: antialiased` を全体に適用（ダークモードで文字がにじむのを防ぐ）

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#5e6ad2`
- Text: `#ffffff`
- Padding: 10px 20px
- Radius: 8px
- Font: 15px / weight 500
- Hover: `#828fff`
- Border: none

**Secondary / Ghost**
- Background: `rgba(255,255,255,0.05)`
- Text: `#f7f8f8`
- Padding: 10px 20px
- Radius: 8px
- Border: `1px solid rgba(255,255,255,0.08)`
- Hover: `rgba(255,255,255,0.1)` 背景

**Text Button**
- Background: transparent
- Text: `#7170ff`
- Hover: `#828fff`

### Cards
- Background: `#191a1b`
- Border: `1px solid rgba(255,255,255,0.05)`
- Radius: 12px
- Shadow: `0 0 0 1px rgba(255,255,255,0.03), 0 4px 16px rgba(0,0,0,0.4)`
- Padding: 24px-32px
- Hover: border `rgba(255,255,255,0.1)`

### Input Fields
- Background: `#0f1011`
- Border: `1px solid rgba(255,255,255,0.08)`
- Radius: 8px
- Padding: 10px 14px
- Text: `#f7f8f8`
- Placeholder: `#62666d`
- Focus: border `#5e6ad2`, shadow `0 0 0 3px rgba(94,106,210,0.2)`

### Header / Navigation
- Background: `rgba(8,9,10,0.85)`
- Height: 64px
- Position: `fixed`, `top: 0`, `z-index: 100`
- Backdrop: `backdrop-filter: blur(12px)`
- Border bottom: `1px solid rgba(255,255,255,0.05)`
- Logo: 18px / weight 700 / `#f7f8f8`
- Nav links: 14px / weight 500 / `#8a8f98`
- Nav link hover: `#f7f8f8`
- Mobile: ハンバーガーメニュー（3本線、24px）

### Footer
- Background: `#08090a`
- Padding: 64px 0 32px
- Text: `#8a8f98`
- Link hover: `#7170ff`
- 4列グリッド → モバイルで1列
- Bottom bar: border-top `1px solid rgba(255,255,255,0.05)`, padding 24px 0, font-size 13px

### Tabs
**Underline Tabs**
- Border bottom: 2px solid `rgba(255,255,255,0.08)`
- Active tab: border-bottom 2px solid `#5e6ad2`, color `#f7f8f8`
- Inactive: color `#8a8f98`, no border
- Font: 14px / weight 500
- Padding: 12px 20px
- Gap: 0（隣接配置）

**Pill Tabs**
- Background (inactive): `rgba(255,255,255,0.05)`
- Background (active): `#5e6ad2`
- Text (active): `#ffffff`
- Radius: 9999px
- Padding: 8px 20px
- Font: 14px / weight 500

### Accordion / FAQ
- Container border: `1px solid rgba(255,255,255,0.08)`
- Container radius: 12px
- Item border-bottom: `1px solid rgba(255,255,255,0.05)`
- Question: 16px / weight 600 / `#f7f8f8`
- Question padding: 20px 24px
- Answer: 16px / weight 400 / `#d0d6e0`
- Answer padding: 0 24px 20px
- Toggle icon: chevron, 20px, `#8a8f98`, rotate 180deg on open
- Hover: background `#28282c`

### Table
- Header background: `#191a1b`
- Header text: `#f7f8f8` / 13px / weight 600 / uppercase / letter-spacing 0.05em
- Header padding: 12px 16px
- Row border-bottom: `1px solid rgba(255,255,255,0.05)`
- Row padding: 14px 16px
- Row hover: `#28282c`
- Alternate rows: `#0f1011` (optional)
- Font: 14px / weight 400

### Pricing Table
- Card background: `#191a1b`
- Card border: `1px solid rgba(255,255,255,0.05)`
- Card radius: 12px
- Recommended card: border `2px solid #5e6ad2`, optional badge
- Plan name: 20px / weight 600
- Price: 36px / weight 700 / `#f7f8f8`
- Price period: 14px / weight 400 / `#8a8f98`
- Feature list: 14px, checkmark icon `#5e6ad2`, line-height 2.0
- CTA: full-width Primary CTA style

### Testimonial Card
- Background: `#191a1b`
- Border: `1px solid rgba(255,255,255,0.05)`
- Radius: 12px
- Padding: 24px
- Quote text: 15px / weight 400 / `#d0d6e0` / italic style optional
- Author name: 14px / weight 600 / `#f7f8f8`
- Author role: 13px / weight 400 / `#8a8f98`
- Avatar: 40px circle, background `rgba(94,106,210,0.3)`

### Alert / Notice
**Info**
- Background: `rgba(94,106,210,0.1)`
- Border-left: 4px solid `#5e6ad2`
- Text: `#d0d6e0`
- Radius: 8px
- Padding: 16px 20px

**Success**
- Background: `rgba(39,166,68,0.1)`
- Border-left: 4px solid `#27a644`

**Warning**
- Background: rgba(245,158,11,0.1)
- Border-left: 4px solid #f59e0b

### Step / Timeline
- Line: 2px solid `rgba(255,255,255,0.08)`, vertical
- Step circle: 32px, background `#5e6ad2`, text `#ffffff`, font 14px weight 600
- Step title: 18px / weight 600 / `#f7f8f8`
- Step description: 14px / weight 400 / `#d0d6e0`
- Connector line position: left 15px (center of circle)

### Checklist
- Icon: ✓ checkmark, 16px, color `#5e6ad2`
- Icon background: `rgba(94,106,210,0.15)`, 24px circle
- Text: 16px / weight 400 / `#d0d6e0`
- Line-height: 2.0
- Item gap: 12px

### CTA Banner
- Background: linear-gradient(135deg, `#5e6ad2`, `#7170ff`)
- Text: `#ffffff` / 24px / weight 700
- Sub-text: `rgba(255,255,255,0.8)` / 16px
- Button: `#ffffff` bg, `#5e6ad2` text, 8px radius
- Padding: 48px
- Radius: 12px

### Logo Bar
- Background: transparent
- Logos: grayscale, opacity 0.5, hover opacity 1.0
- Height: 32px per logo
- Gap: 48px
- 横スクロール or 折り返し

### Progress Bar
- Track: `rgba(255,255,255,0.08)`, height 6px, radius 3px
- Fill: `#5e6ad2`, radius 3px
- Label: 13px / weight 500 / `#8a8f98`

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.85)`
- Background: `#191a1b`
- Radius: 16px
- Shadow: `0 0 0 1px rgba(255,255,255,0.05), 0 16px 48px rgba(0,0,0,0.6)`
- Header: border-bottom `1px solid rgba(255,255,255,0.05)`, padding 20px 24px
- Body: padding 24px
- Footer: border-top `1px solid rgba(255,255,255,0.05)`, padding 16px 24px, flex justify-end
- Close button: top-right, 24px, `#8a8f98`, hover `#f7f8f8`
- Max-width: 560px

### Floating CTA
- Position: fixed bottom-right, 24px margin
- Background: `#5e6ad2`
- Text: `#ffffff`
- Radius: 9999px
- Shadow: `0 0 0 1px rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.5)`
- Padding: 14px 28px
- Font: 15px / weight 600
- Mobile: full-width, fixed bottom 0, radius 0

## 5. Layout Principles

### Spacing Scale
4px — micro
8px — tight
12px — compact
16px — standard
24px — comfortable
32px — spacious
48px — section inner
64px — section gap
96px — major section
128px — hero padding

### Grid
- Max width: 1100px
- Columns: 12
- Gutter: 20px

### Whitespace
- ダークモードでは余白を多めに取る（暗い面積が多いほど高級感が出る）
- セクション間 96px-128px

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | フラット |
| Level 1 | `0 0 0 1px rgba(255,255,255,0.03), 0 2px 8px rgba(0,0,0,0.3)` | カード |
| Level 2 | `0 0 0 1px rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.5)` | ドロップダウン |
| Level 3 | `0 0 0 1px rgba(255,255,255,0.05), 0 16px 48px rgba(0,0,0,0.6)` | モーダル |

## 7. Do's and Don'ts

### Do
- 暗い背景に白の透明度バリエーションで階層を作る
- アクセントカラーは控えめに、CTAとアクティブ状態のみ
- ボーダーは半透明の白で。ソリッドカラーのボーダーは避ける
- コードやテクニカル要素にはモノスペースフォントを使う

### Don't
- 明るい背景色のセクションを混ぜない（ダークで統一）
- アクセントカラーを装飾に使わない（機能的な場面のみ）
- 純白 `#ffffff` を大面積のテキストに使わない（`#f7f8f8` を使う）
- 日本語フォントを weight 300 にしない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、見出し 32px、padding 16px |
| Tablet | 768-1024px | 2列、見出し 40px |
| Desktop | > 1024px | 12列、見出し 56px、max-width 1100px |

## 9. Agent Prompt Guide

```
Background: #08090a
Surface: #191a1b
Accent: #5e6ad2 / #7170ff
Text Primary: #f7f8f8
Text Secondary: #d0d6e0
Border: rgba(255,255,255,0.05)

Heading font: Inter 600 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 8-12px
Max width: 1100px
```
