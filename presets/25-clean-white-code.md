# DESIGN.md — Clean White Code

ボールドなディスプレイフォントと全面ピル型ジオメトリ、オレンジレッドのヒーローグラデーションが弾けるデベロッパーコミュニティ風デザイン。コードとクリエイティビティが同居する遊び心と力強さ。

## 1. Visual Theme & Atmosphere

鮮やかなオレンジレッド〜マゼンタのグラデーションヒーローが爆発的なエネルギーを放ち、ページ本体はクリーンな白キャンバスでコードスニペットやギャラリーが並ぶ。ディスプレイフォントはヘビーウェイト700で巨大サイズ（最大128px）、すべてのインタラクティブ要素が9999pxのピル型。ドット下線リンクやグリーンステータスバッジなど、デベロッパーフレンドリーなディテールが満載。

**Key Characteristics:**
- オレンジレッド〜マゼンタのグラデーションヒーロー（`#ea2804` アンカー）
- 巨大ディスプレイ（128px）ヘビーウェイト700
- 全面ピル型ジオメトリ: 9999px
- ハイコントラストの黒（`#202020`）と白
- ドット下線リンク（`#bbbbbb`）
- グリーンステータスバッジ（`#2b9a66`）
- コード用 JetBrains Mono

## 2. Color Palette & Roles

### Primary
- **Dark** (`#202020`): プライマリテキスト、ダークサーフェス — 純黒よりやや温かい
- **Vivid Red** (`#ea2804`): コアブランドカラー、ヒーローグラデーション、アクセントボーダー
- **Secondary Red** (`#dd4425`): ボタンボーダー、リンクホバー

### Secondary & Accent
- **Status Green** (`#2b9a66`): ステータスバッジ、稼働表示
- **Code Dark** (`#24292e`): コードブロック背景

### Surface & Background
- **Pure White** (`#ffffff`): ページ本体背景
- **Near White** (`#fcfcfc`): ダークサーフェス上のボタンテキスト
- **Hero Gradient**: オレンジ → レッド → マゼンタ → ホットピンクのドラマチックグラデーション

### Neutrals & Text
- **Medium Gray** (`#646464`): セカンダリ本文
- **Warm Gray** (`#4e4e4e`): 強調セカンダリテキスト
- **Mid Silver** (`#8d8d8d`): 三次テキスト
- **Light Silver** (`#bbbbbb`): ドット下線装飾、ミュートメタデータ
- **Pure Black** (`#000000`): 最大強調ボーダー

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Space Grotesk", ui-sans-serif, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Mega | 128px (8rem) | 700 | 1.4 | normal | 0.02em | マニフェストセクション |
| Display Hero | 72px (4.5rem) | 700 | 1.4 | -1.8px | 0.02em | ヒーロー見出し |
| Section Heading | 48px (3rem) | 700 | 1.4 | normal | 0.02em | セクションタイトル |
| Sub-heading | 30px (1.88rem) | 600 | 1.5 | normal | 0.02em | カード見出し |
| Sub-heading Sans | 38.4px (2.4rem) | 400 | 1.4 | normal | 0.02em | ラージ本文見出し |
| Feature Title | 18px (1.13rem) | 600 | 1.8 | normal | 0.04em | 小セクションタイトル |
| Body Large | 20px (1.25rem) | 400 | 1.7 | normal | 0.04em | 導入パラグラフ |
| Body / Button | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 本文、ボタン |
| Caption | 14px (0.88rem) | 400 | 1.7 | normal | 0.02em | メタデータ |
| Small / Tag | 12px (0.75rem) | 400 | 1.7 | normal | 0.02em | タグ（lowercase transform） |
| Code | 14px (0.88rem) | 400 | 1.7 | normal | — | コードスニペット |
| Code Small | 11px (0.69rem) | 400 | 1.7 | normal | — | 極小コード |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `Space Grotesk` wght@400;600;700 + `Inter` wght@400;600 + `Noto Sans JP` wght@400;700 + `JetBrains Mono` wght@400
- ディスプレイは600-700、本文は400-600

## 4. Component Stylings

