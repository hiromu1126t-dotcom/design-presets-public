# DESIGN.md — Warm Orange Automation

温かみのあるクリームキャンバスに鮮やかなオレンジアクセントを配した、親しみやすく効率的な自動化・プロダクティビティ系デザイン。ボーダーファーストの構造、3書体システム、圧縮されたディスプレイヘッドライン、ウォームニュートラルパレットが特徴。

## 1. Visual Theme & Atmosphere

クリーム色のキャンバス (`#fffefb`) は漂白されていない紙のよう — デジタル版の整理されたノートブック。ニアブラック (`#201515`) のテキストはわずかな赤褐色の温かみを持ち、メカニカルではなくヒューマンな雰囲気。オレンジ (`#ff4f00`) が唯一のビビッドなアクセントとして、CTA とアクティブインジケーターに控えめだが決定的に使用される。

**Key Characteristics:**
- ウォームクリームキャンバス (`#fffefb`) — 有機的、紙のような温かみ
- 赤みがかったニアブラック (`#201515`) — 呼吸するテキスト
- ディスプレイ書体による0.90ライン高さの圧縮ヘッドライン（英語）
- オレンジ (`#ff4f00`) が唯一のアクセント — 鮮やか、ウォーム、控えめ使用
- ウォームニュートラルパレット: ボーダー (`#c5c0b1`)、ミュート (`#939084`)、サーフェス (`#eceae3`)
- 8px ベーススペーシング、CTA に寛大なパディング (20px 24px)
- ボーダーファーストデザイン: ウォームグレーの `1px solid` ボーダーで構造を定義

## 2. Color Palette & Roles

### Primary
- **Warm Black** (`#201515`): プライマリテキスト、見出し、ダークボタン背景。温かみのあるニアブラック
- **Cream White** (`#fffefb`): ページ背景、カードサーフェス。純白ではなく黄味がかった温かみ
- **Off-White** (`#fffdf9`): セカンダリ背景サーフェス

### Brand Accent
- **Vivid Orange** (`#ff4f00`): プライマリCTAボタン、アクティブアンダーラインインジケーター

### Neutral Scale
- **Dark Charcoal** (`#36342e`): セカンダリテキスト、フッター。70%不透明度バリアントあり
- **Warm Gray** (`#939084`): ターシャリテキスト、ミュートラベル。グリーニッシュウォームアンダートーン
- **Sand** (`#c5c0b1`): プライマリボーダー、ホバー背景、区切り線。構造要素の骨格
- **Light Sand** (`#eceae3`): セカンダリボタン背景、ライトボーダー
- **Mid Warm** (`#b5b2aa`): 代替ボーダートーン

### Interactive
- **Orange CTA** (`#ff4f00`): プライマリアクションボタン、アクティブタブアンダーライン
- **Dark CTA** (`#201515`): セカンダリダークボタン、サンドホバー
- **Light CTA** (`#eceae3`): ターシャリ/ゴーストボタン、サンドホバー

### Shadows & Depth
- **Inset Underline** (`rgb(255, 79, 0) 0px -4px 0px 0px inset`): アクティブタブ — オレンジアンダーライン
- **Hover Underline** (`rgb(197, 192, 177) 0px -4px 0px 0px inset`): ホバータブ — サンドアンダーライン

## 3. Typography Rules

