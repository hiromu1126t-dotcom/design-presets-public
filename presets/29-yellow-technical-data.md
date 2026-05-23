# DESIGN.md — Yellow Technical Data

純黒背景にアシッドイエローグリーンのネオンアクセントが走る、高速パフォーマンスを視覚化したコックピットデザイン。Inter Black（900）の超ヘビー見出し、シャープな4-8px角丸、インセットシャドウの「押し込み」効果で、生のパワーとスピードを表現する。

## 1. Visual Theme & Atmosphere

純黒（`#000000`）にネオンイエローグリーン（`#faff69`）が走る、データベースのパフォーマンスを「速度」として視覚化するデザイン。Inter Black（900）で96pxの見出しは物理的な質量を感じさせ、パフォーマンス数値はオーバーサイズで表示。ネオンと黒のコントラストは、あらゆるCTAを見逃し不可能にする。

**Key Characteristics:**
- 純黒 `#000000` にネオン `#faff69` — 最大コントラスト
- 超ヘビー見出し: Inter weight 900 / 96px
- ダークチャコールカードシステム: `#414141` ボーダー、80% opacity
- フォレストグリーン `#166534` セカンダリCTA
- パフォーマンス数値をオーバーサイズ表示
- 大文字ラベル: 1.4px letter-spacing
- インセットシャドウ: 「面に押し込まれた」効果
- リンクホバーは常にネオンイエローグリーンへ

## 2. Color Palette & Roles

### Primary
- **Neon Volt** (`#faff69`): ブランドアクセント。CTA、ボーダー、ホバー
- **Forest Green** (`#166534`): セカンダリCTA
- **Dark Forest** (`#14572f`): ボーダー、セカンダリアクセント

### Secondary
- **Pale Yellow** (`#f4f692`): アクティブ/プレス状態テキスト
- **Border Olive** (`#4f5100`): ゴーストボタンボーダー
- **Olive Dark** (`#161600`): 最もダークなネオン系テキスト

### Surface & Background
- **Pure Black** (`#000000`): ページ背景
- **Near Black** (`#141414`): ボタン背景、やや高い面
- **Charcoal** (`#414141`): ボーダー（80% opacity）
- **Deep Charcoal** (`#343434`): 暗いボーダーバリエーション
- **Hover Gray** (`#3a3a3a`): ホバー背景

### Text
- **Pure White** (`#ffffff`): プライマリテキスト
- **Silver** (`#a0a0a0`): セカンダリ本文
- **Border Gray** (`#e5e7eb`): レアなライトコンテキスト

### Shadows
- **Level 1** (`rgba(0,0,0,0.1) 0px 1px 3px, rgba(0,0,0,0.1) 0px 1px 2px -1px`): 微細
- **Level 2** (`rgba(0,0,0,0.1) 0px 10px 15px -3px, rgba(0,0,0,0.1) 0px 4px 6px -4px`): ミディアム
- **Level 3 Inset** (`rgba(0,0,0,0.06) 0px 4px 4px, rgba(0,0,0,0.14) 0px 4px 25px inset`): 押し込み効果

## 3. Typography Rules

### Font Family
- **見出し・本文（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"Inconsolata", ui-monospace, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Mega | 96px (6rem) | 900 | 1.4 | normal | 0.02em | 超ヘビー、最大インパクト |
| Display Hero | 72px (4.5rem) | 700 | 1.4 | normal | 0.02em | セクションヒーロー |
| Feature Heading | 36px (2.25rem) | 600 | 1.5 | normal | 0.02em | フィーチャーアンカー |
| Sub-heading | 24px (1.5rem) | 600-700 | 1.5 | normal | 0.03em | カード見出し |
| Feature Title | 20px (1.25rem) | 600-700 | 1.5 | normal | 0.03em | 小フィーチャー |
| Body Large | 18px (1.13rem) | 400-700 | 1.7 | normal | 0.04em | イントロ、ボタン |
| Body / Button | 16px (1rem) | 400-700 | 1.7 | normal | 0.04em | 標準本文、ナビ |
| Caption | 14px (0.88rem) | 400-700 | 1.5 | normal | 0.02em | メタデータ |
| Uppercase Label | 14px (0.88rem) | 600 | 1.5 | 1.4px | 0.06em | `uppercase` セクションラベル |
| Code | 16px (1rem) | 600 | 1.5 | normal | — | コードブロック |
| Small | 12px (0.75rem) | 500 | 1.5 | normal | 0.02em | 最小テキスト |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `Inter` wght@400;500;600;700;900 + `Inconsolata` wght@400;600 + `Noto Sans JP` wght@400;500;700