### Buttons

**Dark Solid**
- Background: `#202020`
- Text: `#fcfcfc`
- Padding: 10px 24px
- Outline: `#202020` 4px solid
- Radius: 9999px

**White Outlined**
- Background: `#ffffff`
- Text: `#202020`
- Border: `1px solid #202020`
- Padding: 10px 24px
- Radius: 9999px

**Transparent Glass**
- Background: `rgba(255, 255, 255, 0.1)`
- Text: `#202020`
- Padding: 6px 28px
- Outline: `#bbbbbb` 1px solid
- Radius: 9999px

### Cards & Containers
- Background: `#ffffff` またはサブトルグレー
- Border: `1px solid #202020`（目立つ封じ込め）
- Radius: 9999px（バッジ、ラベル、画像）
- Shadow: 最小限
- Accent border: `1px solid #ea2804`（ハイライトアイテム）
- Padding: 24-32px

### Dotted Underline Links
- `text-decoration: underline dotted #bbbbbb`
- デベロッパーノート風の独特なスタイル

### Status Badges
- Background: `#2b9a66`
- Text: `#ffffff`
- Radius: 9999px
- Font: 14px

### Input Fields
- Background: `rgba(255, 255, 255, 0.1)`
- Border: transparent + outline
- Radius: 9999px
- Padding: 6px 28px

### Header / Navigation
- Background: `rgba(255, 255, 255, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Nav links: 14px weight 500, `#646464`, hover `#202020`
- CTA button: Dark Solid pill
- Mobile: hamburger menu icon `#202020`

### Footer
- Background: `#202020`
- Text: `#fcfcfc`, secondary `#bbbbbb`
- Layout: 4-column grid → 1-column mobile
- Bottom bar: `border-top: 1px solid #646464`
- Padding: 48px 32px

### Tabs

**Underline Variant**
- Inactive: 14px weight 500, `#646464`, no border
- Active: `#202020`, `border-bottom: 2px solid #ea2804`
- Hover: `#202020`

**Pill Variant**
- Inactive: `rgba(255, 255, 255, 0.1)` bg, `#646464` text, radius 9999px
- Active: `#ea2804` bg, `#fcfcfc` text, radius 9999px

### Accordion / FAQ
- Container: `1px solid #202020`, radius 9999px, padding 24px
- Question: 16px weight 600, `#202020`
- Answer: 16px weight 400, `#646464`, line-height 1.8
- Chevron: `#bbbbbb`, rotate 180deg on open
- Divider: `1px solid #bbbbbb`

### Table
- Header bg: `#fcfcfc`
- Header text: 13px weight 600, `#646464`, uppercase
- Row border: `1px solid #bbbbbb`
- Row hover: `rgba(234, 40, 4, 0.04)`
- Cell text: 16px weight 400, `#202020`

### Pricing Table
- Card: `#ffffff` bg, `1px solid #202020`, radius 9999px, padding 32px
- Recommended: `1px solid #ea2804` + badge `#ea2804` bg `#fcfcfc` text radius 9999px
- Price: 36px weight 700, `#202020`
- Feature list: 16px weight 400, `#646464`, checkmark `#2b9a66`
- CTA: full-width Dark Solid pill

### Testimonial Card
- Card: `#ffffff` bg, `1px solid #202020`, radius 9999px, padding 24px
- Quote: 15px weight 400, `#646464`, line-height 1.8
- Author: 14px weight 600, `#202020`
- Avatar: 40px circle (radius 9999px), `1px solid #bbbbbb`

### Alert / Notice

**Info**
- Background: `rgba(32, 32, 32, 0.1)`
- Border-left: `4px solid #202020`
- Radius: 9999px
- Text: 16px weight 400, `#202020`

**Success**
- Background: `rgba(43, 154, 102, 0.1)`
- Border-left: `4px solid #2b9a66`
- Radius: 9999px

**Warning**
- Background: `rgba(234, 40, 4, 0.1)`
- Border-left: `4px solid #ea2804`
- Radius: 9999px

