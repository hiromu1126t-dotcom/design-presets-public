# DESIGN.md — Fintech Premium

高級感と信頼感を両立するフィンテック・金融系デザイン。紫を基調に、軽やかなフォントウェイトと青みがかったシャドウで上品な浮遊感を演出する。

## 1. Visual Theme & Atmosphere

白いキャンバスにディープネイビーの見出しとリッチなバイオレットのアクセントを配したプレミアムなデザイン。見出しはウェイト300の軽やかさで「叫ばない権威感」を表現する。影は青みがかった多層シャドウで、要素が夜空に浮かぶような深みを持つ。

**Key Characteristics:**
- 見出しウェイト300 — 軽やかさを高級感として使う
- 青みがかった多層シャドウ — ブランドカラーと連動した影
- ディープネイビーの見出し（黒ではない）
- 控えめな角丸（4px-8px）
- 余白を贅沢に使い、情報密度を下げる

## 2. Color Palette & Roles

### Primary
- **Brand Violet** (`#533afd`): CTA背景、リンク、インタラクティブ要素のアクセント
- **Deep Navy** (`#061b31`): 見出し色。黒ではなくダークブルーで温かみと深みを出す
- **Pure White** (`#ffffff`): ページ背景、カード面

### Dark & Emphasis
- **Brand Dark** (`#1c1e54`): ダークセクション背景、フッター
- **Dark Navy** (`#0d253d`): 最も深いニュートラルカラー

### Accent
- **Ruby** (`#ea2261`): アイコン、注意喚起、アクセント
- **Magenta** (`#f96bee`): グラデーション装飾、ハイライト

### Interactive
- **Violet Hover** (`#4434d4`): ホバー時の暗めバイオレット
- **Violet Light** (`#b9b9f9`): サブデュードなホバー背景

### Neutral
- **Label** (`#273951`): フォームラベル、二次見出し
- **Body Text** (`#64748d`): 本文、説明文、キャプション
- **Success** (`#15be53`): ステータス、成功表示

### Border & Surface
- **Border Default** (`#e5edf5`): カード、区切り線
- **Border Active** (`#b9b9f9`): アクティブ状態のボーダー

### Shadow
- **Shadow Primary** (`rgba(50,50,93,0.25)`): 青みがかった主シャドウ
- **Shadow Secondary** (`rgba(0,0,0,0.1)`): 深度補強用の二次シャドウ
- **Shadow Ambient** (`rgba(23,23,23,0.08)`): 微細なアンビエントシャドウ

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード・数値**: `"Source Code Pro", "SF Mono", monospace`
- font-family 指定順: 英語フォント → 日本語フォント（英数字に英語フォントを適用）

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 48px (3rem) | 300 | 1.4 | -0.96px | 0.02em | 最大見出し |
| Display Large | 40px (2.5rem) | 300 | 1.5 | -0.64px | 0.02em | セカンダリ見出し |
| Section Heading | 32px (2rem) | 400 | 1.5 | -0.32px | 0.02em | セクション見出し |
| Sub-heading | 24px (1.5rem) | 500 | 1.6 | -0.24px | 0.02em | カード見出し |
| Body Large | 18px (1.125rem) | 400 | 1.8 | normal | 0.04em | リード文 |
| Body | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 本文 |
| Button | 16px (1rem) | 500 | 1.0 | normal | 0.04em | ボタンラベル |
| Caption | 14px (0.875rem) | 400 | 1.7 | normal | 0.02em | 注釈、メタ情報 |
| Small | 13px (0.8125rem) | 400 | 1.7 | normal | 0.02em | 最小テキスト |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 15px（モバイル）/ 16px（デスクトップ）
- `font-display: swap` を必ず指定
- Google Fonts: `Inter` wght@300;400;500 + `Noto Sans JP` wght@400;700

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#533afd`
- Text: `#ffffff`
- Padding: 12px 24px
- Radius: 6px
- Font: 16px / weight 500
- Hover: `#4434d4`
- Shadow: `0 4px 6px rgba(50,50,93,0.11), 0 1px 3px rgba(0,0,0,0.08)`

**Secondary / Outlined**
- Background: transparent
- Text: `#533afd`
- Border: `1px solid #b9b9f9`
- Padding: 12px 24px
- Radius: 6px
- Hover: `rgba(83,58,253,0.05)` 背景

