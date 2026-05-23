# DESIGN.md — Gradient Dark Editor

温かみのあるオフホワイトにダークコードエディタのエレガンスを融合。ゴシック圧縮見出し、セリフ本文、等幅コードの3フォント体制と、oklab色空間ボーダーが特徴のウォームミニマルデザイン。

## 1. Visual Theme & Atmosphere

温かいオフホワイトキャンバス（`#f2f1ed`）にダークブラウン（`#26251e`）テキストを配した、クラフト感のあるデザイン。純黒でもニュートラルグレーでもなく、黄褐色のアンダートーンを持つウォームニアブラックが全面を貫く。背景はクリーム寄り（`#e6e5e0`、`#ebeae5`）、ボーダーは `oklab` 色空間を使った温かみのある半透明オーバーレイ。プレミアム印刷物のような質感。

ゴシック・サンセリフのディスプレイ体（ディスプレイで -2.16px の攻撃的負レタースペーシング）、セリフ体の本文（OpenType `"cswh"` コンテクスチュアルスワッシュ）、等幅体のコードという3フォントシステムで、開発者ツーリング界随一のタイポグラフィック・リッチネスを実現。

**Key Characteristics:**
- ゴシック圧縮見出し（72px で -2.16px、36px で -0.72px）
- セリフ体本文（OpenType `"cswh"` スワッシュ）
- 等幅コード体
- ウォームオフホワイト背景（`#f2f1ed`）— 純白ではない
- テキスト色 `#26251e`（黄褐色アンダートーンのウォームニアブラック）
- アクセントオレンジ `#f54e00`
- oklab 色空間ボーダー（知覚均一なエッジ処理）
- ピル形状（9999px）
- AI タイムライン色: Thinking (`#dfa88f`)、Search (`#9fc9a2`)、Read (`#9fbbe0`)、Edit (`#c0a8dd`)

## 2. Color Palette & Roles

### Primary
- **Dark Warm** (`#26251e`): テキスト、見出し。黄褐色アンダートーンのウォームニアブラック
- **Cream** (`#f2f1ed`): ページ背景。温かみのあるクリーム
- **Light Cream** (`#e6e5e0`): 二次面、ボタン背景、カード
- **Pure White** (`#ffffff`): 最大コントラスト要素に限定使用
- **True Black** (`#000000`): コード／コンソール文脈のみ

### Accent
- **Accent Orange** (`#f54e00`): ブランドアクセント。ビビッドなレッドオレンジ。CTA、アクティブリンク
- **Gold** (`#c08532`): 二次アクセント。プレミアムコンテキスト

### Semantic
- **Error** (`#cf2d56`): 温かみのあるクリムゾンローズ（冷たい赤ではない）
- **Success** (`#1f8a65`): ミュートしたティールグリーン

### Timeline / Feature Colors
- **Thinking** (`#dfa88f`): 温かいピーチ — AI 思考状態
- **Search** (`#9fc9a2`): ソフトセージグリーン — 検索操作
- **Read** (`#9fbbe0`): ソフトブルー — 読み取り操作
- **Edit** (`#c0a8dd`): ソフトラベンダー — 編集操作

### Surface Scale
- **Surface 100** (`#f7f7f4`): 最も明るいボタン／カード面
- **Surface 200** (`#f2f1ed`): ページ背景
- **Surface 300** (`#ebeae5`): ボタンデフォルト背景
- **Surface 400** (`#e6e5e0`): カード背景、二次面
- **Surface 500** (`#e1e0db`): 三次ボタン背景

### Border
- **Border Primary** (`oklab(0.263084 -0.00230259 0.0124794 / 0.1)` / fallback: `rgba(38, 37, 30, 0.1)`): 標準ボーダー 10%
- **Border Medium** (`oklab(0.263084 -0.00230259 0.0124794 / 0.2)` / fallback: `rgba(38, 37, 30, 0.2)`): 強調ボーダー 20%
- **Border Strong** (`rgba(38, 37, 30, 0.55)`): 強いボーダー
- **Border Solid** (`#26251e`): 最大コントラストボーダー

