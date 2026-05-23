# DESIGN.md — Data Dense Purple

ディープパープルブラックの背景にライムグリーンとコーラルのアクセントを配した、IDE風のダークモードデザイン。インセットシャドウのタクタイルボタン、フロストガラスパネル、大文字+レタースペーシングのラベルシステムが「遅くまでデバッグする開発者」のための空間を演出する。

## 1. Visual Theme & Atmosphere

ディープパープルブラック（`#1f1633`、`#150f23`）の背景がコードエディタやターミナルウィンドウの言語を話す。このインキーなキャンバスに対して、パープル、ピンク、そして特徴的なライムグリーン（`#c2ef4e`）が同時に技術的かつ鮮やかなビジュアルシステムを形成する。

ディスプレイフォント（88px, weight 700）はブランドの反逆的な声を、Rubik はすべての機能テキストのワークホースUIフォントとして機能する。ミュートパープル（`#79628c`）のボタンにインセットシャドウが「表面に押し込まれた」ような触覚的品質を与える。

**Key Characteristics:**
- ダークパープルブラック背景（`#1f1633`、`#150f23`） — 純黒ではない
- 暖かいパープルアクセントスペクトラム: `#362d59` → `#79628c` → `#6a5fc1` → `#422082`
- ライムグリーン（`#c2ef4e`）高視認性CTA・ハイライト
- ピンク/コーラルアクセント（`#ffb287`、`#fa7faa`）フォーカス状態・二次ハイライト
- 大文字+レタースペーシングのラベルシステム
- ボタンにインセットシャドウで触覚的深度
- フロストガラス効果 `blur(18px) saturate(180%)`

## 2. Color Palette & Roles

### Primary Brand
- **Deep Purple** (`#1f1633`): プライマリ背景
- **Darker Purple** (`#150f23`): より深いセクション、フッター
- **Border Purple** (`#362d59`): ボーダー、区切り線

### Accent Colors
- **Interactive Purple** (`#6a5fc1`): リンク、ホバー、フォーカスリング
- **Muted Purple** (`#79628c`): ボタン背景、二次インタラクティブ
- **Deep Violet** (`#422082`): セレクトドロップダウン、アクティブ状態
- **Lime Green** (`#c2ef4e`): 高視認性アクセント、特別リンク
- **Coral** (`#ffb287`): フォーカス状態背景
- **Pink** (`#fa7faa`): フォーカスアウトライン、装飾アクセント

### Text Colors
- **Pure White** (`#ffffff`): ダーク面のプライマリテキスト
- **Light Gray** (`#e5e7eb`): 二次テキスト
- **Code Yellow** (`#dcdcaa`): シンタックスハイライト

### Surface & Overlay
- **Glass White** (`rgba(255, 255, 255, 0.18)`): フロストガラスボタン背景
- **Glass Dark** (`rgba(54, 22, 107, 0.14)`): ガラス要素のホバーオーバーレイ
- **Input Border** (`#cfcfdb`): フォームフィールドボーダー

### Shadows
- **Ambient Glow** (`rgba(22, 15, 36, 0.9) 0px 4px 4px 9px`): ディープパープルアンビエント
- **Button Hover** (`rgba(0, 0, 0, 0.18) 0px 0.5rem 1.5rem`): エレベーテッドホバー
- **Card Shadow** (`rgba(0, 0, 0, 0.1) 0px 10px 15px -3px`): カードエレベーション
- **Inset Button** (`rgba(0, 0, 0, 0.1) 0px 1px 3px 0px inset`): タクタイルプレス効果

## 3. Typography Rules