**Ghost**
- Background: transparent
- Text: `#64748d`
- Padding: 12px 24px
- Hover: `#f5f7fa` 背景

### Cards
- Background: `#ffffff`
- Border: `1px solid #e5edf5`
- Radius: 8px
- Shadow: `0 7px 14px rgba(50,50,93,0.1), 0 3px 6px rgba(0,0,0,0.07)`
- Padding: 32px
- Hover: shadow を 1.5 倍に強める

### Input Fields
- Border: `1px solid #e5edf5`
- Radius: 6px
- Padding: 12px 16px
- Focus: border `#533afd`, shadow `0 0 0 3px rgba(83,58,253,0.15)`
- Label: 14px / weight 500 / `#273951`

### Header / Navigation
- Background: `rgba(255,255,255,0.85)`
- Height: 64px
- Position: `fixed`, `top: 0`, `z-index: 100`
- Backdrop: `backdrop-filter: blur(12px)`
- Border bottom: `1px solid #e5edf5`
- Logo: 18px / weight 700 / `#061b31`
- Nav links: 14px / weight 500 / `#64748d`
- Nav link hover: `#061b31`
- Mobile: ハンバーガーメニュー（3本線、24px）

### Footer
- Background: `#0d253d`
- Padding: 64px 0 32px
- Text: `#64748d`
- Link hover: `#533afd`
- 4列グリッド → モバイルで1列
- Bottom bar: border-top `1px solid rgba(255,255,255,0.1)`, padding 24px 0, font-size 13px

### Tabs
**Underline Tabs**
- Border bottom: 2px solid `#e5edf5`
- Active tab: border-bottom 2px solid `#533afd`, color `#061b31`
- Inactive: color `#64748d`, no border
- Font: 14px / weight 500
- Padding: 12px 20px
- Gap: 0（隣接配置）

**Pill Tabs**
- Background (inactive): `#f5f7fa`
- Background (active): `#533afd`
- Text (active): `#ffffff`
- Radius: 9999px
- Padding: 8px 20px
- Font: 14px / weight 500

### Accordion / FAQ
- Container border: `1px solid #e5edf5`
- Container radius: 8px
- Item border-bottom: `1px solid #e5edf5`
- Question: 16px / weight 600 / `#061b31`
- Question padding: 20px 24px
- Answer: 16px / weight 400 / `#64748d`
- Answer padding: 0 24px 20px
- Toggle icon: chevron, 20px, `#64748d`, rotate 180deg on open
- Hover: background `#f5f7fa`

### Table
- Header background: `#f5f7fa`
- Header text: `#061b31` / 13px / weight 600 / uppercase / letter-spacing 0.05em
- Header padding: 12px 16px
- Row border-bottom: `1px solid #e5edf5`
- Row padding: 14px 16px
- Row hover: `#f5f7fa`
- Alternate rows: `#fafbfd` (optional)
- Font: 14px / weight 400

### Pricing Table
- Card background: `#ffffff`
- Card border: `1px solid #e5edf5`
- Card radius: 8px
- Recommended card: border `2px solid #533afd`, optional badge
- Plan name: 20px / weight 600
- Price: 36px / weight 700 / `#061b31`
- Price period: 14px / weight 400 / `#64748d`
- Feature list: 14px, checkmark icon `#533afd`, line-height 2.0
- CTA: full-width Primary CTA style

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid #e5edf5`
- Radius: 8px
- Padding: 24px
- Quote text: 15px / weight 400 / `#64748d` / italic style optional
- Author name: 14px / weight 600 / `#061b31`
- Author role: 13px / weight 400 / `#64748d`
- Avatar: 40px circle, background `#b9b9f9`

### Alert / Notice
**Info**
- Background: `rgba(83,58,253,0.1)`
- Border-left: 4px solid `#533afd`
- Text: `#64748d`
- Radius: 6px
- Padding: 16px 20px

**Success**
- Background: `rgba(21,190,83,0.1)`
- Border-left: 4px solid `#15be53`

**Warning**
- Background: rgba(245,158,11,0.1)
- Border-left: 4px solid #f59e0b

