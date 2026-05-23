# DESIGN.md — Void Emerald Terminal

深淵のような黒背景にエメラルドグリーンの「電源オン」シグナルが光る、AIエージェント工学プラットフォーム型デザイン。ウォームニュートラルグレーのボーダーシステム、ボーダー太さ・色での深度表現、コードスニペットをヒーローコンテンツとして扱う。

## 1. Visual Theme & Atmosphere

深淵ブラック（`#050507`）にエメラルドグリーン（`#00d992`）が回路基板のシグナルのように光る。カーボンサーフェス（`#101010`）のカードがウォームチャコール（`#3d3a39`）のボーダーで包まれ、暖かみのあるコックピットを形成。コードスニペットがヒーローコンテンツとして機能し、「インストールしてから読む」開発者心理を体現。

**Key Characteristics:**
- 深淵ブラック `#050507` + カーボンサーフェス `#101010` の2トーンダーク
- エメラルドグリーン `#00d992` が唯一のアクセント — 「電源オン」メタファー
- ウォームニュートラル `#3d3a39`, `#8b949e`, `#b8b3b0` で臨床的にならないダーク
- system-ui で見出し（ネイティブ権威）、Inter で本文（精度）、SFMono でコード（信頼性）
- ボーダー太さ（1px → 2px → 3px）と色（`#3d3a39` → `#00d992`）で深度と重要度を表現
- グリーングロウ: `drop-shadow(0 0 2px #00d992)` ～ `drop-shadow(0 0 8px #00d992)`

## 2. Color Palette & Roles

### Primary
- **Emerald Signal Green** (`#00d992`): ブランドエネルギー — アクセントボーダー、グロウ
- **Mint** (`#2fd6a1`): ボタンテキスト — シグナルグリーンより読みやすい
- **Tailwind Emerald** (`#10b981`): エコシステム標準、低 opacity でサブトルティント

### Secondary
- **Soft Purple** (`#818cf8`): セカンダリカテゴライズ、シンタックスハイライト
- **Ring Blue** (`#3b82f6`): キーボードフォーカス（50% opacity）

### Surface
- **Abyss Black** (`#050507`): ページキャンバス
- **Carbon Surface** (`#101010`): カード・ボタン背景
- **Warm Charcoal Border** (`#3d3a39`): 封じ込めボーダー

### Text
- **Snow White** (`#f2f2f2`): プライマリテキスト（純白ではない）
- **Pure White** (`#ffffff`): 最高強調のみ
- **Warm Parchment** (`#b8b3b0`): セカンダリ本文
- **Steel Slate** (`#8b949e`): ターシャリ、メタ
- **Fog Gray** (`#bdbdbd`): フッターリンク
- **Mist Gray** (`#dcdcdc`): セカンダリリンク

### Semantic
- **Success** (`#008b00`): 成功
- **Warning** (`#ffba00`): 警告
- **Danger** (`#fb565b`): エラー
- **Info** (`#4cb3d4`): 情報

### Shadows
- **Warm Ambient** (`rgba(92, 88, 85, 0.2) 0px 0px 15px`): 暖かい拡散
- **Deep Dramatic** (`rgba(0, 0, 0, 0.7) 0px 20px 60px` + `rgba(148, 163, 184, 0.1) 0px 0px 0px 1px inset`): ヒーロー

## 3. Typography Rules

### Font Family
- **見出し**: `system-ui, -apple-system, "Segoe UI", "Roboto", sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文・UI（英語）**: `"Inter", system-ui, sans-serif` — OpenType: `"calt", "rlig"`
- **本文・UI（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"Source Code Pro", "SFMono-Regular", "Menlo", monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 60px (3.75rem) | 400 | 1.4 | -0.65px | 0.02em | 圧縮パワーブロック |
| Section Heading | 36px (2.25rem) | 400 | 1.4 | -0.9px | 0.02em | タイテスト letter-spacing |
| Sub-heading | 24px (1.5rem) | 700 | 1.5 | -0.6px | 0.03em | ボールド強調 |
| Sub-heading Light | 24px (1.5rem) | 300-400 | 1.5 | -0.6px | 0.03em | ソフトヒエラルキー |
| Overline | 20px (1.25rem) | 600 | 1.5 | 0.5px | 0.04em | `uppercase` |
| Feature Title | 20px (1.25rem) | 500-600 | 1.5 | normal | 0.03em | カード見出し |
| Overline Small | 18px (1.13rem) | 600 | 1.6 | 0.45px | 0.04em | `uppercase` ラベル |
| Body / Button | 16px (1rem) | 400-600 | 1.7 | normal | 0.04em | 標準テキスト |
| Nav Link | 14.45px (0.9rem) | 500 | 1.7 | normal | 0.03em | ナビ |
| Caption | 14px (0.88rem) | 400-600 | 1.7 | normal | 0.02em | メタ |
| Tag / Overline Tiny | 14px (0.88rem) | 600 | 1.5 | 2.52px | 0.06em | 最ワイド、`uppercase` タグ |
| Micro | 12px (0.75rem) | 400-500 | 1.5 | normal | 0.02em | 最小テキスト |
| Code Body | 13-14px | 400 | 1.5 | normal | — | コード |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `Inter` wght@300;400;500;600;700 + `Source Code Pro` wght@400;700 + `Noto Sans JP` wght@400;500;700
- 大文字は常にワイド letter-spacing（0.45px-2.52px）とペア

## 4. Component Stylings

### Buttons

**Ghost / Outline**
- Background: transparent
- Text: `#ffffff`
- Padding: 12px 16px
- Border: `1px solid #3d3a39`
- Radius: 6px
- Hover: `rgba(0,0,0,0.2)` 背景

