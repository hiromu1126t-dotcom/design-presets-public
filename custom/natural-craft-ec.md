# DESIGN.md — Natural Craft EC

上質で誠実な自然派物販デザイン。深いグリーンのアクセントとオフホワイトの温かい背景に、明朝体の見出しが品格を加える。商品写真が主役になる控えめなUI。装飾を削ぎ落とし、「こだわり」と「信頼」を伝える。

## 1. Visual Theme & Atmosphere

オフホワイト（`#fafaf7`）の温かいキャンバスに、深いグリーン（`#2e7d32`）のアクセントが自然の誠実さを表現する。見出しは明朝体で品格を持たせ、本文はゴシック体で読みやすさを確保。シャドウは微細で、ボーダーは極薄。商品写真が最も目立つように、UIは徹底的に控えめ。

**Key Characteristics:**
- 明朝体見出し × ゴシック体本文 — 品格と可読性の両立
- 深いグリーンの単一アクセント — 自然・安心・誠実
- オフホワイト背景 — 真白を避け、温かみのある紙の質感
- シャープな角丸（4px）— 明朝体の格式感を保つ
- 微細シャドウ — 感じるが見えないレベルの上品な浮遊感
- 商品写真が主役 — UIは脇役に徹する

## 2. Color Palette & Roles

### Primary
- **Deep Green** (`#2e7d32`): CTA、リンク、アクセント。自然・安心・信頼を表す
- **Off White** (`#fafaf7`): メイン背景。黄みがかった温白
- **Pure White** (`#ffffff`): カード面、商品カード背景

### Green Scale
- **Green Dark** (`#1b5e20`): ホバー時、押下時
- **Green Light** (`#e8f5e9`): バッジ背景、薄いアクセント面
- **Green Subtle** (`rgba(46,125,50,0.08)`): ホバー背景

### Text
- **Primary** (`#2c2c2c`): 見出し。黒に近いが温かみを持つ
- **Body** (`#4a4a4a`): 本文
- **Secondary** (`#777777`): 説明文、キャプション
- **Muted** (`#a0a0a0`): プレースホルダー、無効状態

### Surface
- **Cream** (`#f0ede6`): セクション背景の切り替え
- **Warm Gray** (`#e8e4de`): ボーダー代わりの薄い面
- **Card** (`#ffffff`): 商品カード、コンテンツカード

### Semantic
- **Success** (`#2e7d32`): アクセントと兼用
- **Warning** (`#e65100`): 注意、残りわずか表示
- **Error** (`#c62828`): エラー、売り切れ表示
- **Info** (`#1565c0`): お知らせ、配送情報

### Border
- **Border Default** (`#e0ddd6`): 標準ボーダー
- **Border Subtle** (`rgba(0,0,0,0.06)`): 極薄ボーダー

### Shadow
- **Shadow Subtle** (`0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)`): 微細シャドウ
- **Shadow Card** (`0 2px 8px rgba(0,0,0,0.05)`): カードホバー時

## 3. Typography Rules

### Font Family
- **見出し（日本語）**: `"Shippori Mincho", "游明朝体", "YuMincho", "ヒラギノ明朝 ProN", serif`
- **見出し（英語）**: `"Cormorant Garamond", "EB Garamond", Georgia, serif`
- **本文（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文（英語）**: `"Inter", -apple-system, sans-serif`
- **ボタン**: `"Noto Sans JP", "Inter", sans-serif`（明朝体はボタンに使わない）
- **価格表示**: `"Inter", "Noto Sans JP", sans-serif`（weight 600-700）
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | フォント | 備考 |
|------|--------|--------|------|-----------|-----------|---------|------|
| Display Hero | 40px (2.5rem) | 600 | 1.5 | -0.3px | 0.08em | Serif | 最大見出し |
| Display Large | 32px (2rem) | 600 | 1.6 | normal | 0.08em | Serif | セカンダリ |
| Section Heading | 26px (1.625rem) | 600 | 1.6 | normal | 0.06em | Serif | セクション |
| Sub-heading | 22px (1.375rem) | 600 | 1.7 | normal | 0.06em | Serif | サブ見出し |
| Product Name | 18px (1.125rem) | 600 | 1.6 | normal | 0.04em | Serif | 商品名 |
| Body Large | 18px (1.125rem) | 400 | 2.0 | normal | 0.06em | Sans-serif | リード文 |
| Body | 16px (1rem) | 400 | 2.0 | normal | 0.06em | Sans-serif | 本文 |
| Button | 15px (0.9375rem) | 500 | 1.0 | 0.04em | 0.08em | Sans-serif | ボタン |
| Price | 24px (1.5rem) | 700 | 1.0 | normal | — | Sans-serif | 価格 |
| Price Small | 14px (0.875rem) | 400 | 1.0 | normal | — | Sans-serif | 税込表示等 |
| Caption | 13px (0.8125rem) | 400 | 1.7 | normal | 0.02em | Sans-serif | 注釈 |

