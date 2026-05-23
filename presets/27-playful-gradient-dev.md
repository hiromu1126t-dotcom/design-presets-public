# DESIGN.md — Playful Gradient Dev

クリーム色のパーチメント背景に、ヒューマニスティックなフォントと透明度ベースのカラーシステムで温かみを表現するデザイン。インセットシャドウのボタンとボーダー主体の深度表現で、手作りの質感を持つデベロッパーツールの雰囲気。

## 1. Visual Theme & Atmosphere

温かいクリーム色の背景（`#f7f4ed`）が冷たい白の常識を覆し、親しみやすく手触り感のあるデザイン。ニアブラック（`#1c1c1c`）のテキストと組み合わせ、目に優しいコントラストを実現。すべてのグレーが `#1c1c1c` の透明度違いで統一される、トーナルユニティが特徴。

**Key Characteristics:**
- 温かいパーチメント背景 `#f7f4ed` — 白でもベージュでもない、意図的なクリーム
- 透明度ベースのカラーシステム: `#1c1c1c` の透明度で全グレーを生成
- インセットシャドウ: `rgba(255,255,255,0.2) 0px 0.5px 0px inset, rgba(0,0,0,0.2) 0px 0px 0px 0.5px inset`
- ボーダー主体の深度表現: `#eceae4` でカード境界
- ピル radius（9999px）はアイコンボタン・トグルのみ
- フォーカスにソフトシャドウ `rgba(0,0,0,0.1) 0px 4px 12px`

## 2. Color Palette & Roles

### Primary
- **Cream** (`#f7f4ed`): 背景、カード面。温かいペーパーライクな基調
- **Charcoal** (`#1c1c1c`): テキスト、見出し、ダークボタン背景
- **Off-White** (`#fcfbf8`): ダークボタン上のテキスト

### Neutral Scale（透明度ベース）
- **Charcoal 100%** (`#1c1c1c`): プライマリテキスト
- **Charcoal 83%** (`rgba(28,28,28,0.83)`): 強セカンダリテキスト
- **Muted Gray** (`#5f5f5d`): セカンダリテキスト、説明文
- **Charcoal 40%** (`rgba(28,28,28,0.4)`): インタラクティブボーダー
- **Charcoal 4%** (`rgba(28,28,28,0.04)`): ホバー背景
- **Charcoal 3%** (`rgba(28,28,28,0.03)`): 微細オーバーレイ

### Surface & Border
- **Light Cream** (`#eceae4`): カードボーダー、区切り線
- **Focus Shadow** (`rgba(0,0,0,0.1) 0px 4px 12px`): フォーカス・アクティブ

### Interactive
- **Ring Blue** (`#3b82f6` at 50%): フォーカスリング

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"DM Sans", ui-sans-serif, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"DM Sans", "Noto Sans JP", ui-sans-serif, system-ui, sans-serif`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 60px (3.75rem) | 600 | 1.4 | -1.5px | 0.02em | 最大インパクト |
| Section Heading | 48px (3rem) | 600 | 1.4 | -1.2px | 0.02em | セクション見出し |
| Sub-heading | 36px (2.25rem) | 600 | 1.4 | -0.9px | 0.02em | サブセクション |
| Card Title | 20px (1.25rem) | 400 | 1.5 | normal | 0.03em | カード見出し |
| Body Large | 18px (1.13rem) | 400 | 1.6 | normal | 0.04em | イントロダクション |
| Body | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 本文 |
| Button | 16px (1rem) | 400 | 1.5 | normal | 0.04em | ボタンラベル |
| Button Small | 14px (0.88rem) | 400 | 1.5 | normal | 0.03em | コンパクトボタン |
| Caption | 14px (0.88rem) | 400 | 1.7 | normal | 0.02em | メタ情報 |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない（英語の見出しのみ -0.9px ～ -1.5px）
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `DM Sans` wght@400;600 + `Noto Sans JP` wght@400;700
- 2ウェイトで明確な役割分担: 400（本文/UI）、600（見出し）

## 4. Component Stylings

### Buttons

**Primary Dark (Inset Shadow)**
- Background: `#1c1c1c`
- Text: `#fcfbf8`
- Padding: 8px 16px
- Radius: 6px
- Shadow: `rgba(255,255,255,0.2) 0px 0.5px 0px 0px inset, rgba(0,0,0,0.2) 0px 0px 0px 0.5px inset, rgba(0,0,0,0.05) 0px 1px 2px 0px`
- Active: opacity 0.8
- Focus: `rgba(0,0,0,0.1) 0px 4px 12px`