### Font Family
- **見出しディスプレイ（英語）**: `"Outfit", -apple-system, system-ui, sans-serif` — ヒーロー/ディスプレイ見出し専用
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **UI・本文（英語）**: `"Rubik", -apple-system, system-ui, sans-serif`
- **本文（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"Source Code Pro", Menlo, Monaco, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 88px (5.5rem) | 700 | 1.20 | normal | 0.02em | Outfit、最大インパクト |
| Display Secondary | 60px (3.75rem) | 500 | 1.4 | normal | 0.02em | Outfit、二次ヒーロー |
| Section Heading | 30px (1.875rem) | 400 | 1.4 | normal | 0.03em | Rubik、セクションタイトル |
| Sub-heading | 27px (1.6875rem) | 500 | 1.4 | normal | 0.03em | Rubik |
| Card Title | 24px (1.5rem) | 500 | 1.4 | normal | 0.03em | Rubik |
| Feature Title | 20px (1.25rem) | 600 | 1.4 | normal | 0.03em | Rubik、強調フィーチャー |
| Body | 16px (1rem) | 400 | 1.8 | normal | 0.04em | Rubik、標準本文 |
| Body Emphasis | 16px (1rem) | 500-600 | 1.8 | normal | 0.04em | Rubik、ボールド本文 |
| Nav Label | 15px (0.9375rem) | 500 | 1.5 | normal | 0.04em | Rubik、ナビリンク |
| Uppercase Label | 15px (0.9375rem) | 500 | 1.4 | 0.2px | 0.04em | `text-transform: uppercase` |
| Button Text | 14px (0.875rem) | 500-700 | 1.14-1.29 | 0.2px | 0.04em | `text-transform: uppercase` |
| Caption | 14px (0.875rem) | 500-700 | 1.5 | 0.2px | 0.02em | 大文字多用 |
| Small Caption | 12px (0.75rem) | 600 | 2.00 | normal | 0.02em | 微細アノテーション |
| Micro Label | 10px (0.625rem) | 600 | 1.80 | 0.25px | 0.04em | `text-transform: uppercase` |
| Code | 16px (1rem) | 400-700 | 1.5 | normal | — | Source Code Pro |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- ディスプレイフォント（Outfit）はヒーロー見出し専用 — Rubik が全機能テキスト
- 大文字+レタースペーシング（0.2px〜0.25px）はボタン、キャプション、ラベルのシステムパターン
- Rubik 4段階ウェイト: 400（本文）、500（ナビ/強調）、600（タイトル）、700（CTA）
- `font-display: swap` を必ず指定
- Google Fonts: `Outfit` wght@500;700 + `Rubik` wght@400;500;600;700 + `Noto Sans JP` wght@400;500;700 + `Source Code Pro` wght@400;500;700

## 4. Component Stylings

### Buttons

**Primary Muted Purple**
- Background: `#79628c`
- Text: `#ffffff`、uppercase、14px、weight 500-700、letter-spacing 0.2px
- Border: `1px solid #584674`
- Radius: 13px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 1px 3px 0px inset`（タクタイルインセット）
- Hover: `rgba(0, 0, 0, 0.18) 0px 0.5rem 1.5rem` エレベーテッドシャドウ

**Glass White**
- Background: `rgba(255, 255, 255, 0.18)`（フロストガラス）
- Text: `#ffffff`
- Padding: 8px
- Radius: 12px
- Shadow: `rgba(0, 0, 0, 0.08) 0px 2px 8px`
- Hover: `rgba(54, 22, 107, 0.14)` 背景

**White Solid**
- Background: `#ffffff`
- Text: `#1f1633`
- Padding: 12px 16px
- Radius: 8px
- Hover: `#6a5fc1` 背景、テキスト白
- Focus: `#ffb287` 背景、`#6a5fc1` outline 0.125rem

**Deep Violet (Select)**
- Background: `#422082`
- Text: `#ffffff`
- Padding: 8px 16px
- Radius: 8px

### Cards & Containers
- Background: 半透明 or ダークパープル面
- Radius: 8px〜12px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px`
- Backdrop filter: `blur(18px) saturate(180%)` ガラス効果

### Input Fields
- Background: `#ffffff`（ライトコンテキスト）
- Text: `#1f1633`
- Border: `1px solid #cfcfdb`
- Padding: 8px 12px
- Radius: 6px
- Focus: border `#cfcfdb`、shadow `rgba(0, 0, 0, 0.15) 0px 2px 10px inset`

### Links
- ダーク面デフォルト: `#ffffff`、underline
- Hover: `#6a5fc1`（Interactive Purple）
- ライムアクセントリンク: `#c2ef4e` → hover `#6a5fc1`
- パープルリンク: `#6a5fc1` → hover underline

### Navigation
- ダーク透明ヘッダー
- Rubik 15px / weight 500
- White text → hover `#6a5fc1`
- 大文字ラベル + 0.2px letter-spacing
- Mobile: ハンバーガー

### Header / Navigation
- Background: `rgba(31, 22, 51, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Border-bottom: `1px solid #362d59`
- Nav links: 14px / weight 500 / `#e5e7eb`, uppercase, letter-spacing 0.2px, hover `#6a5fc1`
- CTA: White Solid ボタン（`#ffffff` bg, 8px radius）右配置
- Mobile: ハンバーガーメニュー

