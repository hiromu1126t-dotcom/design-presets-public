# DESIGN.md — Elegant Serif

明朝体の見出しで格式と上品さを演出する和洋折衷デザイン。高級感、信頼感、落ち着きを求めるジャンル向き。オフホワイトの温かい背景に、深い色味のテキストとゴールドのアクセント。

## 1. Visual Theme & Atmosphere

純白ではなくオフホワイト（`#faf9f7`）の温かいキャンバスに、明朝体の見出しが静かな権威を持つ。装飾は最小限だが、フォントの美しさと余白の使い方で高級感を表現。影は極めて薄く、区切りは余白で行う。

**Key Characteristics:**
- 明朝体見出し + ゴシック体本文のコントラスト
- オフホワイト背景（真白を避ける）
- ゴールド / ブロンズのアクセント
- 極薄の影、ボーダーより余白で区切る
- 広い字間（見出し）で上品さを演出

## 2. Color Palette & Roles

### Primary
- **Deep Charcoal** (`#2c2c2c`): 見出し色。黒に近いが温かみを持つ
- **Off White** (`#faf9f7`): メイン背景。黄みがかった温白
- **Pure White** (`#ffffff`): カード面、セクション背景

### Accent
- **Gold** (`#c9a96e`): CTA、リンク、装飾線
- **Gold Dark** (`#a8884e`): ホバー時
- **Gold Light** (`#e8d5b0`): バッジ背景、薄いアクセント面

### Text
- **Primary** (`#2c2c2c`): 見出し
- **Body** (`#4a4a4a`): 本文
- **Secondary** (`#7a7a7a`): 説明文、キャプション
- **Muted** (`#a0a0a0`): プレースホルダー

### Surface
- **Cream** (`#f5f0e8`): セクション背景の切り替え
- **Warm Gray** (`#e8e4de`): ボーダー代わりの薄い面

### Border & Shadow
- **Border Subtle** (`rgba(0,0,0,0.06)`): 極薄ボーダー
- **Shadow Soft** (`0 2px 8px rgba(0,0,0,0.04)`): ほぼ見えない影

## 3. Typography Rules

### Font Family
- **見出し（日本語）**: `"Shippori Mincho", "游明朝体", "YuMincho", "ヒラギノ明朝 ProN", serif`
- **見出し（英語）**: `"Cormorant Garamond", "EB Garamond", Georgia, serif`
- **本文（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文（英語）**: `"Inter", -apple-system, sans-serif`
- **ボタン**: `"Noto Sans JP", "Inter", sans-serif`（明朝体はボタンに使わない）

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | フォント | 備考 |
|------|--------|--------|------|-----------|-----------|---------|------|
| Display Hero | 44px (2.75rem) | 600 | 1.5 | -0.5px | 0.08em | Serif | 最大見出し |
| Display Large | 36px (2.25rem) | 600 | 1.6 | -0.3px | 0.08em | Serif | セカンダリ |
| Section Heading | 28px (1.75rem) | 600 | 1.6 | normal | 0.06em | Serif | セクション |
| Sub-heading | 22px (1.375rem) | 600 | 1.7 | normal | 0.06em | Serif | サブ見出し |
| Body Large | 18px (1.125rem) | 400 | 2.0 | normal | 0.06em | Sans-serif | リード文 |
| Body | 16px (1rem) | 400 | 2.0 | normal | 0.06em | Sans-serif | 本文 |
| Button | 15px (0.9375rem) | 500 | 1.0 | 0.04em | 0.08em | Sans-serif | ボタン |
| Caption | 13px (0.8125rem) | 400 | 1.7 | normal | 0.02em | Sans-serif | 注釈 |

### Japanese Typography Notes
- 明朝体の見出しは weight 700 を避ける（600 = SemiBold で上品に）
- 明朝体の字間は 0.06-0.08em と広めに取ると上品
- 明朝体の行間は 1.5-1.6（ゴシックより広め）
- 本文（ゴシック）の行間は 2.0 と余裕を持つ
- 14px 以下の明朝体は可読性が落ちるためゴシックに切替
- Windows 対策: `-webkit-font-smoothing: antialiased`
- Google Fonts: `Shippori Mincho` wght@400;600 + `Cormorant Garamond` wght@400;600

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#c9a96e`
- Text: `#ffffff`
- Padding: 14px 32px
- Radius: 4px（角ばった方が格式感がある）
- Font: 15px / weight 500 / Sans-serif
- Hover: `#a8884e`
- `letter-spacing: 0.08em`（ボタンテキストは広めに）

