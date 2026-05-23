# DESIGN.md — Warm Minimal

温かみのあるミニマリズム。冷たいグレーではなくイエローブラウンの暖色ニュートラルで、上質な紙のような触感を持つデザイン。邪魔をしないUIで、コンテンツが主役。

## 1. Visual Theme & Atmosphere

白いキャンバスだがテキストは純黒ではなく温かいニアブラック。グレースケールにイエローブラウンのアンダートーンを持たせることで、デジタルでありながらアナログの温かみを感じさせる。ボーダーはささやくような極細の半透明線。影は感じるが見えないレベルの多層スタック。

**Key Characteristics:**
- 暖色ニュートラル — グレーに黄褐色のアンダートーン
- ニアブラックテキスト（`rgba(0,0,0,0.95)`）— 純黒より柔らかい
- ウィスパーボーダー（`rgba(0,0,0,0.1)`）
- 多層シャドウの最大透明度 0.05
- 単一のブルーアクセント

## 2. Color Palette & Roles

### Primary
- **Near Black** (`rgba(0,0,0,0.95)`): 見出し、本文。95%透明度で純黒を避ける
- **Pure White** (`#ffffff`): ページ背景、カード面
- **Accent Blue** (`#0075de`): CTA、リンク。UIで唯一の彩度ある色

### Warm Neutral Scale
- **Warm White** (`#f6f5f4`): セクション背景の切り替え。黄みがかった白
- **Warm Dark** (`#31302e`): ダークセクションの背景
- **Warm Gray 500** (`#615d59`): 二次テキスト、説明文
- **Warm Gray 300** (`#a39e98`): プレースホルダー、キャプション

### Interactive
- **Link Blue** (`#0075de`): リンク色、ホバーで下線表示
- **Active Blue** (`#005bab`): ボタン押下時
- **Focus Blue** (`#097fe8`): フォーカスリング
- **Badge Blue BG** (`#f2f9ff`): バッジ背景

### Semantic
- **Teal** (`#2a9d99`): 成功、ポジティブ表示
- **Orange** (`#dd5b00`): 注意、警告
- **Pink** (`#ff64c8`): 装飾アクセント

### Border & Shadow
- **Whisper Border** (`1px solid rgba(0,0,0,0.1)`): 標準の区切り線
- **Card Shadow** (`rgba(0,0,0,0.04) 0px 4px 18px, rgba(0,0,0,0.027) 0px 2px 8px, rgba(0,0,0,0.02) 0px 1px 3px`): 多層の柔らかい影
- **Deep Shadow** (`rgba(0,0,0,0.01) 0px 1px 3px, rgba(0,0,0,0.02) 0px 3px 7px, rgba(0,0,0,0.04) 0px 14px 28px`): モーダル用

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 48px (3rem) | 700 | 1.4 | -1.5px | 0.02em | 最大見出し |
| Display Secondary | 40px (2.5rem) | 700 | 1.5 | -1.0px | 0.02em | セカンダリ |
| Section Heading | 32px (2rem) | 700 | 1.5 | -0.5px | 0.02em | セクション |
| Sub-heading | 24px (1.5rem) | 700 | 1.6 | -0.25px | 0.02em | サブ見出し |
| Body Large | 20px (1.25rem) | 400 | 1.8 | normal | 0.04em | リード文 |
| Body | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 本文 |
| Body Medium | 16px (1rem) | 500 | 1.8 | normal | 0.04em | 強調本文 |
| Button | 15px (0.9375rem) | 600 | 1.0 | normal | 0.04em | ボタン |
| Caption | 14px (0.875rem) | 500 | 1.7 | normal | 0.02em | 注釈 |

### Japanese Typography Notes
- 見出し weight 700、本文 weight 400 のコントラストを明確に
- 日本語の行間は 1.8 以上
- 本文最小 16px

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#0075de`
- Text: `#ffffff`
- Padding: 12px 24px
- Radius: 8px
- Font: 15px / weight 600
- Hover: `#005bab`

**Secondary**
- Background: `#f6f5f4`
- Text: `rgba(0,0,0,0.95)`
- Padding: 12px 24px
- Radius: 8px
- Hover: `#eeedeb` 背景