**Ghost / Outline**
- Background: transparent
- Text: `#1c1c1c`
- Padding: 8px 16px
- Radius: 6px
- Border: `1px solid rgba(28,28,28,0.4)`
- Active: opacity 0.8

**Cream Surface**
- Background: `#f7f4ed`
- Text: `#1c1c1c`
- Padding: 8px 16px
- Radius: 6px

**Pill / Icon Button**
- Background: `#f7f4ed`
- Text: `#1c1c1c`
- Radius: 9999px
- Opacity: 0.5（デフォルト）、0.8（アクティブ）

### Cards & Containers
- Background: `#f7f4ed`
- Border: `1px solid #eceae4`
- Radius: 12px（標準）、16px（フィーチャー）、8px（コンパクト）
- シャドウなし — ボーダーで境界定義

### Inputs
- Background: `#f7f4ed`
- Border: `1px solid #eceae4`
- Radius: 6px
- Focus: ring blue `rgba(59,130,246,0.5)`
- Placeholder: `#5f5f5d`

### Header / Navigation
- Background: `rgba(247, 244, 237, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Nav links: 14px weight 400, `#5f5f5d`, hover `#1c1c1c`
- CTA button: Primary Dark (Inset Shadow)
- Mobile: hamburger menu icon `#1c1c1c`

### Footer
- Background: `#1c1c1c`
- Text: `#fcfbf8`, secondary `#5f5f5d`
- Layout: 4-column grid → 1-column mobile
- Bottom bar: `border-top: 1px solid rgba(255, 255, 255, 0.15)`
- Radius: 16px (container)
- Padding: 48px 32px

### Tabs

**Underline Variant**
- Inactive: 14px weight 400, `#5f5f5d`, no border
- Active: `#1c1c1c`, `border-bottom: 2px solid #1c1c1c`
- Hover: `#1c1c1c`

**Pill Variant**
- Inactive: `rgba(28, 28, 28, 0.04)` bg, `#5f5f5d` text, radius 9999px
- Active: `#1c1c1c` bg, `#fcfbf8` text, radius 9999px

### Accordion / FAQ
- Container: `1px solid #eceae4`, radius 12px, padding 24px
- Question: 16px weight 600, `#1c1c1c`
- Answer: 16px weight 400, `#5f5f5d`, line-height 1.8
- Chevron: `#5f5f5d`, rotate 180deg on open
- Divider: `1px solid #eceae4`

### Table
- Header bg: `rgba(28, 28, 28, 0.04)`
- Header text: 13px weight 600, `#5f5f5d`, uppercase
- Row border: `1px solid #eceae4`
- Row hover: `rgba(28, 28, 28, 0.03)`
- Cell text: 16px weight 400, `#1c1c1c`

### Pricing Table
- Card: `#f7f4ed` bg, `1px solid #eceae4`, radius 12px, padding 32px
- Recommended: `1px solid #1c1c1c` + badge `#1c1c1c` bg `#fcfbf8` text radius 6px
- Price: 36px weight 600, `#1c1c1c`
- Feature list: 16px weight 400, `#5f5f5d`, checkmark `#1c1c1c`
- CTA: full-width Primary Dark (Inset Shadow)

### Testimonial Card
- Card: `#f7f4ed` bg, `1px solid #eceae4`, radius 12px, padding 24px
- Quote: 15px weight 400, `#5f5f5d`, line-height 1.8
- Author: 14px weight 600, `#1c1c1c`
- Avatar: 40px circle (radius 9999px), `1px solid #eceae4`

### Alert / Notice

**Info**
- Background: `rgba(28, 28, 28, 0.06)`
- Border-left: `4px solid #1c1c1c`
- Radius: 6px
- Text: 16px weight 400, `#1c1c1c`

**Success**
- Background: `rgba(16, 185, 129, 0.1)`
- Border-left: `4px solid #10b981`
- Radius: 6px