### Shadow & Depth
- **Card Shadow** (`rgba(0,0,0,0.14) 0px 28px 70px, rgba(0,0,0,0.1) 0px 14px 32px, oklab ring 0px 0px 0px 1px`): 重い浮遊カード
- **Ambient Shadow** (`rgba(0,0,0,0.02) 0px 0px 16px, rgba(0,0,0,0.008) 0px 0px 8px`): 微細なアンビエントグロー

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"DM Sans", system-ui, Helvetica Neue, Helvetica, Arial, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文（英語）**: `"Cormorant Garamond", "Iowan Old Style", "Palatino Linotype", Georgia, serif`
- **本文（日本語）**: `"Shippori Mincho", "ヒラギノ明朝 ProN", serif`
- **コード**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
- **UI/System**: `"Inter", system-ui, -apple-system, sans-serif`
- font-family 指定順: 英語フォント → 日本語フォント
- OpenType Features: `"cswh"` on セリフ本文、`"ss09"` on ゴシック見出しボタン

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 72px (4.5rem) | 400 | 1.4 | -2.16px | 0.02em | ゴシック体、最大圧縮 |
| Section Heading | 36px (2.25rem) | 400 | 1.4 | -0.72px | 0.02em | ゴシック体 |
| Sub-heading | 26px (1.63rem) | 400 | 1.5 | -0.325px | 0.03em | ゴシック体 |
| Title Small | 22px (1.38rem) | 400 | 1.5 | -0.11px | 0.03em | ゴシック体 |
| Body Serif | 19px (1.2rem) | 500 | 1.7 | normal | 0.04em | セリフ体 + `"cswh"` |
| Body Serif SM | 17px (1.08rem) | 400 | 1.7 | normal | 0.04em | セリフ標準本文 |
| Body Sans | 16px (1rem) | 400 | 1.7 | normal/0.08px | 0.04em | UI 本文 |
| Button Label | 14px (0.875rem) | 400 | 1.4 | normal | 0.02em | ボタンテキスト |
| Button Caption | 14px (0.875rem) | 400 | 1.5 | 0.14px | 0.02em | 二次ボタン + `"ss09"` |
| Caption | 11px (0.69rem) | 400-500 | 1.5 | normal | 0.02em | メタデータ |
| Mono Body | 12px (0.75rem) | 400 | 1.67 | normal | — | コードブロック |
| Mono Small | 11px (0.69rem) | 400 | 1.5 | -0.275px | — | インラインコード |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `DM Sans` wght@400;500 + `Cormorant Garamond` wght@400;500 + `Noto Sans JP` wght@400;700 + `Shippori Mincho` wght@400;500 + `JetBrains Mono` wght@400 + `Inter` wght@400;500;600;700
- 3つのタイポグラフィックボイス: ゴシック（見出し/UI）、セリフ（エディトリアル）、等幅（コード）

## 4. Component Stylings

### Buttons

**Primary (Warm Surface)**
- Background: `#ebeae5` (Surface 300)
- Text: `#26251e`
- Padding: 10px 12px 10px 14px
- Radius: 8px
- Hover: テキストが `#cf2d56` にシフト
- Focus shadow: `rgba(0,0,0,0.1) 0px 4px 12px`

**Secondary Pill**
- Background: `#e6e5e0` (Surface 400)
- Text: `rgba(38, 37, 30, 0.6)` (60% ウォームブラウン)
- Padding: 3px 8px
- Radius: 9999px（フルピル）
- Hover: テキストが `#cf2d56` にシフト

**Tertiary Pill**
- Background: `#e1e0db` (Surface 500)
- Text: `rgba(38, 37, 30, 0.6)`
- Radius: 9999px