### Footer
- Background: `#150f23`
- Text: `#ffffff`（見出し）、`#e5e7eb`（リンク）
- Layout: 4列グリッド → 1列（モバイル）
- Bottom bar: `border-top: 1px solid #362d59`, padding 24px 0

### Tabs

**Underline Variant**
- Inactive: `#e5e7eb` テキスト、border-bottom なし
- Active: `#6a5fc1` テキスト、`border-bottom: 2px solid #6a5fc1`
- Font: 16px / weight 500, uppercase, letter-spacing 0.2px

**Pill Variant**
- Inactive: `rgba(255, 255, 255, 0.18)` bg、`#e5e7eb` テキスト
- Active: `#6a5fc1` bg、`#ffffff` テキスト
- Radius: 9999px
- Padding: 6px 16px

### Accordion / FAQ
- Container: `1px solid #362d59`, radius 8px, padding 24px
- Question: 16px / weight 600 / `#ffffff`, Rubik
- Answer: 16px / weight 400 / `#e5e7eb`, line-height 1.8
- Chevron: `#e5e7eb`, 回転アニメーション toggle

### Table
- Header: `#150f23` bg, 13px / weight 600 / `#e5e7eb` / uppercase, letter-spacing 0.2px
- Row border: `1px solid #362d59`
- Row hover: `rgba(106, 95, 193, 0.08)` bg
- Cell: 16px / weight 400 / `#ffffff`

### Pricing Table
- Card: `#1f1633` bg, `1px solid #362d59`, radius 12px, padding 32px
- Recommended: `border: 2px solid #c2ef4e`, badge `#c2ef4e` bg / `#1f1633` テキスト / radius 18px
- Price: 36px / weight 700 / `#ffffff`, Rubik
- Feature list: 16px / weight 400、チェックマーク `#c2ef4e`
- CTA: full-width White Solid ボタン（hover `#6a5fc1` bg）

### Testimonial Card
- Background: `#1f1633`
- Border: `1px solid #362d59`, radius 12px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px`
- Quote: 15px / weight 400 / `#e5e7eb`, line-height 1.8
- Author: 14px / weight 600 / `#ffffff`
- Avatar: 40px, radius 50%

### Alert / Notice

**Info**
- Background: `rgba(106, 95, 193, 0.10)`
- Border-left: `4px solid #6a5fc1`
- Radius: 6px

**Success**
- Background: `rgba(194, 239, 78, 0.10)`
- Border-left: `4px solid #c2ef4e`
- Radius: 6px

**Warning**
- Background: `rgba(255, 178, 135, 0.10)`
- Border-left: `4px solid #ffb287`
- Radius: 6px

### Step / Timeline
- Vertical line: `2px solid #362d59`
- Circle: 32px, `#6a5fc1` bg, `#ffffff` テキスト（ステップ番号）
- Step title: 18px / weight 600 / `#ffffff`, Rubik
- Step body: 16px / weight 400 / `#e5e7eb`

### Checklist
- Checkmark icon: `#c2ef4e`
- Icon circle: 24px, `rgba(194, 239, 78, 0.15)` bg
- Text: 16px / weight 400 / `#ffffff`, line-height 2.0

### CTA Banner
- Background: `#6a5fc1`
- Heading: 24px / weight 700 / `#ffffff`, Rubik
- Button: `#ffffff` bg, `#6a5fc1` テキスト, radius 8px
- Padding: 48px 32px

### Logo Bar
- Grayscale filter, opacity 0.5 → 1.0 hover
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `#362d59` bg, radius 3px
- Fill: `#6a5fc1` bg, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#1f1633` bg, `1px solid #362d59`, radius 16px（12px + 4px）
- Shadow: `rgba(0, 0, 0, 0.18) 0px 0.5rem 1.5rem`
- Max-width: 560px, padding 32px