## 4. Component Stylings

### Buttons

**Neon Primary**
- Background: `#faff69`
- Text: `#151515`
- Padding: 0px 16px
- Radius: 4px
- Border: `1px solid #faff69`
- Hover: 背景がダーク `rgb(29,29,29)` に
- Active: テキスト `#f4f692` に

**Dark Solid**
- Background: `#141414`
- Text: `#ffffff`
- Padding: 12px 16px
- Radius: 4px or 8px
- Border: `1px solid #141414`
- Hover: `#3a3a3a`、テキスト 80% opacity
- Active: テキスト Pale Yellow

**Forest Green**
- Background: `#166534`
- Text: `#ffffff`
- Padding: 12px 16px
- Border: `1px solid #141414`

**Ghost / Outlined**
- Background: transparent
- Text: `#ffffff`
- Padding: 0px 32px
- Radius: 4px
- Border: `1px solid #4f5100`

### Cards
- Background: transparent or Near Black
- Border: `1px solid rgba(65, 65, 65, 0.8)`
- Radius: 4px（小）、8px（カード）
- ネオンハイライト: `1px solid #faff69` で「選択/フィーチャー」表現

### Performance Stats
- オーバーサイズ数字: 72px+、weight 700-900
- 短い説明文
- ネオンアクセント

### Header / Navigation
- Background: `rgba(0, 0, 0, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Nav links: 14px weight 500, `#a0a0a0`, hover `#faff69`
- CTA button: Neon Primary
- Mobile: hamburger menu icon `#ffffff`

### Footer
- Background: `#141414`
- Text: `#ffffff`, secondary `#a0a0a0`
- Layout: 4-column grid → 1-column mobile
- Bottom bar: `border-top: 1px solid rgba(65, 65, 65, 0.8)`
- Padding: 48px 32px

### Tabs

**Underline Variant**
- Inactive: 14px weight 500, `#a0a0a0`, no border
- Active: `#ffffff`, `border-bottom: 2px solid #faff69`
- Hover: `#faff69`

**Pill Variant**
- Inactive: `#141414` bg, `#a0a0a0` text, radius 4px
- Active: `#faff69` bg, `#151515` text, radius 4px

### Accordion / FAQ
- Container: `1px solid rgba(65, 65, 65, 0.8)`, radius 8px, padding 24px
- Question: 16px weight 600, `#ffffff`
- Answer: 16px weight 400, `#a0a0a0`, line-height 1.7
- Chevron: `#a0a0a0`, rotate 180deg on open
- Divider: `1px solid rgba(65, 65, 65, 0.8)`

### Table
- Header bg: `#141414`
- Header text: 13px weight 600, `#a0a0a0`, uppercase, letter-spacing 1.4px
- Row border: `1px solid rgba(65, 65, 65, 0.8)`
- Row hover: `#3a3a3a`
- Cell text: 16px weight 400, `#ffffff`

### Pricing Table
- Card: transparent bg, `1px solid rgba(65, 65, 65, 0.8)`, radius 8px, padding 32px
- Recommended: `1px solid #faff69` + badge `#faff69` bg `#151515` text radius 4px
- Price: 36px weight 700, `#ffffff`
- Feature list: 16px weight 400, `#a0a0a0`, checkmark `#faff69`
- CTA: full-width Neon Primary

### Testimonial Card
- Card: `#141414` bg, `1px solid rgba(65, 65, 65, 0.8)`, radius 8px, padding 24px
- Quote: 15px weight 400, `#a0a0a0`, line-height 1.7
- Author: 14px weight 600, `#ffffff`
- Avatar: 40px circle (radius 9999px), `1px solid rgba(65, 65, 65, 0.8)`

### Alert / Notice

**Info**
- Background: `rgba(250, 255, 105, 0.1)`
- Border-left: `4px solid #faff69`
- Radius: 4px
- Text: 16px weight 400, `#ffffff`

**Success**
- Background: `rgba(22, 101, 52, 0.1)`
- Border-left: `4px solid #166534`
- Radius: 4px