**Warning**
- Background: `rgba(245, 158, 11, 0.1)`
- Border-left: `4px solid #f59e0b`
- Radius: 6px

### Step / Timeline
- Vertical line: 2px solid `#eceae4`
- Circle: 32px, `#1c1c1c` bg, `#fcfbf8` text, radius 9999px
- Step title: 18px weight 600, `#1c1c1c`
- Step description: 16px weight 400, `#5f5f5d`

### Checklist
- Checkmark icon: `#1c1c1c`
- Icon circle: 24px, `rgba(28, 28, 28, 0.15)` bg, radius 9999px
- Text: 16px weight 400, `#1c1c1c`, line-height 2.0

### CTA Banner
- Background: `#1c1c1c`
- Heading: 24px weight 600, `#fcfbf8`
- Button: `#f7f4ed` bg, `#1c1c1c` text, radius 6px, padding 8px 16px
- Shadow: `rgba(255,255,255,0.2) 0px 0.5px 0px 0px inset, rgba(0,0,0,0.2) 0px 0px 0px 0.5px inset`

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Container: no border, center-aligned

### Progress Bar
- Track: 6px height, `#eceae4` bg, radius 3px
- Fill: `#1c1c1c`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#f7f4ed` bg, radius 16px, max-width 560px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 4px 12px`
- Close button: `#5f5f5d`, hover `#1c1c1c`

### Floating CTA
- Position: fixed bottom-right (24px offset)
- Background: `#1c1c1c`
- Text: `#fcfbf8`, 16px weight 400
- Radius: 9999px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 4px 12px`

## 5. Layout Principles

### Spacing Scale
8px — base unit
8px, 10px, 12px, 16px, 24px — standard
32px, 40px, 56px — medium
80px, 96px, 128px — large section
176px, 192px, 208px — extra large section

### Grid
- Max width: 1200px
- ヒーロー: 中央配置シングルカラム、96px+ の垂直パディング
- フィーチャー: 2-3列グリッド

### Border Radius Scale
- 4px: 小ボタン
- 6px: ボタン、入力、ナビメニュー
- 8px: コンパクトカード
- 12px: 標準カード、画像
- 16px: 大コンテナ、フッター
- 9999px: アクションピル、アイコンボタン

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | なし | ページ面、コンテンツ |
| Level 1 | `1px solid #eceae4` | カード、画像、区切り |
| Level 2 | インセット: `rgba(255,255,255,0.2) 0px 0.5px 0px inset...` | ダークボタン |
| Level 3 | `rgba(0,0,0,0.1) 0px 4px 12px` | フォーカス状態 |

意図的に浅い深度。カードはシャドウではなく温かいボーダー（`#eceae4`）で包む。

## 7. Do's and Don'ts

### Do
- クリーム背景 `#f7f4ed` をページの基盤に
- すべてのグレーを `#1c1c1c` の透明度レベルから導出
- カードはシャドウではなく `#eceae4` ボーダーで包む
- ダークボタンにインセットシャドウ技法を
- ピル radius（9999px）はアクションピルとアイコンボタンのみ

### Don't
- 純白 `#ffffff` をページ背景に使わない
- カードにヘビーなボックスシャドウを使わない
- 彩度の高いアクセントカラーを導入しない
- weight 700 を使わない（600が最大）
- 見出しの letter-spacing を広げない（タイトに保つ）

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 640px | 1列、見出し 36px、padding 縮小 |
| Tablet | 640-768px | 2列グリッド開始 |
| Desktop | > 1024px | フルレイアウト、見出し 60px |

- 見出し: 60px → 48px → 36px（letter-spacing も比例）
- セクション間隔: 128px+ → 64px（モバイル）

## 9. Agent Prompt Guide

```
Background: #f7f4ed (cream)
Text: #1c1c1c (charcoal)
Secondary: #5f5f5d (muted gray)
Border: #eceae4 (passive), rgba(28,28,28,0.4) (interactive)
Button text on dark: #fcfbf8

Heading font: DM Sans 600 (EN) + Noto Sans JP 700 (JP)
Body font: DM Sans 400 (EN) + Noto Sans JP 400 (JP)

Radius: 6px (buttons), 12px (cards), 9999px (pills)
Max width: 1200px
Section gap: 80-128px
```