**Primary Green CTA**
- Background: `#101010`
- Text: `#2fd6a1`
- Padding: 12px 16px
- Outline: `rgb(47, 214, 161)`

**Tertiary Container**
- Background: `#101010`
- Text: `#f2f2f2`
- Padding: 20px
- Border: `3px solid #3d3a39`
- Radius: 8px

### Cards
- Background: `#101010`
- Border: `1px solid #3d3a39`（標準）、`2px solid #00d992`（ハイライト）
- Radius: 8px
- Shadow Level 1: `rgba(92, 88, 85, 0.2) 0px 0px 15px`
- Shadow Level 2: `rgba(0, 0, 0, 0.7) 0px 20px 60px` + inset

### npm Install Block
- Source Code Pro on Carbon Surface + コピーボタン
- プライマリCTAとして機能

### Header / Navigation
- Background: `rgba(5, 5, 7, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Border-bottom: `1px solid #3d3a39`
- Nav links: 14px weight 500, `#8b949e`, hover `#f2f2f2`
- CTA button: Primary Green CTA
- Mobile: hamburger menu icon `#f2f2f2`

### Footer
- Background: `#101010`
- Text: `#f2f2f2`, secondary `#bdbdbd`, tertiary `#8b949e`
- Layout: 4-column grid → 1-column mobile
- Bottom bar: `border-top: 1px solid #3d3a39`
- Padding: 48px 32px

### Tabs

**Underline Variant**
- Inactive: 14px weight 500, `#8b949e`, no border
- Active: `#f2f2f2`, `border-bottom: 2px solid #00d992`
- Hover: `#f2f2f2`

**Pill Variant**
- Inactive: `#101010` bg, `#8b949e` text, radius 9999px
- Active: `#00d992` bg, `#050507` text, radius 9999px

### Accordion / FAQ
- Container: `1px solid #3d3a39`, radius 8px, padding 24px
- Question: 16px weight 600, `#f2f2f2`
- Answer: 16px weight 400, `#b8b3b0`, line-height 1.7
- Chevron: `#8b949e`, rotate 180deg on open
- Divider: `1px solid #3d3a39`

### Table
- Header bg: `#101010`
- Header text: 13px weight 600, `#8b949e`, uppercase, letter-spacing 2.52px
- Row border: `1px solid #3d3a39`
- Row hover: `rgba(0, 217, 146, 0.04)`
- Cell text: 16px weight 400, `#f2f2f2`

### Pricing Table
- Card: `#101010` bg, `1px solid #3d3a39`, radius 8px, padding 32px
- Recommended: `2px solid #00d992` + badge `#00d992` bg `#050507` text radius 9999px
- Price: 36px weight 700, `#f2f2f2`
- Feature list: 16px weight 400, `#b8b3b0`, checkmark `#00d992`
- CTA: full-width Ghost / Outline, recommended = Primary Green CTA

### Testimonial Card
- Card: `#101010` bg, `1px solid #3d3a39`, radius 8px, padding 24px
- Shadow: `rgba(92, 88, 85, 0.2) 0px 0px 15px`
- Quote: 15px weight 400, `#b8b3b0`, line-height 1.7
- Author: 14px weight 600, `#f2f2f2`
- Avatar: 40px circle (radius 9999px), `1px solid #3d3a39`

### Alert / Notice

**Info**
- Background: `rgba(0, 217, 146, 0.1)`
- Border-left: `4px solid #00d992`
- Radius: 6px
- Text: 16px weight 400, `#f2f2f2`

**Success**
- Background: `rgba(0, 139, 0, 0.1)`
- Border-left: `4px solid #008b00`
- Radius: 6px

**Warning**
- Background: `rgba(255, 186, 0, 0.1)`
- Border-left: `4px solid #ffba00`
- Radius: 6px