**Ghost (Transparent)**
- Background: `rgba(38, 37, 30, 0.06)` (6% ウォームブラウン)
- Text: `rgba(38, 37, 30, 0.55)` (55%)
- Padding: 6px 12px

### Cards & Containers
- Background: `#e6e5e0` or `#f2f1ed`
- Border: `1px solid rgba(38, 37, 30, 0.1)`（oklab fallback）
- Radius: 8px（標準）、4px（コンパクト）、10px（特集）
- Shadow: `rgba(0,0,0,0.14) 0px 28px 70px, rgba(0,0,0,0.1) 0px 14px 32px`（浮遊カード）

### Input Fields
- Background: transparent or surface
- Text: `#26251e`
- Padding: 8px 8px 6px
- Border: `1px solid rgba(38, 37, 30, 0.1)`
- Focus: border `rgba(38, 37, 30, 0.2)` or アクセントオレンジ

### Header / Navigation
- Background: `rgba(242, 241, 237, 0.85)`
- Backdrop: `blur(12px)`
- Position: fixed top, z-index 100
- Height: 64px
- Border-bottom: `1px solid rgba(38, 37, 30, 0.1)`
- Nav links: 14px / weight 500 / `rgba(38, 37, 30, 0.55)`
- Nav hover: `#26251e`
- Mobile: hamburger menu icon (`#26251e`), slide-in drawer

### Footer
- Background: `#26251e`
- Text: `#f2f1ed` (heading), `rgba(242, 241, 237, 0.6)` (links), `rgba(242, 241, 237, 0.4)` (muted)
- Layout: 4-column grid → 1-column mobile
- Padding: 48px 0
- Bottom bar: `border-top: 1px solid rgba(242, 241, 237, 0.12)`, padding 24px 0
- Link hover: `#f2f1ed`

### Tabs

**Underline Variant**
- Container border-bottom: `1px solid rgba(38, 37, 30, 0.1)`
- Tab text: 14px / weight 500 / `rgba(38, 37, 30, 0.55)`
- Active: `#f54e00`, border-bottom `2px solid #f54e00`
- Hover: `#26251e`
- Padding: 10px 16px

**Pill Variant**
- Active: background `#f54e00`, text `#ffffff`, radius 9999px
- Inactive: background `#e6e5e0`, text `rgba(38, 37, 30, 0.6)`, radius 9999px
- Padding: 6px 16px
- Gap: 4px

### Accordion / FAQ
- Container: background `#e6e5e0`, border `1px solid rgba(38, 37, 30, 0.1)`, radius 8px
- Question: 16px / weight 600 / `#26251e`, padding 16px 20px
- Answer: 16px / weight 400 / `rgba(38, 37, 30, 0.7)`, padding 0 20px 16px
- Divider: `1px solid rgba(38, 37, 30, 0.1)`
- Chevron: `rgba(38, 37, 30, 0.55)`, 20px, rotate 180deg on open
- Hover: text shifts to `#cf2d56`

### Table
- Header: background `#ebeae5`, border-bottom `1px solid rgba(38, 37, 30, 0.1)`
- Header text: 13px / weight 600 / uppercase / `#26251e`
- Row border-bottom: `1px solid rgba(38, 37, 30, 0.1)`
- Cell padding: 12px 16px
- Row hover: background `#f7f7f4`
- Text: 14px / weight 400 / `rgba(38, 37, 30, 0.7)`

### Pricing Table
- Card: background `#e6e5e0`, border `1px solid rgba(38, 37, 30, 0.1)`, radius 8px
- Recommended: border `2px solid #f54e00`, badge background `rgba(245, 78, 0, 0.12)` text `#f54e00` radius 9999px
- Plan name: 26px / weight 400 / `#26251e`, letter-spacing -0.325px
- Price: 36px / weight 700 / `#26251e`, letter-spacing -0.72px
- Feature list: 16px / weight 400 / `rgba(38, 37, 30, 0.7)`, checkmark `#f54e00`
- CTA: full-width, background `#ebeae5`, text `#26251e`, radius 8px, padding 12px 0, hover text `#cf2d56`
- Card padding: 32px