### Japanese Typography Notes
- 明朝体の見出しは weight 700 を避ける（600 = SemiBold で上品に）
- 明朝体の字間は 0.06-0.08em と広めに取ると上品
- 明朝体の行間は 1.5-1.6（ゴシックより広め）
- 本文（ゴシック）の行間は 2.0 と余裕を持つ
- 14px 以下の明朝体は可読性が落ちるためゴシックに切替
- Windows 対策: `-webkit-font-smoothing: antialiased`
- Google Fonts: `Shippori Mincho` wght@400;600 + `Cormorant Garamond` wght@400;600 + `Noto Sans JP` wght@400;500;700 + `Inter` wght@400;500;600;700
- `font-display: swap` を必ず指定
- 英語フォントを font-family の先頭に置き、日本語のみ明朝体にフォールバックさせる

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#2e7d32`
- Text: `#ffffff`
- Padding: 14px 32px
- Radius: 4px
- Font: 15px / weight 500 / Sans-serif
- Hover: `#1b5e20`
- `letter-spacing: 0.08em`

**Secondary**
- Background: transparent
- Text: `#2c2c2c`
- Border: `1px solid #2c2c2c`
- Padding: 14px 32px
- Radius: 4px
- Hover: background `#2c2c2c`, text `#ffffff`

**Text Link**
- Color: `#2e7d32`
- Hover: `#1b5e20`, underline
- `text-decoration-thickness: 1px`
- `text-underline-offset: 4px`

**Cart Button**
- Background: `#2e7d32`
- Text: `#ffffff`
- Padding: 12px 24px
- Radius: 4px
- Icon: カートアイコン左寄せ
- Full-width（商品カード内）

### Cards

**Product Card**
- Background: `#ffffff`
- Border: `1px solid #e0ddd6`
- Radius: 4px
- Shadow: none（通常時）
- Hover: Shadow Card
- Image: aspect-ratio 1/1 or 4/3, object-fit cover
- Padding (info area): 16px
- Product name: 16px / weight 600 / Serif
- Price: 20px / weight 700 / Sans-serif / `#2c2c2c`
- Description: 14px / weight 400 / `#777777`

**Content Card**
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.06)`
- Radius: 4px
- Shadow: Shadow Subtle
- Padding: 24px-32px

### Input Fields
- Background: `#ffffff`
- Border: `1px solid #e0ddd6`
- Radius: 4px
- Padding: 12px 16px
- Focus: border `#2e7d32`, shadow `0 0 0 3px rgba(46,125,50,0.12)`
- Label: 14px / weight 500 / `#4a4a4a` / Sans-serif
- Placeholder: `#a0a0a0`

### Badge / Tag
- Background: `#e8f5e9`
- Text: `#2e7d32`
- Radius: 4px
- Padding: 4px 10px
- Font: 12px / weight 500

**Sale Badge**
- Background: `#c62828`
- Text: `#ffffff`
- Radius: 4px
- Padding: 4px 8px
- Font: 12px / weight 700

**New Badge**
- Background: `#2e7d32`
- Text: `#ffffff`

### Header / Navigation
- Background: `rgba(250,250,247,0.9)`
- Height: 64px
- Position: `fixed`, `top: 0`, `z-index: 100`
- Backdrop: `backdrop-filter: blur(12px)`
- Border bottom: `1px solid #e0ddd6`
- Logo: 18px / weight 700 / `#2c2c2c`
- Nav links: 14px / weight 500 / `#777777` / Sans-serif
- Nav link hover: `#2c2c2c`
- Cart icon: 24px, badge count `#2e7d32` bg
- Mobile: ハンバーガーメニュー（3本線、24px）