**Secondary**
- Background: transparent
- Text: `#2c2c2c`
- Border: `1px solid #2c2c2c`
- Padding: 14px 32px
- Radius: 4px
- Hover: background `#2c2c2c`, text `#ffffff`

**Text Link**
- Color: `#c9a96e`
- Hover: `#a8884e`, underline
- `text-decoration-thickness: 1px`
- `text-underline-offset: 4px`

### Cards
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.06)` or none
- Radius: 4px
- Shadow: `0 2px 8px rgba(0,0,0,0.04)`
- Padding: 32px-40px

### Dividers
- ボーダーラインではなく **余白** で区切りを表現
- 使う場合は `0.5px solid rgba(0,0,0,0.08)` の極細線
- または `width: 40px; height: 1px; background: #c9a96e` の短い装飾線

### Header / Navigation
- Background: `rgba(250,249,247,0.9)`
- Height: 64px
- Position: `fixed`, `top: 0`, `z-index: 100`
- Backdrop: `backdrop-filter: blur(12px)`
- Border bottom: `1px solid rgba(0,0,0,0.06)`
- Logo: 18px / weight 700 / `#2c2c2c`
- Nav links: 14px / weight 500 / `#7a7a7a` / Sans-serif
- Nav link hover: `#2c2c2c`
- Mobile: ハンバーガーメニュー（3本線、24px）

### Footer
- Background: `#2c2c2c`
- Padding: 64px 0 32px
- Text: `#a0a0a0`
- Link hover: `#c9a96e`
- 4列グリッド → モバイルで1列
- Bottom bar: border-top `1px solid rgba(255,255,255,0.1)`, padding 24px 0, font-size 13px

### Tabs
**Underline Tabs**
- Border bottom: 2px solid `rgba(0,0,0,0.06)`
- Active tab: border-bottom 2px solid `#c9a96e`, color `#2c2c2c`
- Inactive: color `#7a7a7a`, no border
- Font: 14px / weight 500
- Padding: 12px 20px
- Gap: 0（隣接配置）

**Pill Tabs**
- Background (inactive): `#f5f0e8`
- Background (active): `#c9a96e`
- Text (active): `#ffffff`
- Radius: 9999px
- Padding: 8px 20px
- Font: 14px / weight 500

### Accordion / FAQ
- Container border: `1px solid rgba(0,0,0,0.06)`
- Container radius: 4px
- Item border-bottom: `1px solid rgba(0,0,0,0.06)`
- Question: 16px / weight 600 / `#2c2c2c`
- Question padding: 20px 24px
- Answer: 16px / weight 400 / `#4a4a4a`
- Answer padding: 0 24px 20px
- Toggle icon: chevron, 20px, `#a0a0a0`, rotate 180deg on open
- Hover: background `#f5f0e8`

### Table
- Header background: `#f5f0e8`
- Header text: `#2c2c2c` / 13px / weight 600 / uppercase / letter-spacing 0.05em
- Header padding: 12px 16px
- Row border-bottom: `1px solid rgba(0,0,0,0.06)`
- Row padding: 14px 16px
- Row hover: `#f5f0e8`
- Alternate rows: `#faf9f7` (optional)
- Font: 14px / weight 400

### Pricing Table
- Card background: `#ffffff`
- Card border: `1px solid rgba(0,0,0,0.06)`
- Card radius: 4px
- Recommended card: border `2px solid #c9a96e`, optional badge
- Plan name: 20px / weight 600 / Serif
- Price: 36px / weight 700 / `#2c2c2c`
- Price period: 14px / weight 400 / `#7a7a7a`
- Feature list: 14px, checkmark icon `#c9a96e`, line-height 2.0
- CTA: full-width Primary CTA style

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.06)`
- Radius: 4px
- Padding: 24px
- Quote text: 15px / weight 400 / `#4a4a4a` / italic style optional
- Author name: 14px / weight 600 / `#2c2c2c`
- Author role: 13px / weight 400 / `#7a7a7a`
- Avatar: 40px circle, background `#e8d5b0`

### Alert / Notice
**Info**
- Background: `rgba(201,169,110,0.1)`
- Border-left: 4px solid `#c9a96e`
- Text: `#4a4a4a`
- Radius: 4px
- Padding: 16px 20px