### Floating CTA
- Position: fixed bottom-right（right 24px, bottom 24px）
- Background: `#6a5fc1`
- Text: `#ffffff`, 14px / weight 600, uppercase, letter-spacing 0.2px
- Radius: 18px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px`
- Padding: 12px 24px

## 5. Layout Principles

### Spacing Scale
8px — base unit
1px, 2px, 4px, 5px, 6px, 8px, 12px, 16px, 24px, 32px, 40px, 44px, 45px, 47px

### Grid
- Max width: 1152px
- Responsive padding: 2rem（モバイル）→ 4rem（タブレット+）
- コンテンツ中央配置

### Whitespace
- セクション間: 64px〜80px+（ダーク背景が視覚的休息を与える）
- コンテンツアイランド: 各セクションが暗紫の海に浮かぶ自己完結ブロック
- 非対称パディング: 有機的な感覚

### Border Radius Scale
- Minimal (6px): フォーム入力、小インタラクティブ
- Standard (8px): ボタン、カード
- Comfortable (10px〜12px): 大コンテナ、ガラスパネル
- Rounded (13px): プライマリミュートボタン
- Pill (18px): 画像コンテナ、バッジ

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Sunken (Level -1) | `rgba(0, 0, 0, 0.1) 0px 1px 3px inset` | プライマリボタン（タクタイルプレス） |
| Flat (Level 0) | none | デフォルト面 |
| Surface (Level 1) | `rgba(0, 0, 0, 0.08) 0px 2px 8px` | ガラスボタン |
| Elevated (Level 2) | `rgba(0, 0, 0, 0.1) 0px 10px 15px -3px` | カード、フローティングパネル |
| Prominent (Level 3) | `rgba(0, 0, 0, 0.18) 0px 0.5rem 1.5rem` | ホバー状態、モーダル |
| Ambient (Level 4) | `rgba(22, 15, 36, 0.9) 0px 4px 4px 9px` | ディープパープルアンビエントグロー |

### Shadow Philosophy
インセットシャドウ（ボタンが表面に押し込まれた感覚）とアンビエントグロー（コンテンツが暗い背景から放射）のユニークな組み合わせ。ディープパープルのアンビエントシャドウ `rgba(22, 15, 36, 0.9)` がバイオルミネッセンス的品質を生む。

## 7. Do's and Don'ts

### Do
- ディープパープル背景（`#1f1633`、`#150f23`）を使用 — 純黒（`#000000`）は NG
- プライマリボタンにインセットシャドウでタクタイルプレス効果
- ディスプレイフォントはヒーロー見出しのみ — Rubik で他すべて
- ボタン・ラベルに `text-transform: uppercase` + `letter-spacing: 0.2px`
- ライムグリーン（`#c2ef4e`）を控えめに — セクションごとに最大1箇所
- フロストガラス `blur(18px) saturate(180%)` をレイヤード面に
- シャドウは暖かいパープルトーンで — ニュートラルグレーではない
- Rubik の4段階ウェイト: 400, 500, 600, 700

### Don't
- 純黒（`#000000`）を背景に使わない — 暖かいパープルブラック
- ディスプレイフォントを本文に使わない — ヒーロー専用
- 標準グレー（`#666`、`#999`）をボーダーに使わない — パープルティントグレー（`#362d59`、`#584674`）
- ボタンの大文字処理を省かない — システムワイドパターン
- シャープコーナー（0px radius）を使わない — 最小 6px
- ライムグリーンとコーラル/ピンクを同一コンポーネントに混ぜない
- プライマリボタンにフラット（非インセット）シャドウを使わない
- 大文字テキストの letter-spacing を忘れない — 0.2px 最小

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 576px | 1列、ハンバーガーナビ、スタックCTA |
| Tablet | 576-768px | 2列グリッド開始 |
| Small Desktop | 768-992px | フルナビ、サイドバイサイド |
| Desktop | 992-1152px | max-width コンテナ、フルレイアウト |
| Large | > 1152px | max-width 維持、寛大マージン |

- Hero text: 88px → 60px → モバイルスケール
- ナビ: 水平 → ハンバーガー
- ボタン: インライン → フル幅スタック（モバイル）
- Container padding: 4rem → 2rem

## 9. Agent Prompt Guide

```
Background: #1f1633 (primary), #150f23 (deeper)
Text: #ffffff (primary), #e5e7eb (secondary)
Interactive: #6a5fc1 (links/hover), #79628c (buttons)
Accent: #c2ef4e (lime), #ffb287 (coral focus)
Border: #362d59 (dark), #cfcfdb (light context)

Display font: Outfit 700 (EN) + Noto Sans JP 700 (JP)
UI font: Rubik 400-700 (EN) + Noto Sans JP 400-700 (JP)
Code font: Source Code Pro 400-700

Radius: 6-13px (UI), 18px (pill)
Max width: 1152px
Section gap: 64-80px
```