### Font Family
- **ディスプレイ見出し（英語）**: `"Bricolage Grotesque", sans-serif`
- **ディスプレイ見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文・UI（英語）**: `"Inter", Helvetica, Arial, sans-serif`
- **本文・UI（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **エディトリアル**: `"Shippori Mincho", "Noto Serif JP", Georgia, serif`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero XL | 80px (5rem) | 500 | 1.4 | normal | 0.02em | Bricolage Grotesque。最大インパクト |
| Display Hero | 56px (3.5rem) | 500 | 1.4 | 0-1.12px | 0.02em | Bricolage Grotesque |
| Display Hero SM | 40px (2.5rem) | 500 | 1.4 | normal | 0.02em | Bricolage Grotesque |
| Display Button | 24px (1.5rem) | 600 | 1.4 | 1px | 0.03em | Bricolage Grotesque。大CTA |
| Section Heading | 48px (3rem) | 500 | 1.4 | normal | 0.02em | Inter |
| Editorial Heading | 48px (3rem) | 250 | 1.5 | -1.92px | 0.02em | Shippori Mincho（英語のみ負トラッキング） |
| Editorial Sub | 40px (2.5rem) | 300 | 1.4 | -1.6px | 0.02em | Shippori Mincho（英語のみ負トラッキング） |
| Sub-heading LG | 36px (2.25rem) | 500 | 1.5 | -1px | 0.02em | Inter（英語のみ負トラッキング） |
| Sub-heading | 32px (2rem) | 400 | 1.5 | normal | 0.02em | Inter |
| Card Title | 24px (1.5rem) | 600 | 1.5 | -0.48px | 0.03em | Inter（英語のみ負トラッキング） |
| Body Large | 20px (1.25rem) | 400-500 | 1.5 | -0.2px | 0.03em | Inter（英語のみ負トラッキング） |
| Body Emphasis | 18px (1.125rem) | 600 | 1.5 | normal | 0.04em | Inter |
| Body | 16px (1rem) | 400-500 | 1.8 | -0.16px | 0.04em | Inter（英語のみ負トラッキング） |
| Body Semibold | 16px (1rem) | 600 | 1.5 | normal | 0.04em | Inter |
| Button | 16px (1rem) | 600 | 1.0 | normal | 0.04em | Inter |
| Button SM | 14px (0.875rem) | 600 | 1.0 | normal | 0.04em | Inter |
| Caption | 14px (0.875rem) | 500 | 1.5 | normal | 0.03em | Inter |
| Caption Upper | 14px (0.875rem) | 600 | 1.0 | 0.5px | 0.04em | `text-transform: uppercase` |
| Micro | 12px (0.75rem) | 600 | 1.5 | 0.5px | 0.04em | `text-transform: uppercase` |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は絶対に適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `Bricolage Grotesque` wght@400;500;600 + `Inter` wght@400;500;600 + `Shippori Mincho` wght@300;400 + `Noto Sans JP` wght@400;700
- 3書体システム: Bricolage Grotesque（ヒーロー）、Inter（UI）、Shippori Mincho（エディトリアル）
- 日本語見出しの行間は 1.4 以上を確保

## 4. Component Stylings

### Buttons

**Primary Orange**
- Background: `#ff4f00`
- Text: `#fffefb`
- Padding: 8px 16px
- Radius: 4px
- Border: `1px solid #ff4f00`

**Primary Dark**
- Background: `#201515`
- Text: `#fffefb`
- Padding: 20px 24px
- Radius: 8px
- Border: `1px solid #201515`
- Hover: 背景 `#c5c0b1`、テキスト `#201515`

**Light / Ghost**
- Background: `#eceae3`
- Text: `#36342e`
- Padding: 20px 24px
- Radius: 8px
- Border: `1px solid #c5c0b1`
- Hover: 背景 `#c5c0b1`、テキスト `#201515`

**Pill Button**
- Background: `#fffefb`
- Text: `#36342e`
- Padding: 0px 16px
- Radius: 20px
- Border: `1px solid #c5c0b1`

**Overlay Semi-transparent**
- Background: `rgba(45, 45, 46, 0.5)`
- Text: `#fffefb`
- Radius: 20px
- Hover: 完全不透明 `#2d2d2e`

**Tab / Navigation (Inset Shadow)**
- Background: transparent
- Text: `#201515`
- Padding: 12px 16px
- Shadow: `rgb(255, 79, 0) 0px -4px 0px 0px inset`（アクティブオレンジアンダーライン）
- Hover shadow: `rgb(197, 192, 177) 0px -4px 0px 0px inset`（サンドアンダーライン）

### Cards & Containers
- Background: `#fffefb`
- Border: `1px solid #c5c0b1`（ウォームサンド）
- Radius: 5px（標準）、8px（フィーチャード）
- シャドウなし — ボーダーで containment を定義
- Hover: サブトルなボーダー色強化

### Input Fields
- Background: `#fffefb`
- Text: `#201515`
- Border: `1px solid #c5c0b1`
- Radius: 5px
- Focus: ボーダー色 `#ff4f00`（オレンジ）に変更
- Placeholder: `#939084`