**Success**
- Background: `rgba(42,157,153,0.1)`
- Border-left: 4px solid `#2a9d99`

**Warning**
- Background: rgba(245,158,11,0.1)
- Border-left: 4px solid #f59e0b

### Step / Timeline
- Line: 2px solid `rgba(0,0,0,0.06)`, vertical
- Step circle: 32px, background `#c9a96e`, text `#ffffff`, font 14px weight 600
- Step title: 18px / weight 600 / `#2c2c2c`
- Step description: 14px / weight 400 / `#4a4a4a`
- Connector line position: left 15px (center of circle)

### Checklist
- Icon: ✓ checkmark, 16px, color `#c9a96e`
- Icon background: `rgba(201,169,110,0.15)`, 24px circle
- Text: 16px / weight 400 / `#4a4a4a`
- Line-height: 2.0
- Item gap: 12px

### CTA Banner
- Background: `#c9a96e`
- Text: `#ffffff` / 24px / weight 700
- Sub-text: `rgba(255,255,255,0.8)` / 16px
- Button: `#ffffff` bg, `#c9a96e` text, 4px radius
- Padding: 48px
- Radius: 4px

### Logo Bar
- Background: transparent
- Logos: grayscale, opacity 0.5, hover opacity 1.0
- Height: 32px per logo
- Gap: 48px
- 横スクロール or 折り返し

### Progress Bar
- Track: `rgba(0,0,0,0.06)`, height 6px, radius 3px
- Fill: `#c9a96e`, radius 3px
- Label: 13px / weight 500 / `#7a7a7a`

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Background: `#ffffff`
- Radius: 8px
- Shadow: `0 4px 16px rgba(0,0,0,0.06)`
- Header: border-bottom `1px solid rgba(0,0,0,0.06)`, padding 20px 24px
- Body: padding 24px
- Footer: border-top `1px solid rgba(0,0,0,0.06)`, padding 16px 24px, flex justify-end
- Close button: top-right, 24px, `#a0a0a0`, hover `#2c2c2c`
- Max-width: 560px

### Floating CTA
- Position: fixed bottom-right, 24px margin
- Background: `#c9a96e`
- Text: `#ffffff`
- Radius: 9999px
- Shadow: `0 4px 16px rgba(0,0,0,0.06)`
- Padding: 14px 28px
- Font: 15px / weight 600
- Mobile: full-width, fixed bottom 0, radius 0

## 5. Layout Principles

### Spacing Scale
4px — 8px — 16px — 24px — 32px — 48px — 64px — 96px — 128px

### Grid
- Max width: 1080px（狭めで読みやすく）
- Columns: 12
- Gutter: 32px（広め）

### Whitespace
- セクション間 100px-140px
- テキストブロックの最大幅 680px（長文の可読性）
- 余白を贅沢に使う。密度の低さが高級感

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none or subtle border | デフォルト |
| Level 1 | `0 2px 8px rgba(0,0,0,0.04)` | カード |
| Level 2 | `0 4px 16px rgba(0,0,0,0.06)` | ホバー |

- 明朝体の見出しに text-shadow を使わない（にじんで見える）

## 7. Do's and Don'ts

### Do
- 見出しは明朝体で、字間を広く取る
- オフホワイトの背景で温かみを出す
- 余白で区切り、ボーダーは最小限に
- ゴールドのアクセントは控えめに（CTAとポイント装飾のみ）
- 本文はゴシック体で可読性を確保

### Don't
- 明朝体をボタンやナビゲーションに使わない
- 大面積にゴールドを使わない（下品になる）
- 真白 `#ffffff` を全面背景にしない（オフホワイトを使う）
- border-radius を 12px 以上にしない（丸すぎると格式感が失われる）
- 見出しを太くしすぎない（weight 700 以上は避ける）

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、見出し 28px、padding 20px |
| Tablet | 768-1024px | 2列、見出し 32px |
| Desktop | > 1024px | max-width 1080px、見出し 44px |

## 9. Agent Prompt Guide

```
Background: #faf9f7
Card: #ffffff
Accent Gold: #c9a96e
Text Primary: #2c2c2c
Text Body: #4a4a4a
Text Secondary: #7a7a7a
Border: rgba(0,0,0,0.06)

Heading JP: Shippori Mincho 600
Heading EN: Cormorant Garamond 600
Body: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 4px
Max width: 1080px
Section gap: 100-140px
```