### Step / Timeline
- Line: 2px solid `#e5edf5`, vertical
- Step circle: 32px, background `#533afd`, text `#ffffff`, font 14px weight 600
- Step title: 18px / weight 600 / `#061b31`
- Step description: 14px / weight 400 / `#64748d`
- Connector line position: left 15px (center of circle)

### Checklist
- Icon: ✓ checkmark, 16px, color `#533afd`
- Icon background: `rgba(83,58,253,0.15)`, 24px circle
- Text: 16px / weight 400 / `#64748d`
- Line-height: 2.0
- Item gap: 12px

### CTA Banner
- Background: `#533afd`
- Text: `#ffffff` / 24px / weight 700
- Sub-text: `rgba(255,255,255,0.8)` / 16px
- Button: `#ffffff` bg, `#533afd` text, 6px radius
- Padding: 48px
- Radius: 8px

### Logo Bar
- Background: transparent
- Logos: grayscale, opacity 0.5, hover opacity 1.0
- Height: 32px per logo
- Gap: 48px
- 横スクロール or 折り返し

### Progress Bar
- Track: `#e5edf5`, height 6px, radius 3px
- Fill: `#533afd`, radius 3px
- Label: 13px / weight 500 / `#64748d`

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Background: `#ffffff`
- Radius: 12px
- Shadow: `0 15px 35px rgba(50,50,93,0.1), 0 5px 15px rgba(0,0,0,0.07)`
- Header: border-bottom `1px solid #e5edf5`, padding 20px 24px
- Body: padding 24px
- Footer: border-top `1px solid #e5edf5`, padding 16px 24px, flex justify-end
- Close button: top-right, 24px, `#64748d`, hover `#061b31`
- Max-width: 560px

### Floating CTA
- Position: fixed bottom-right, 24px margin
- Background: `#533afd`
- Text: `#ffffff`
- Radius: 9999px
- Shadow: `0 7px 14px rgba(50,50,93,0.1), 0 3px 6px rgba(0,0,0,0.07)`
- Padding: 14px 28px
- Font: 15px / weight 600
- Mobile: full-width, fixed bottom 0, radius 0

## 5. Layout Principles

### Spacing Scale
4px — micro gap
8px — tight element spacing
16px — standard padding
24px — component gap
32px — section inner padding
48px — medium section gap
64px — large section gap
96px — hero section padding
128px — major section separation

### Grid
- Max width: 1200px
- Columns: 12
- Gutter: 24px
- Margin (mobile): 20px
- Margin (desktop): auto center

### Whitespace
- セクション間は 96px-128px の十分な余白を取る
- カード間は 24px
- テキストブロック間は 16px-24px

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | フラットな要素 |
| Level 1 | `0 2px 4px rgba(50,50,93,0.1), 0 1px 2px rgba(0,0,0,0.06)` | カード、入力 |
| Level 2 | `0 7px 14px rgba(50,50,93,0.1), 0 3px 6px rgba(0,0,0,0.07)` | ホバーカード、ドロップダウン |
| Level 3 | `0 15px 35px rgba(50,50,93,0.1), 0 5px 15px rgba(0,0,0,0.07)` | モーダル、ポップオーバー |

## 7. Do's and Don'ts

### Do
- 余白を贅沢に使う。密度より呼吸感を優先
- 見出しは軽いウェイト（300-400）で上品に
- シャドウは青みがかったトーンで統一
- 数値・金額表示には等幅数字（tabular numerals）を使用

### Don't
- 見出しに weight 700 以上を使わない
- border-radius を 12px 以上にしない（pill shape は避ける）
- 純黒 `#000000` をテキストに使わない（Deep Navy を使う）
- グラデーション背景を多用しない（アクセント程度に留める）

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列レイアウト、見出し 32px、padding 20px |
| Tablet | 768-1024px | 2列グリッド、見出し 40px |
| Desktop | > 1024px | 12列グリッド、見出し 48px、max-width 1200px |

- モバイルでは見出しサイズを デスクトップの 0.67 倍
- タッチターゲット最小 44px × 44px
- カードは横スクロールではなく縦積みに変更

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Primary: #533afd
Navy: #061b31
Background: #ffffff
Body text: #64748d
Border: #e5edf5
Shadow: rgba(50,50,93,0.25)

Heading font: Inter 300 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 6-8px
Max width: 1200px
Section gap: 96-128px
```