### Footer
- Background: `#2c2c2c`
- Padding: 64px 0 32px
- Text: `#a0a0a0`
- Link hover: `#2e7d32`
- 4列グリッド → モバイルで1列
- Bottom bar: border-top `1px solid rgba(255,255,255,0.1)`, padding 24px 0, font-size 13px

### Tabs

**Underline Tabs**
- Border bottom: 2px solid `#e0ddd6`
- Active tab: border-bottom 2px solid `#2e7d32`, color `#2c2c2c`
- Inactive: color `#777777`, no border
- Font: 14px / weight 500
- Padding: 12px 20px
- Gap: 0（隣接配置）

**Pill Tabs**
- Background (inactive): `#f0ede6`
- Background (active): `#2e7d32`
- Text (active): `#ffffff`
- Radius: 9999px
- Padding: 8px 20px
- Font: 14px / weight 500

### Accordion / FAQ
- Container border: `1px solid #e0ddd6`
- Container radius: 4px
- Item border-bottom: `1px solid #e0ddd6`
- Question: 16px / weight 600 / `#2c2c2c`
- Question padding: 20px 24px
- Answer: 16px / weight 400 / `#4a4a4a`
- Answer padding: 0 24px 20px
- Toggle icon: chevron, 20px, `#a0a0a0`, rotate 180deg on open
- Hover: background `#f0ede6`

### Table
- Header background: `#f0ede6`
- Header text: `#2c2c2c` / 13px / weight 600 / uppercase / letter-spacing 0.05em
- Header padding: 12px 16px
- Row border-bottom: `1px solid #e0ddd6`
- Row padding: 14px 16px
- Row hover: `#f0ede6`
- Alternate rows: `#fafaf7` (optional)
- Font: 14px / weight 400

### Pricing Table
- Card background: `#ffffff`
- Card border: `1px solid #e0ddd6`
- Card radius: 4px
- Recommended card: border `2px solid #2e7d32`, badge
- Plan name: 20px / weight 600 / Serif
- Price: 36px / weight 700 / `#2c2c2c`
- Price period: 14px / weight 400 / `#777777`
- Feature list: 14px, checkmark icon `#2e7d32`, line-height 2.0
- CTA: full-width Primary CTA style

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.06)`
- Radius: 4px
- Padding: 24px
- Quote text: 15px / weight 400 / `#4a4a4a`
- Author name: 14px / weight 600 / `#2c2c2c`
- Author role: 13px / weight 400 / `#777777`
- Avatar: 40px circle, background `#e8f5e9`
- Star rating: `#e65100`（★）

### Alert / Notice

**Info**
- Background: `rgba(21,101,192,0.08)`
- Border-left: 4px solid `#1565c0`
- Text: `#4a4a4a`
- Radius: 4px
- Padding: 16px 20px

**Success**
- Background: `rgba(46,125,50,0.08)`
- Border-left: 4px solid `#2e7d32`

**Warning**
- Background: `rgba(230,81,0,0.08)`
- Border-left: 4px solid `#e65100`

**Error / Sold Out**
- Background: `rgba(198,40,40,0.08)`
- Border-left: 4px solid `#c62828`

### Step / Timeline
- Line: 2px solid `#e0ddd6`, vertical
- Step circle: 32px, background `#2e7d32`, text `#ffffff`, font 14px weight 600
- Step title: 18px / weight 600 / `#2c2c2c`
- Step description: 14px / weight 400 / `#4a4a4a`
- Connector line position: left 15px (center of circle)

### Checklist
- Icon: ✓ checkmark, 16px, color `#2e7d32`
- Icon background: `rgba(46,125,50,0.12)`, 24px circle
- Text: 16px / weight 400 / `#4a4a4a`
- Line-height: 2.0
- Item gap: 12px

### CTA Banner
- Background: `#2e7d32`
- Text: `#ffffff` / 24px / weight 700 / Sans-serif
- Sub-text: `rgba(255,255,255,0.85)` / 16px
- Button: `#ffffff` bg, `#2e7d32` text, 4px radius
- Padding: 48px
- Radius: 4px

### Logo Bar
- Background: transparent
- Logos: grayscale, opacity 0.5, hover opacity 1.0
- Height: 32px per logo
- Gap: 48px
- 横スクロール or 折り返し