### Testimonial Card
- Background: `#e6e5e0`
- Border: `1px solid rgba(38, 37, 30, 0.1)`
- Radius: 8px
- Padding: 24px
- Quote: 15px / weight 400 / `rgba(38, 37, 30, 0.7)`, line-height 1.7, font-family serif (Cormorant Garamond)
- Author name: 14px / weight 600 / `#26251e`
- Author role: 14px / weight 400 / `rgba(38, 37, 30, 0.55)`
- Avatar: 40px, border-radius 50%

### Alert / Notice

**Info**
- Background: `rgba(245, 78, 0, 0.1)`
- Border-left: `4px solid #f54e00`
- Radius: 8px
- Padding: 16px 20px
- Text: 14px / weight 500 / `#26251e`

**Success**
- Background: `rgba(31, 138, 101, 0.1)`
- Border-left: `4px solid #1f8a65`

**Warning**
- Background: `rgba(192, 133, 50, 0.1)`
- Border-left: `4px solid #c08532`

### Step / Timeline
- Vertical line: `2px solid rgba(38, 37, 30, 0.1)`
- Circle: 32px, background `#f54e00`, text `#ffffff`, border-radius 50%
- Step title: 18px / weight 600 / `#26251e`
- Step description: 16px / weight 400 / `rgba(38, 37, 30, 0.7)`
- Gap between steps: 32px

### Checklist
- Checkmark: `#f54e00`, 24px circle background `rgba(245, 78, 0, 0.15)`
- Text: 16px / weight 400 / `rgba(38, 37, 30, 0.7)`, line-height 2.0
- Gap between items: 8px

### CTA Banner
- Background: `#f54e00`
- Text: 24px / weight 700 / `#ffffff`
- Sub-text: 16px / weight 400 / `rgba(255, 255, 255, 0.9)`
- Button: background `#ffffff`, text `#f54e00`, radius 9999px, padding 12px 28px
- Padding: 48px
- Radius: 8px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Alignment: center, flex-wrap
- Transition: opacity 0.3s ease

### Progress Bar
- Track: 6px height, background `rgba(38, 37, 30, 0.1)`, radius 3px
- Fill: background `#f54e00`, radius 3px
- Animation: transition width 0.4s ease

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: background `#f2f1ed`, radius 12px
- Shadow: `rgba(0,0,0,0.14) 0px 28px 70px, rgba(0,0,0,0.1) 0px 14px 32px`
- Max-width: 560px
- Padding: 32px
- Close button: 24px, `rgba(38, 37, 30, 0.55)`, hover `#26251e`

### Floating CTA
- Position: fixed, bottom 24px, right 24px
- Background: `#f54e00`
- Text: `#ffffff`, 14px / weight 500
- Radius: 9999px
- Padding: 12px 24px
- Shadow: `rgba(0,0,0,0.02) 0px 0px 16px, rgba(0,0,0,0.008) 0px 0px 8px`
- Hover: background `#e04400`
- z-index: 90

## 5. Layout Principles

### Spacing Scale
8px — base unit
1.5px, 2px, 2.5px, 3px, 4px, 5px, 6px — fine micro
8px, 10px, 12px, 14px — standard
16px, 24px, 32px, 48px, 64px, 96px — extended

### Grid
- Max width: 1200px
- Hero: centered single-column with generous top padding (80-120px)
- Feature sections: 2-3 column card grid
- フルワイドセクション（ウォームクリームまたはやや暗い背景）

### Whitespace
- クリーム背景の余白は温かみとテクスチャを持つ — 冷たい白のミニマリズムとは異なる
- 攻撃的負レタースペーシングの見出しと広いマージンのバランス
- サーフェストーン交互配置（クリーム → やや明るいクリーム → クリーム）で微細なセクション分け