### Navigation
- クリーンな水平ナビ on クリーム背景
- Links: 16px weight 500、`#201515`
- CTA: オレンジボタン
- タブナビはインセットbox-shadowアンダーラインテクニック

### Header / Navigation
- Background: `rgba(255,254,251,0.85)`, `backdrop-filter: blur(12px)`
- Position: `fixed`, top 0, `z-index: 100`, height 64px
- Nav links: 14px weight 500, `#939084`, hover `#201515`
- CTA in nav: Primary Orange (4px radius)
- Border-bottom: `1px solid #c5c0b1`
- Mobile: ハンバーガーメニュー、640px 以下で切替

### Footer
- Background: `#201515`
- Text: `#fffefb`, リンク `#ff4f00` hover
- Layout: 4カラムグリッド → モバイル1カラム
- Bottom bar: `border-top: 1px solid #36342e`
- Padding: 48px 0

### Tabs

**Underline Variant**
- Border-bottom: `2px solid transparent`（非アクティブ）
- Active: `border-bottom: 2px solid #ff4f00`
- Text: 14px weight 500, `#939084`、active `#201515`

**Pill Variant**
- Active: background `#ff4f00`, text `#fffefb`
- Inactive: background `#eceae3`, text `#939084`
- Radius: 9999px
- Padding: 8px 16px

### Accordion / FAQ
- Container: `1px solid #c5c0b1`, radius 5px
- Question: 16px weight 600, `#201515`
- Answer: 16px weight 400, `#36342e`, line-height 1.8
- Chevron: `#939084`, 回転アニメーション
- Divider: `1px solid #c5c0b1`
- Padding: 16px 20px

### Table
- Header bg: `#eceae3`
- Header text: 13px weight 600 uppercase, `#939084`
- Row border: `1px solid #c5c0b1`
- Row hover: `rgba(255,79,0,0.04)`
- Cell padding: 12px 16px

### Pricing Table
- Card: `1px solid #c5c0b1`, radius 8px
- Recommended: `border: 2px solid #ff4f00`, バッジ `#ff4f00` bg + `#fffefb` text
- Price: 36px weight 700, `#201515`
- Feature list: checkmark `#ff4f00`, 16px weight 400
- CTA: フル幅 Primary Orange (4px radius)

### Testimonial Card
- Background: `#fffefb`
- Border: `1px solid #c5c0b1`, radius 5px
- Quote: 15px weight 400, `#201515`, line-height 1.8
- Author: 14px weight 600, `#201515`
- Avatar: 40px, `border-radius: 50%`

### Alert / Notice

**Info**
- Background: `rgba(255,79,0,0.1)`
- Border-left: `4px solid #ff4f00`
- Radius: 5px
- Text: 14px weight 500, `#201515`

**Success**
- Background: `rgba(0,180,80,0.1)`
- Border-left: `4px solid #00b450`

**Warning**
- Background: `rgba(255,180,0,0.1)`
- Border-left: `4px solid #ffb400`

### Step / Timeline
- Vertical line: `2px solid #c5c0b1`
- Circle: 32px, background `#ff4f00`, text `#fffefb`
- Step title: 18px weight 600, `#201515`
- Step body: 16px weight 400, `#36342e`

### Checklist
- Checkmark: `#ff4f00` icon
- Circle bg: `rgba(255,79,0,0.15)`, 24px
- Text: 16px weight 400, `#201515`, line-height 2.0

### CTA Banner
- Background: `#ff4f00`
- Heading: 24px weight 700, `#fffefb`
- Button: `#fffefb` bg, `#ff4f00` text, 8px radius
- Padding: 48px

### Logo Bar
- Filter: `grayscale(1)`, opacity `0.5` → hover `1.0`
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `#c5c0b1`, radius 3px
- Fill: `#ff4f00`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Card: `#fffefb` bg, radius 9px
- Border: `1px solid #c5c0b1`
- Max-width: 560px
- Padding: 32px

### Floating CTA
- Position: fixed, bottom-right (24px offset)
- Background: `#ff4f00`
- Text: `#fffefb`, 14px weight 600
- Radius: 9999px
- Padding: 12px 24px

## 5. Layout Principles

### Spacing Scale
1px — hairline
4px — micro
6px — tight
8px — base unit
10px — compact
12px — component
16px — standard
20px — comfortable
24px — component gap
32px — section inner
40px — medium
48px — section
56px — large
64px — section gap
72px — major
80px — hero