### Progress Bar
- Track: `#e0ddd6`, height 6px, radius 3px
- Fill: `#2e7d32`, radius 3px
- Label: 13px / weight 500 / `#777777`

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.5)`
- Background: `#ffffff`
- Radius: 8px
- Shadow: `0 4px 24px rgba(0,0,0,0.08)`
- Header: border-bottom `1px solid #e0ddd6`, padding 20px 24px
- Body: padding 24px
- Footer: border-top `1px solid #e0ddd6`, padding 16px 24px, flex justify-end
- Close button: top-right, 24px, `#a0a0a0`, hover `#2c2c2c`
- Max-width: 560px

### Floating CTA
- Position: fixed bottom-right, 24px margin
- Background: `#2e7d32`
- Text: `#ffffff`
- Radius: 9999px
- Shadow: `0 4px 16px rgba(0,0,0,0.08)`
- Padding: 14px 28px
- Font: 15px / weight 500
- Mobile: full-width, fixed bottom 0, radius 0

### Breadcrumb
- Font: 13px / weight 400 / `#777777`
- Separator: `/` or `>`
- Current page: `#2c2c2c` / weight 500
- Link hover: `#2e7d32`

### Product Grid
- Columns: 4 (desktop) / 2 (tablet) / 1 (mobile)
- Gap: 24px
- Card aspect-ratio image: 1/1
- Hover: Shadow Card + 画像 scale(1.02)

## 5. Layout Principles

### Spacing Scale
4px — 8px — 12px — 16px — 24px — 32px — 48px — 64px — 96px — 128px

### Grid
- Max width: 1120px
- Columns: 12
- Gutter: 24px（デスクトップ）/ 16px（モバイル）

### Whitespace
- セクション間 80px-120px
- 商品グリッド間 24px
- テキストブロックの最大幅 720px（長文の可読性）
- 余白で区切りを表現（ボーダーは最小限）

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | `1px solid #e0ddd6` | ボーダーのみ（デフォルト） |
| Level 1 | `0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)` | コンテンツカード |
| Level 2 | `0 2px 8px rgba(0,0,0,0.05)` | ホバー、ドロップダウン |
| Level 3 | `0 4px 24px rgba(0,0,0,0.08)` | モーダル |

- 明朝体の見出しに text-shadow を使わない
- 商品カードは通常時シャドウなし、ホバーで Level 2

## 7. Do's and Don'ts

### Do
- 商品写真を大きく、高品質で配置する（UIは脇役）
- 見出しは明朝体で、字間を広く取る（0.06-0.08em）
- オフホワイトの背景で温かみを出す
- 価格は大きく太く、一目でわかるように
- 余白で区切り、ボーダーは最小限に
- 「残りわずか」「送料無料」等の情報は Badge で目立たせる

### Don't
- 明朝体をボタンやナビゲーションに使わない
- 真白 `#ffffff` を全面背景にしない（`#fafaf7` を使う）
- border-radius を 8px 以上にしない（4pxで統一）
- 装飾的なグラデーションを使わない
- 見出しを太くしすぎない（weight 700 以上は避ける）
- 商品画像より目立つUIパーツを作らない
- ポップすぎるアクセントカラーを使わない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、見出し 26px、商品グリッド1列、padding 16px |
| Tablet | 768-1024px | 2列グリッド、見出し 32px、商品グリッド2列 |
| Desktop | > 1024px | 12列、見出し 40px、商品グリッド4列、max-width 1120px |

- 商品カードはモバイルでも画像を大きく保つ
- タッチターゲット最小 44px × 44px
- モバイルではカート追加ボタンを fixed bottom に配置可

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Background: #fafaf7
Card: #ffffff
Surface Alt: #f0ede6
Accent: #2e7d32
Accent Hover: #1b5e20
Text Primary: #2c2c2c
Text Body: #4a4a4a
Text Secondary: #777777
Border: #e0ddd6
Shadow: 0 1px 3px rgba(0,0,0,0.04)
Warning: #e65100
Error: #c62828

Heading JP: Shippori Mincho 600
Heading EN: Cormorant Garamond 600
Body: Inter 400 (EN) + Noto Sans JP 400 (JP)
Button: Noto Sans JP 500

Radius: 4px
Max width: 1120px
Section gap: 80-120px
Product grid: 4col / 2col / 1col
```