### Step / Timeline
- Vertical line: 2px solid `#3d3a39`
- Circle: 32px, `#00d992` bg, `#050507` text, radius 9999px
- Step title: 18px weight 600, `#f2f2f2`
- Step description: 16px weight 400, `#b8b3b0`

### Checklist
- Checkmark icon: `#00d992`
- Icon circle: 24px, `rgba(0, 217, 146, 0.15)` bg, radius 9999px
- Text: 16px weight 400, `#f2f2f2`, line-height 2.0

### CTA Banner
- Background: `#00d992`
- Heading: 24px weight 700, `#050507`
- Button: `#050507` bg, `#2fd6a1` text, radius 6px, padding 12px 16px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Container: no border, center-aligned

### Progress Bar
- Track: 6px height, `#3d3a39` bg, radius 3px
- Fill: `#00d992`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#101010` bg, `1px solid #3d3a39`, radius 12px, max-width 560px
- Shadow: `rgba(0, 0, 0, 0.7) 0px 20px 60px`
- Close button: `#8b949e`, hover `#f2f2f2`

### Floating CTA
- Position: fixed bottom-right (24px offset)
- Background: `#00d992`
- Text: `#050507`, 16px weight 600
- Radius: 9999px
- Shadow: `rgba(92, 88, 85, 0.2) 0px 0px 15px`

## 5. Layout Principles

### Spacing Scale
8px — base unit
2px, 4px, 5px, 6px — micro
8px, 12px, 16px, 20px, 24px, 28px — standard
32px, 40px, 48px, 64px — extended

### Grid
- Max width: 1280-1440px
- ヒーロー: 最大の呼吸空間
- フィーチャー: 交互非対称（コード左 / テキスト右）
- ロゴマーキー: 全幅水平スクロール

### Border Radius Scale
- 4px: 小インライン、SVG
- 6px: ボタン、リンク
- 6.4px: コードブロック、preタグ
- 8px: コンテンツカード
- 9999px: タグ、バッジ、ピル

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | なし | ページ背景 `#050507` |
| Level 1 | `1px solid #3d3a39` | 標準カード、ナビ |
| Level 2 | `3px solid #3d3a39` | 強調コンテナ |
| Level 3 | `2px solid #00d992` | アクティブ/ハイライト |
| Level 4 | `rgba(92, 88, 85, 0.2) 0px 0px 15px` | ホバー、ソフトリフト |
| Level 5 | `rgba(0, 0, 0, 0.7) 0px 20px 60px` + inset | ヒーロー、モーダル |

ボーダー太さと色が主な深度メカニズム。`1px` → `3px` で重要度、`#3d3a39` → `#00d992` でアクティブを表現。

## 7. Do's and Don'ts

### Do
- Abyss Black `#050507` を背景、Carbon `#101010` を全カードに
- Emerald `#00d992` は高シグナルのみ: アクティブボーダー、グロウ
- ボタンテキストに Mint `#2fd6a1`（シグナルグリーンより読みやすい）
- 見出しは圧縮（1.4 以下相当）+ ネガティブ letter-spacing
- ウォームグレー `#3d3a39`, `#8b949e`, `#b8b3b0` で暖かみ
- コードスニペットをヒーローコンテンツとして
- ボーダー太さと色で深度と重要度を表現

### Don't
- 明るい背景をメインに使わない
- 暖色（オレンジ、レッド、イエロー）を装飾に使わない（セマンティックのみ）
- Emerald を大面積/背景塗りに使わない
- 見出し行間を 1.5 超にしない
- ヘビーシャドウを多用しない（Level 4-5 のみ）
- 純白 `#ffffff` をデフォルトテキストに使わない（Snow White `#f2f2f2` が標準）
- 8px 超のカード角丸にしない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 767px | 1列、ハンバーガー、見出し ~36px |
| Tablet | 768-1024px | 2列、ナビ圧縮 |
| Desktop | > 1025px | フルレイアウト、見出し 60px |

- 見出し: 60px → 36px → 24px
- コードブロック: 狭い画面では水平スクロール

## 9. Agent Prompt Guide

```
Brand Accent: #00d992 (Emerald Signal Green)
Button Text: #2fd6a1 (Mint)
Background: #050507 (Abyss Black)
Card: #101010 (Carbon Surface)
Border: #3d3a39 (Warm Charcoal)
Text: #f2f2f2 (Snow White)
Secondary: #b8b3b0 (Warm Parchment)
Tertiary: #8b949e (Steel Slate)

Heading font: system-ui (EN) + Noto Sans JP (JP)
Body font: Inter (EN) + Noto Sans JP (JP)
Code font: Source Code Pro

Radius: 6px (buttons), 8px (cards)
Border depth: 1px (standard) → 2px (accent) → 3px (emphasized)
```
