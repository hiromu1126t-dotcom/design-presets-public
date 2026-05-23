# DESIGN.md — Bold Impact

大胆でエネルギッシュなデザイン。太いフォント、コントラストの強い配色、大きなタイポグラフィでインパクトを出す。プロダクト・サービスの力強さを表現するLP向き。

## 1. Visual Theme & Atmosphere

白と黒のハイコントラストを基盤に、ビビッドなアクセントカラーが爆発的なエネルギーを加える。見出しは極太で画面を支配し、写真やイラストは全幅で展開。ミニマルだが力強い、都市的なエネルギー。

**Key Characteristics:**
- 極太見出し（weight 800）+ タイトな行間
- 白黒のハイコントラスト
- ビビッドな単色アクセント（選択可能）
- フルブリード画像・セクション
- コンパクトなレタースペーシング

## 2. Color Palette & Roles

### Primary
- **Pure Black** (`#000000`): ヒーロー背景、見出し（ライトモード時）
- **Near White** (`#fafafa`): ページ背景
- **Pure White** (`#ffffff`): ダークセクションのテキスト、カード面

### Accent（以下からプロジェクトに合わせて1色選択）
- **Electric Green** (`#1db954`): テック、音楽、エネルギー系
- **Hot Coral** (`#ff385c`): 旅行、ライフスタイル、マーケットプレイス系
- **Vivid Blue** (`#0071e3`): テクノロジー、プロダクト系
- **Neon Orange** (`#ff6b35`): スタートアップ、クリエイティブ系

### Text
- **Primary Dark** (`#1d1d1f`): ライトセクションの見出し・本文
- **Secondary** (`rgba(0,0,0,0.56)`): 説明文、キャプション
- **Tertiary** (`rgba(0,0,0,0.48)`): プレースホルダー

### Surface
- **Light Gray** (`#f5f5f7`): セクション背景の切り替え
- **Dark Surface** (`#161617`): ダークセクション
- **Card** (`#ffffff`): カード背景

### Border & Shadow
- **Border Light** (`rgba(0,0,0,0.08)`): ライトモードのボーダー
- **Shadow** (`0 4px 12px rgba(0,0,0,0.08)`): 標準シャドウ

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", sans-serif`

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 56px (3.5rem) | 800 | 1.2 | -1.5px | 0.01em | 最大インパクト |
| Display Large | 48px (3rem) | 800 | 1.3 | -1.0px | 0.01em | サブヒーロー |
| Section Heading | 36px (2.25rem) | 700 | 1.4 | -0.5px | 0.02em | セクション |
| Sub-heading | 24px (1.5rem) | 700 | 1.5 | -0.24px | 0.02em | カード見出し |
| Body Large | 20px (1.25rem) | 400 | 1.7 | normal | 0.04em | リード文 |
| Body | 16px (1rem) | 400 | 1.75 | normal | 0.04em | 本文 |
| Button | 16px (1rem) | 600 | 1.0 | 0.02em | 0.06em | ボタン |
| Caption | 14px (0.875rem) | 400 | 1.6 | normal | 0.02em | 注釈 |
| Label Uppercase | 12px (0.75rem) | 700 | 1.0 | 0.1em | 0.1em | ラベル、`text-transform: uppercase` |

### Japanese Typography Notes
- 日本語見出しは weight 900 を使わない（700で十分太い）
- 英語見出しの負の letter-spacing は日本語には適用しない
- 日本語本文は 16px 以上
- 行間は英語より広め（1.75-1.8）

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: アクセントカラー（選択色）
- Text: `#ffffff`
- Padding: 16px 32px
- Radius: 9999px（pill shape）
- Font: 16px / weight 600
- Hover: 明度 -10%
- `text-transform: none`（日本語ボタンではuppercaseしない）

**Secondary**
- Background: `#1d1d1f`
- Text: `#ffffff`
- Padding: 16px 32px
- Radius: 9999px

**Ghost**
- Background: transparent
- Text: `#1d1d1f`
- Border: `2px solid #1d1d1f`
- Padding: 14px 30px
- Radius: 9999px

### Cards
- Background: `#ffffff`
- Border: none
- Radius: 16px
- Shadow: `0 4px 12px rgba(0,0,0,0.08)`
- Padding: 32px