### Grid
- Max content width: 約1200px
- ヒーロー: センタード1カラム、大きなトップパディング
- フィーチャーセクション: 2-3カラムグリッド
- フル幅サンドボーダー区切り
- フッター: マルチカラムダーク背景 (`#201515`)

### Whitespace
- **温かい呼吸感**: セクション間に寛大な垂直スペーシング (64px-80px)
- **建築的圧縮**: ディスプレイヘッドラインは英語で0.90ライン高さ、周囲のオープンスペーシングとコントラスト
- **セクションリズム**: クリーム背景全体、セクション間はサンドボーダーで分離

### Border Radius Scale
- Tight (3px): 小さなインラインスパン
- Standard (4px): ボタン（オレンジCTA）、タグ
- Content (5px): カード、リンク、コンテナ
- Comfortable (8px): フィーチャードカード、大ボタン、タブ
- Social (14px): ソーシャルアイコンボタン
- Pill (20px): プレイボタン、大ピルボタン

## 6. Depth & Elevation

| Level | Treatment | 用途 |
|-------|-----------|------|
| Flat (Level 0) | シャドウなし | ページ背景、テキストブロック |
| Bordered (Level 1) | `1px solid #c5c0b1` | 標準カード、コンテナ、入力 |
| Strong Border (Level 1b) | `1px solid #36342e` | ダーク区切り、強調セクション |
| Active Tab (Level 2) | `rgb(255, 79, 0) 0px -4px 0px 0px inset` | アクティブタブアンダーライン |
| Hover Tab (Level 2b) | `rgb(197, 192, 177) 0px -4px 0px 0px inset` | ホバータブアンダーライン |
| Focus | `1px solid #ff4f00` outline | フォーカスリング |

**ボーダーファーストアプローチ。** 従来のシャドウ系エレベーションは意図的に回避。構造はほぼ完全にボーダーで定義 — ウォームサンド (`#c5c0b1`) で標準、ダークチャコール (`#36342e`) で強調。

## 7. Do's and Don'ts

### Do
- ディスプレイ書体はヒーロースケール (40px+) のヘッドラインのみ使用
- すべての機能的UIにInterを使用
- 背景はウォームクリーム (`#fffefb`)、純白は使わない
- テキストは `#201515`、純黒は使わない — 赤みがかった温かみが重要
- オレンジ (`#ff4f00`) はプライマリCTAとアクティブインジケーターに限定
- サンド (`#c5c0b1`) ボーダーをシャドウの代わりに主要構造要素として
- 大CTAボタンに寛大なパディング (20px 24px)
- タブナビにインセットbox-shadowアンダーライン
- 大文字ラベルに 0.5px letter-spacing

### Don't
- ディスプレイ書体を本文やUI要素に使わない
- 純白 (`#ffffff`) や純黒 (`#000000`) を使わない — パレットはウォームシフト
- カードにbox-shadowエレベーションを適用しない — ボーダーを使う
- オレンジをUI全体に散らさない — CTA とアクティブ状態のみ
- 大CTAボタンにタイトなパディングを使わない
- ウォームニュートラルを無視しない — ボーダーは `#c5c0b1`、グレーではない
- 日本語テキストに負のレタースペーシングを適用しない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | <640px | 1カラム、縮小ヒーロー |
| Tablet | 640-991px | 2カラムグリッド |
| Desktop | 991-1280px | フルレイアウト |
| Large Desktop | >1280px | センタリング、寛大なマージン |

- ヒーロー: 80px → 40-56px にスケール
- セクションスペーシング: 64-80px → 40-48px
- カード: 3カラム → 2カラム → 1カラム
- タッチターゲット最小 44px × 44px
- 大CTAボタン: 20px 24px パディング維持

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Primary CTA: #ff4f00
Background: #fffefb
Heading text: #201515
Body text: #36342e
Border: #c5c0b1
Secondary surface: #eceae3
Muted text: #939084
Footer bg: #201515

Display font: Bricolage Grotesque 500 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)
Serif: Shippori Mincho 300

Radius: 4-5px (buttons/cards) / 8px (featured) / 20px (pills)
Max width: 1200px
Section gap: 64-80px
```