**Text Link**
- Color: `#0075de`
- Hover: underline
- No background

### Cards
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.1)`
- Radius: 12px
- Shadow: Card Shadow（上記参照）
- Padding: 24px-32px

### Input Fields
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.1)`
- Radius: 8px
- Padding: 12px 16px
- Focus: border `#0075de`, shadow `0 0 0 3px rgba(0,117,222,0.15)`

### Badge / Pill
- Background: `#f2f9ff`
- Text: `#097fe8`
- Radius: 9999px
- Padding: 4px 12px
- Font: 13px / weight 500

### Header / Navigation
- Background: `rgba(255,255,255,0.85)`
- Height: 64px
- Position: `fixed`, `top: 0`, `z-index: 100`
- Backdrop: `backdrop-filter: blur(12px)`
- Border bottom: `1px solid rgba(0,0,0,0.1)`
- Logo: 18px / weight 700 / `rgba(0,0,0,0.95)`
- Nav links: 14px / weight 500 / `#615d59`
- Nav link hover: `rgba(0,0,0,0.95)`
- Mobile: ハンバーガーメニュー（3本線、24px）

### Footer
- Background: `#31302e`
- Padding: 64px 0 32px
- Text: `#a39e98`
- Link hover: `#0075de`
- 4列グリッド → モバイルで1列
- Bottom bar: border-top `1px solid rgba(255,255,255,0.1)`, padding 24px 0, font-size 13px

### Tabs
**Underline Tabs**
- Border bottom: 2px solid `rgba(0,0,0,0.1)`
- Active tab: border-bottom 2px solid `#0075de`, color `rgba(0,0,0,0.95)`
- Inactive: color `#615d59`, no border
- Font: 14px / weight 500
- Padding: 12px 20px
- Gap: 0（隣接配置）

**Pill Tabs**
- Background (inactive): `#f6f5f4`
- Background (active): `#0075de`
- Text (active): `#ffffff`
- Radius: 9999px
- Padding: 8px 20px
- Font: 14px / weight 500

### Accordion / FAQ
- Container border: `1px solid rgba(0,0,0,0.1)`
- Container radius: 12px
- Item border-bottom: `1px solid rgba(0,0,0,0.1)`
- Question: 16px / weight 600 / `rgba(0,0,0,0.95)`
- Question padding: 20px 24px
- Answer: 16px / weight 400 / `#615d59`
- Answer padding: 0 24px 20px
- Toggle icon: chevron, 20px, `#a39e98`, rotate 180deg on open
- Hover: background `#f6f5f4`

### Table
- Header background: `#f6f5f4`
- Header text: `rgba(0,0,0,0.95)` / 13px / weight 600 / uppercase / letter-spacing 0.05em
- Header padding: 12px 16px
- Row border-bottom: `1px solid rgba(0,0,0,0.1)`
- Row padding: 14px 16px
- Row hover: `#f6f5f4`
- Alternate rows: `#faf9f8` (optional)
- Font: 14px / weight 400

### Pricing Table
- Card background: `#ffffff`
- Card border: `1px solid rgba(0,0,0,0.1)`
- Card radius: 12px
- Recommended card: border `2px solid #0075de`, optional badge
- Plan name: 20px / weight 600
- Price: 36px / weight 700 / `rgba(0,0,0,0.95)`
- Price period: 14px / weight 400 / `#615d59`
- Feature list: 14px, checkmark icon `#0075de`, line-height 2.0
- CTA: full-width Primary CTA style

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.1)`
- Radius: 12px
- Padding: 24px
- Quote text: 15px / weight 400 / `#615d59` / italic style optional
- Author name: 14px / weight 600 / `rgba(0,0,0,0.95)`
- Author role: 13px / weight 400 / `#615d59`
- Avatar: 40px circle, background `#f2f9ff`

### Alert / Notice
**Info**
- Background: `rgba(0,117,222,0.1)`
- Border-left: 4px solid `#0075de`
- Text: `#615d59`
- Radius: 8px
- Padding: 16px 20px