### Sections
- ダークセクション: `#000000` 背景、`#ffffff` テキスト
- ライトセクション: `#fafafa` or `#f5f5f7` 背景
- セクション交互配置でリズムを作る

### Header / Navigation
- Background: `rgba(250,250,250,0.85)`
- Height: 64px
- Position: `fixed`, `top: 0`, `z-index: 100`
- Backdrop: `backdrop-filter: blur(12px)`
- Border bottom: `1px solid rgba(0,0,0,0.08)`
- Logo: 18px / weight 700 / `#1d1d1f`
- Nav links: 14px / weight 500 / `rgba(0,0,0,0.56)`
- Nav link hover: `#1d1d1f`
- Mobile: ハンバーガーメニュー（3本線、24px）

### Footer
- Background: `#000000`
- Padding: 64px 0 32px
- Text: `rgba(255,255,255,0.56)`
- Link hover: アクセントカラー（選択色）
- 4列グリッド → モバイルで1列
- Bottom bar: border-top `1px solid rgba(255,255,255,0.1)`, padding 24px 0, font-size 13px

### Tabs
**Underline Tabs**
- Border bottom: 2px solid `rgba(0,0,0,0.08)`
- Active tab: border-bottom 2px solid アクセントカラー, color `#1d1d1f`
- Inactive: color `rgba(0,0,0,0.56)`, no border
- Font: 14px / weight 500
- Padding: 12px 20px
- Gap: 0（隣接配置）

**Pill Tabs**
- Background (inactive): `#f5f5f7`
- Background (active): アクセントカラー（選択色）
- Text (active): `#ffffff`
- Radius: 9999px
- Padding: 8px 20px
- Font: 14px / weight 500

### Accordion / FAQ
- Container border: `1px solid rgba(0,0,0,0.08)`
- Container radius: 16px
- Item border-bottom: `1px solid rgba(0,0,0,0.08)`
- Question: 16px / weight 600 / `#1d1d1f`
- Question padding: 20px 24px
- Answer: 16px / weight 400 / `rgba(0,0,0,0.56)`
- Answer padding: 0 24px 20px
- Toggle icon: chevron, 20px, `rgba(0,0,0,0.48)`, rotate 180deg on open
- Hover: background `#f5f5f7`

### Table
- Header background: `#f5f5f7`
- Header text: `#1d1d1f` / 13px / weight 600 / uppercase / letter-spacing 0.05em
- Header padding: 12px 16px
- Row border-bottom: `1px solid rgba(0,0,0,0.08)`
- Row padding: 14px 16px
- Row hover: `#f5f5f7`
- Alternate rows: `#fafafa` (optional)
- Font: 14px / weight 400

### Pricing Table
- Card background: `#ffffff`
- Card border: none
- Card radius: 16px
- Recommended card: border `2px solid` アクセントカラー, optional badge
- Plan name: 20px / weight 600
- Price: 36px / weight 700 / `#1d1d1f`
- Price period: 14px / weight 400 / `rgba(0,0,0,0.56)`
- Feature list: 14px, checkmark icon アクセントカラー, line-height 2.0
- CTA: full-width Primary CTA style（pill shape）

### Testimonial Card
- Background: `#ffffff`
- Border: none
- Radius: 16px
- Padding: 24px
- Shadow: `0 4px 12px rgba(0,0,0,0.08)`
- Quote text: 15px / weight 400 / `#1d1d1f` / italic style optional
- Author name: 14px / weight 600 / `#1d1d1f`
- Author role: 13px / weight 400 / `rgba(0,0,0,0.56)`
- Avatar: 40px circle, background `#f5f5f7`

### Alert / Notice
**Info**
- Background: `rgba(0,113,227,0.1)`（Vivid Blue base）
- Border-left: 4px solid アクセントカラー
- Text: `#1d1d1f`
- Radius: 16px
- Padding: 16px 20px

**Success**
- Background: `rgba(29,185,84,0.1)`
- Border-left: 4px solid `#1db954`

**Warning**
- Background: rgba(245,158,11,0.1)
- Border-left: 4px solid #f59e0b