**Warning**
- Background: `rgba(250, 255, 105, 0.1)`
- Border-left: `4px solid #faff69`
- Radius: 4px

### Step / Timeline
- Vertical line: 2px solid `rgba(65, 65, 65, 0.8)`
- Circle: 32px, `#faff69` bg, `#151515` text, radius 9999px
- Step title: 18px weight 600, `#ffffff`
- Step description: 16px weight 400, `#a0a0a0`

### Checklist
- Checkmark icon: `#faff69`
- Icon circle: 24px, `rgba(250, 255, 105, 0.15)` bg, radius 9999px
- Text: 16px weight 400, `#ffffff`, line-height 2.0

### CTA Banner
- Background: `#faff69`
- Heading: 24px weight 700, `#151515`
- Button: `#000000` bg, `#faff69` text, radius 4px, padding 12px 16px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Container: no border, center-aligned

### Progress Bar
- Track: 6px height, `rgba(65, 65, 65, 0.8)` bg, radius 3px
- Fill: `#faff69`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#141414` bg, `1px solid rgba(65, 65, 65, 0.8)`, radius 12px, max-width 560px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px`
- Close button: `#a0a0a0`, hover `#faff69`

### Floating CTA
- Position: fixed bottom-right (24px offset)
- Background: `#faff69`
- Text: `#151515`, 16px weight 600
- Radius: 9999px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px`

## 5. Layout Principles

### Spacing Scale
8px — base unit
2px, 6px, 7px — micro
8px, 10px, 12px, 16px, 20px, 24px, 25px — standard
32px, 40px, 44px, 48px, 64px — extended

### Grid
- Max width: 最大 2200px（超ワイド）
- フルダークページ — ライトセクションなし
- ネオンハイライトが道標として機能

### Border Radius Scale
- 4px: ボタン、バッジ、小要素、コードブロック
- 8px: カード、コンテナ
- 9999px: トグルボタン

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | なし | 黒背景 |
| Level 1 | `1px solid rgba(65,65,65,0.8)` | 標準カード |
| Level 2 | `0px 1px 3px rgba(0,0,0,0.1)` | 微細リフト |
| Level 3 | `0px 10px 15px -3px rgba(0,0,0,0.1)` | フィーチャーカード |
| Level 4 | `0px 4px 25px rgba(0,0,0,0.14) inset` | 押し込み効果 |
| Level 5 | `#faff69` ボーダー | ネオンハイライト |

黒背景ではシャドウはほぼ見えない。ボーダーベースの深度が主。インセットシャドウ（Level 4）の「押し込み」効果が独自。

## 7. Do's and Don'ts

### Do
- ネオン `#faff69` を唯一のアクセントに — 純黒で最大コントラスト
- ヒーローに Inter weight 900 — 極端なウェイトがパーソナリティ
- 純黒 `#000000` を背景に — ダークグレーではない
- チャコールボーダー `rgba(65,65,65,0.8)` で封じ込め
- パフォーマンス数値をオーバーサイズ表示
- リンクホバーは常にネオンへ
- アクティブ状態に Pale Yellow `#f4f692`

### Don't
- 追加色を導入しない（黒、ネオン、グリーン、グレーのみ）
- ネオンを背景塗りに使わない（CTA ボタン以外）
- ディスプレイ weight を 700 未満にしない
- ライト/白背景を使わない
- 8px 以上に角丸しない
- 黒背景にソフトシャドウを使わない（見えない）

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 640px | 1列、カード縦積み |
| Tablet | 768-1024px | 2列グリッド |
| Desktop | > 1024px | フルレイアウト |

- ヒーロー: 96px → 72px → 48px → 36px
- 統計: 横 → 縦積み

## 9. Agent Prompt Guide

```
Brand Accent: #faff69 (Neon Volt)
Background: #000000 (Pure Black)
CTA Green: #166534 (Forest Green)
Card Border: rgba(65,65,65,0.8)
Text: #ffffff (primary), #a0a0a0 (secondary)
Active: #f4f692 (Pale Yellow)
Button Surface: #141414

Font: Inter 400-900 (EN) + Noto Sans JP 400-700 (JP)
Code: Inconsolata

Radius: 4px (buttons), 8px (cards)
Max width: 2200px
```