### Border Radius Scale
- Micro (1.5px): 細部要素
- Small (2px): インライン要素
- Medium (3px): 小コンテナ
- Standard (4px): カード、画像
- Comfortable (8px): プライマリボタン、カード、メニュー
- Featured (10px): 大コンテナ
- Full Pill (9999px): ピルボタン、タグ、バッジ

## 6. Depth & Elevation

| Level | Treatment | 用途 |
|-------|-----------|------|
| Flat (Level 0) | なし | ページ背景、テキストブロック |
| Border Ring (Level 1) | `rgba(38,37,30,0.1) 0px 0px 0px 1px` | 標準カード/コンテナボーダー |
| Border Medium (Level 1b) | `rgba(38,37,30,0.2) 0px 0px 0px 1px` | 強調ボーダー、アクティブ状態 |
| Ambient (Level 2) | `rgba(0,0,0,0.02) 0px 0px 16px, rgba(0,0,0,0.008) 0px 0px 8px` | フローティング要素 |
| Elevated Card (Level 3) | `rgba(0,0,0,0.14) 0px 28px 70px, rgba(0,0,0,0.1) 0px 14px 32px` + ring | モーダル、浮遊カード |
| Focus | `rgba(0,0,0,0.1) 0px 4px 12px` | インタラクティブフォーカス |

## 7. Do's and Don'ts

### Do
- 温かいトーンを使う — `#f2f1ed` 背景、`#26251e` テキスト、純白/純黒をプライマリ面に使わない
- レタースペーシングをフォントサイズに比例: 72px で -2.16px、36px で -0.72px、16px で normal
- `rgba(38, 37, 30, alpha)` を oklab の CSS 互換 fallback に
- 3フォント3ボイス: ゴシック（見出し/UI）、セリフ（エディトリアル）、等幅（コード）
- ピル（9999px）はタグ・フィルター用、8px はプライマリボタン・カード
- ホバー時テキスト色を `#cf2d56` に — ウォームクリムゾンシフトがシグネチャー
- シャドウは大きなブラー値（28px、70px）で拡散的・大気的な浮遊感

### Don't
- クールグレーを使わない — 全ニュートラルに温かみ
- 純白（`#ffffff`）をページ背景にしない
- 重い（700+）ウェイトをゴシック見出しに使わない（400 が基本）
- シャープな影（小ブラー）を使わない — 大気的な拡散が基本
- 6px 未満の角丸をボタン/カードに使わない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | <600px | 1列、縮小パディング、スタックナビ |
| Tablet Small | 600-768px | 2列グリッド開始 |
| Tablet | 768-900px | カードグリッド拡張 |
| Desktop Small | 900-1279px | フルレイアウト形成 |
| Desktop | >1279px | フルレイアウト、最大幅 |

- Hero: 72px → 36px → 26px（負レタースペーシング比例維持）
- セクション間: 80px+ → 48px → 32px
- タッチターゲット最小 44x44px

## 9. Agent Prompt Guide

```
Primary CTA bg: #ebeae5 (warm cream button)
Page Background: #f2f1ed (warm off-white)
Text: #26251e (warm near-black)
Secondary text: rgba(38, 37, 30, 0.55)
Accent: #f54e00 (orange)
Error/hover: #cf2d56 (warm crimson)
Success: #1f8a65 (muted teal)
Border: rgba(38, 37, 30, 0.1) (oklab fallback)

Heading font: DM Sans 400 (EN) + Noto Sans JP 400 (JP)
Body font: Cormorant Garamond 400 (EN) + Shippori Mincho 400 (JP)
Code font: JetBrains Mono 400

Radius: 8px (cards/buttons), 9999px (pills)
Max width: 1200px
Section gap: 80-120px
```