### Step / Timeline
- Line: 2px solid `rgba(0,0,0,0.08)`, vertical
- Step circle: 32px, background アクセントカラー, text `#ffffff`, font 14px weight 600
- Step title: 18px / weight 600 / `#1d1d1f`
- Step description: 14px / weight 400 / `rgba(0,0,0,0.56)`
- Connector line position: left 15px (center of circle)

### Checklist
- Icon: ✓ checkmark, 16px, color アクセントカラー
- Icon background: アクセントカラー at 15% opacity, 24px circle
- Text: 16px / weight 400 / `#1d1d1f`
- Line-height: 2.0
- Item gap: 12px

### CTA Banner
- Background: アクセントカラー
- Text: `#ffffff` / 24px / weight 700
- Sub-text: `rgba(255,255,255,0.8)` / 16px
- Button: `#ffffff` bg, アクセントカラー text, 9999px radius
- Padding: 48px
- Radius: 16px

### Logo Bar
- Background: transparent
- Logos: grayscale, opacity 0.5, hover opacity 1.0
- Height: 32px per logo
- Gap: 48px
- 横スクロール or 折り返し

### Progress Bar
- Track: `rgba(0,0,0,0.08)`, height 6px, radius 3px
- Fill: アクセントカラー, radius 3px
- Label: 13px / weight 500 / `rgba(0,0,0,0.56)`

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Background: `#ffffff`
- Radius: 20px
- Shadow: `0 16px 48px rgba(0,0,0,0.16)`
- Header: border-bottom `1px solid rgba(0,0,0,0.08)`, padding 20px 24px
- Body: padding 24px
- Footer: border-top `1px solid rgba(0,0,0,0.08)`, padding 16px 24px, flex justify-end
- Close button: top-right, 24px, `rgba(0,0,0,0.48)`, hover `#1d1d1f`
- Max-width: 560px

### Floating CTA
- Position: fixed bottom-right, 24px margin
- Background: アクセントカラー
- Text: `#ffffff`
- Radius: 9999px
- Shadow: `0 8px 24px rgba(0,0,0,0.12)`
- Padding: 14px 28px
- Font: 15px / weight 600
- Mobile: full-width, fixed bottom 0, radius 0

## 5. Layout Principles

### Spacing Scale
4px — 8px — 16px — 24px — 32px — 48px — 80px — 120px — 160px

### Grid
- Max width: 1280px
- Columns: 12
- Gutter: 24px

### Whitespace
- ヒーローセクションは画面高さの 80-100vh
- セクション間 120px-160px（大胆な余白）
- テキストブロックの最大幅 720px（読みやすさ確保）

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | フラット |
| Level 1 | `0 4px 12px rgba(0,0,0,0.08)` | カード |
| Level 2 | `0 8px 24px rgba(0,0,0,0.12)` | ホバー |
| Level 3 | `0 16px 48px rgba(0,0,0,0.16)` | モーダル |

## 7. Do's and Don'ts

### Do
- 見出しは大きく太く、画面を支配させる
- 白黒のコントラストを活かす（ダーク/ライトセクション交互）
- pill shape のボタンで行動を促す
- フルブリードの画像・セクションでインパクト
- アクセントカラーは1色に絞る

### Don't
- 中途半端なフォントウェイト（500）を見出しに使わない
- 淡い色のCTAを作らない（コントラストを保つ）
- 小さな見出しを使わない（最小でも 24px）
- グレーの背景にグレーのテキストなど低コントラストを避ける

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、見出し 32px、ヒーロー 60vh |
| Tablet | 768-1024px | 2列、見出し 40px |
| Desktop | > 1024px | 12列、見出し 56px、ヒーロー 80-100vh |

- ボタンはモバイルで full-width
- タッチターゲット 48px × 48px

## 9. Agent Prompt Guide

```
Background Light: #fafafa
Background Dark: #000000
Text Dark: #1d1d1f
Text Light: #ffffff
Accent: [選択色]
Surface: #f5f5f7

Heading: Inter 800 (EN) + Noto Sans JP 700 (JP)
Body: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 9999px (buttons) / 16px (cards)
Max width: 1280px
Section gap: 120-160px
```