**Success**
- Background: `rgba(42,157,153,0.1)`
- Border-left: 4px solid `#2a9d99`

**Warning**
- Background: rgba(245,158,11,0.1)
- Border-left: 4px solid #f59e0b

### Step / Timeline
- Line: 2px solid `rgba(0,0,0,0.1)`, vertical
- Step circle: 32px, background `#0075de`, text `#ffffff`, font 14px weight 600
- Step title: 18px / weight 600 / `rgba(0,0,0,0.95)`
- Step description: 14px / weight 400 / `#615d59`
- Connector line position: left 15px (center of circle)

### Checklist
- Icon: ✓ checkmark, 16px, color `#0075de`
- Icon background: `rgba(0,117,222,0.15)`, 24px circle
- Text: 16px / weight 400 / `#615d59`
- Line-height: 2.0
- Item gap: 12px

### CTA Banner
- Background: `#0075de`
- Text: `#ffffff` / 24px / weight 700
- Sub-text: `rgba(255,255,255,0.8)` / 16px
- Button: `#ffffff` bg, `#0075de` text, 8px radius
- Padding: 48px
- Radius: 12px

### Logo Bar
- Background: transparent
- Logos: grayscale, opacity 0.5, hover opacity 1.0
- Height: 32px per logo
- Gap: 48px
- 横スクロール or 折り返し

### Progress Bar
- Track: `rgba(0,0,0,0.1)`, height 6px, radius 3px
- Fill: `#0075de`, radius 3px
- Label: 13px / weight 500 / `#615d59`

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Background: `#ffffff`
- Radius: 16px
- Shadow: `rgba(0,0,0,0.01) 0px 1px 3px, rgba(0,0,0,0.02) 0px 3px 7px, rgba(0,0,0,0.04) 0px 14px 28px`
- Header: border-bottom `1px solid rgba(0,0,0,0.1)`, padding 20px 24px
- Body: padding 24px
- Footer: border-top `1px solid rgba(0,0,0,0.1)`, padding 16px 24px, flex justify-end
- Close button: top-right, 24px, `#a39e98`, hover `rgba(0,0,0,0.95)`
- Max-width: 560px

### Floating CTA
- Position: fixed bottom-right, 24px margin
- Background: `#0075de`
- Text: `#ffffff`
- Radius: 9999px
- Shadow: `rgba(0,0,0,0.04) 0px 4px 18px, rgba(0,0,0,0.027) 0px 2px 8px, rgba(0,0,0,0.02) 0px 1px 3px`
- Padding: 14px 28px
- Font: 15px / weight 600
- Mobile: full-width, fixed bottom 0, radius 0

## 5. Layout Principles

### Spacing Scale
4px — 8px — 16px — 24px — 32px — 48px — 64px — 96px — 128px

### Grid
- Max width: 1200px
- Columns: 12
- Gutter: 24px

### Whitespace
- セクション間 80px-120px
- コンテンツが呼吸できる余白を最優先
- 密度より読みやすさ

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | `1px solid rgba(0,0,0,0.1)` | ボーダーのみ |
| Level 1 | Card Shadow | カード、コンテナ |
| Level 2 | Deep Shadow | モーダル、フィーチャー |

## 7. Do's and Don'ts

### Do
- 暖色のニュートラルカラーを使う（冷たいグレーを避ける）
- ボーダーは極細の半透明で
- 影は感じるが見えないレベルに抑える
- コンテンツを主役に。装飾は最小限

### Don't
- 純黒 `#000000` をテキストに使わない
- 濃い影や厚いボーダーを使わない
- アクセントカラーを2色以上にしない
- グラデーションを多用しない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、見出し 28px、padding 16px |
| Tablet | 768-1024px | 2列、見出し 36px |
| Desktop | > 1024px | 12列、見出し 48px |

## 9. Agent Prompt Guide

```
Background: #ffffff
Surface Alt: #f6f5f4
Accent: #0075de
Text: rgba(0,0,0,0.95)
Secondary: #615d59
Border: rgba(0,0,0,0.1)

Heading: Inter 700 (EN) + Noto Sans JP 700 (JP)
Body: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 8-12px
Max width: 1200px
```