### Step / Timeline
- Vertical line: 2px solid `#bbbbbb`
- Circle: 32px, `#ea2804` bg, `#fcfcfc` text, radius 9999px
- Step title: 18px weight 600, `#202020`
- Step description: 16px weight 400, `#646464`

### Checklist
- Checkmark icon: `#ea2804`
- Icon circle: 24px, `rgba(234, 40, 4, 0.15)` bg, radius 9999px
- Text: 16px weight 400, `#202020`, line-height 2.0

### CTA Banner
- Background: `#ea2804`
- Heading: 24px weight 700, `#fcfcfc`
- Button: `#ffffff` bg, `#ea2804` text, radius 9999px, padding 10px 24px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Container: no border, center-aligned

### Progress Bar
- Track: 6px height, `1px solid #bbbbbb` bg, radius 9999px
- Fill: `#ea2804`, radius 9999px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#ffffff` bg, radius 9999px, max-width 560px
- Shadow: none (consistent with preset)
- Close button: `#bbbbbb`, hover `#202020`

### Floating CTA
- Position: fixed bottom-right (24px offset)
- Background: `#ea2804`
- Text: `#fcfcfc`, 16px weight 600
- Radius: 9999px
- Shadow: none (consistent with preset)

## 5. Layout Principles

### Spacing Scale
4px — micro gap
8px — tight element spacing
16px — standard padding
24px — component gap
32px — section inner padding
48px — medium section gap
96px — large section gap
160px — hero section padding
192px — major section separation

### Grid
- Max width: 1200px
- Columns: 12
- Gutter: 24px
- Margin (mobile): 20px
- Margin (desktop): auto center

### Whitespace
- セクション間は 96-192px の大胆で寛大なスペーシング
- ギャラリー内はブラウズしやすい密度
- グラデーションヒーローが色付きの余白として機能

### Border Radius Scale
- Pill (9999px): 唯一の radius — すべてに9999px

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | 白い本体、テキストブロック |
| Level 1 | `1px solid #202020` | カード、ボタン、コンテナ |
| Level 2 | `1px solid #ea2804` | フィーチャー/ハイライトアイテム |
| Level 3 | フルワイドグラデーション | ヒーローセクション |
| Level 4 | ダーク背景 (`#202020`) + ライトテキスト | マニフェスト、フッター |

## 7. Do's and Don'ts

### Do
- ピル型（9999px）をすべてに — ボタン、画像、バッジ、コンテナ
- ディスプレイはウェイト700で大きく（72px以上）
- ヒーローにオレンジレッドのグラデーション
- `#202020` をプライマリダークに — 純黒ではなく
- ドット下線装飾をリンクに（`#bbbbbb`）
- ステータスグリーン（`#2b9a66`）をバッジに
- コードコンテンツに JetBrains Mono
- 128pxのマニフェストセクションで感情的インパクト

### Don't
- 9999px 以外の border-radius を使わない
- ブランドレッド（`#ea2804`）をサーフェス/背景色として使わない — グラデーションとアクセントボーダー用
- デスクトップでディスプレイを48px未満にしない
- ライト/シンなフォントウェイトをディスプレイに使わない — 600-700
- ソリッド下線を使わない — ドットがシグネチャー
- ドロップシャドウを追加しない
- ウォームニュートラルを使わない — グレースケールは純粋にニュートラル
- ヒーローグラデーションを控えめにしない — ボールドで鮮やか

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、ヒーロー 48px、padding 20px |
| Tablet | 768-1024px | 2列グリッド、ヒーロー 72px |
| Desktop | > 1024px | フルレイアウト、ヒーロー 128px |

- ヒーロー: 128px → 72px → 48px
- タッチターゲット最小 44px × 44px

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Primary Text: #202020
Background: #ffffff
Brand Accent: #ea2804
Secondary Text: #646464
Muted/Decoration: #bbbbbb
Status: #2b9a66
Dark Surface: #202020
Code bg: #24292e

Heading font: Space Grotesk 700 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)
Code font: JetBrains Mono 400

Radius: 9999px (everything)
Max width: 1200px
Section gap: 96-192px
```
