# DESIGN.md — Green Docs Clean

白く清潔なキャンバスにグリーンアクセントと大気感のあるグラデーションヒーローを配した、ドキュメンテーション品質の明るいデザイン。5%透明度のボーダーが紙のように軽やかな分離を生み、ピル型ボタンと抑えたカラーパレットが「整理された知性」を表現する。

## 1. Visual Theme & Atmosphere

白（`#ffffff`）背景にニアブラック（`#0d0d0d`）テキスト、シグネチャーグリーン（`#18E299`）をアクセントに配した、明るく空気感のあるデザイン。ヒーローセクションには柔らかなグリーン〜ホワイトのクラウド型グラデーションウォッシュを適用。

見出しにはタイトな負のレタースペーシング（-0.8px〜-1.28px）でフォーカスされた圧縮感を、本文には 150% 行間で読書快適性を提供。技術ラベルには等幅フォント（大文字、スペースアウト）を使用。

**Key Characteristics:**
- 見出しにタイトな負トラッキング（-0.8px〜-1.28px）
- 等幅フォント（大文字、12px、トラッキング広め）で技術ラベル
- Brand Green（`#18E299`）は控えめに — CTA、ホバー状態、フォーカスリング
- 大気感のあるグラデーションヒーロー（グリーン〜ホワイトのクラウド型）
- 超丸角: 16px コンテナ、24px フィーチャーカード、9999px ボタン/ピル
- 5%透明度ボーダー `rgba(0,0,0,0.05)` でかすかな分離
- ホワイトキャンバス — グレー背景なし、ボーダーと余白のみで深度を表現

## 2. Color Palette & Roles

### Primary
- **Near Black** (`#0d0d0d`): 見出し、ダーク面。純黒ではないマイクロソフトネス
- **Pure White** (`#ffffff`): ページ背景、カード面、入力背景
- **Brand Green** (`#18E299`): シグネチャーアクセント — CTA、ホバー、フォーカスリング

### Secondary Accents
- **Brand Green Light** (`#d4fae8`): バッジ背景、ホバー状態
- **Brand Green Deep** (`#0fa76e`): ライトグリーンバッジ上のテキスト
- **Warm Amber** (`#c37d0d`): 警告状態
- **Soft Blue** (`#3772cf`): タグ背景、情報注釈
- **Error Red** (`#d45656`): エラー状態

### Neutral Scale
- **Gray 900** (`#0d0d0d`): 見出しテキスト
- **Gray 700** (`#333333`): 二次テキスト、本文
- **Gray 500** (`#666666`): 三次テキスト
- **Gray 400** (`#888888`): プレースホルダー、無効状態
- **Gray 200** (`#e5e5e5`): ボーダー、区切り線
- **Gray 100** (`#f5f5f5`): 微細な面背景、ホバー
- **Gray 50** (`#fafafa`): ニアホワイト面

### Interactive
- **Link Default** (`#0d0d0d`): リンクはテキスト色に一致
- **Link Hover** (`#18E299`): ホバーでブランドグリーン
- **Focus Ring** (`#18E299`): 入力・インタラクティブ要素のフォーカス

### Borders & Shadows
- **Border Subtle** (`rgba(0,0,0,0.05)`): 5%透明度 — プライマリ分離メカニズム
- **Border Medium** (`rgba(0,0,0,0.08)`): インタラクティブ要素用
- **Card Shadow** (`rgba(0,0,0,0.03) 0px 2px 4px`): かすかなアンビエントシャドウ
- **Button Shadow** (`rgba(0,0,0,0.06) 0px 1px 2px`): マイクロシャドウ

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード・ラベル**: `"Source Code Pro", ui-monospace, SFMono-Regular, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 64px (4rem) | 600 | 1.15 | -1.28px | 0.02em | 最大インパクト |
| Section Heading | 40px (2.5rem) | 600 | 1.4 | -0.8px | 0.02em | セクションタイトル |
| Sub-heading | 24px (1.5rem) | 500 | 1.5 | -0.24px | 0.03em | カード見出し |
| Card Title | 20px (1.25rem) | 600 | 1.5 | -0.2px | 0.03em | フィーチャーカードタイトル |
| Card Title Light | 20px (1.25rem) | 500 | 1.5 | -0.2px | 0.03em | 二次カード見出し |
| Body Large | 18px (1.125rem) | 400 | 1.7 | normal | 0.04em | ヒーロー説明文 |
| Body | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 標準本文 |
| Body Medium | 16px (1rem) | 500 | 1.8 | normal | 0.04em | ナビ、強調テキスト |
| Button | 15px (0.9375rem) | 500 | 1.5 | normal | 0.04em | ボタンラベル |
| Link | 14px (0.875rem) | 500 | 1.5 | normal | 0.04em | ナビリンク |
| Caption | 14px (0.875rem) | 400-500 | 1.7 | normal | 0.02em | メタデータ |
| Label Uppercase | 13px (0.8125rem) | 500 | 1.5 | 0.65px | 0.06em | `text-transform: uppercase`、セクションラベル |
| Small | 13px (0.8125rem) | 400-500 | 1.5 | -0.26px | 0.02em | 小テキスト |
| Mono Code | 12px (0.75rem) | 500 | 1.5 | 0.6px | — | `text-transform: uppercase`、技術ラベル |
| Mono Badge | 12px (0.75rem) | 600 | 1.5 | 0.6px | — | `text-transform: uppercase`、ステータス |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- 3ウェイト: 400（読書）、500（UI/ナビ/強調）、600（見出し/タイトル）。bold 700 は不使用
- `font-display: swap` を必ず指定
- Google Fonts: `Inter` wght@400;500;600 + `Noto Sans JP` wght@400;500;700 + `Source Code Pro` wght@400;500;600

## 4. Component Stylings

### Buttons

**Primary Brand (Full-round)**
- Background: `#0d0d0d`
- Text: `#ffffff`
- Padding: 8px 24px
- Radius: 9999px（フルピル）
- Font: 15px / weight 500
- Shadow: `rgba(0,0,0,0.06) 0px 1px 2px`
- Hover: opacity 0.9

**Secondary / Ghost (Full-round)**
- Background: `#ffffff`
- Text: `#0d0d0d`
- Padding: 4.5px 12px
- Radius: 9999px
- Border: `1px solid rgba(0,0,0,0.08)`
- Hover: opacity 0.9

**Brand Accent Button**
- Background: `#18E299`
- Text: `#0d0d0d`
- Padding: 8px 24px
- Radius: 9999px
- 特別プロモーションCTA

**Transparent / Nav Button**
- Background: transparent
- Text: `#0d0d0d`
- Padding: 5px 6px
- Radius: 8px

### Cards

**Standard Card**
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.05)`
- Radius: 16px
- Padding: 24px
- Shadow: `rgba(0,0,0,0.03) 0px 2px 4px`
- Hover: ボーダー `rgba(0,0,0,0.08)` に暗化

**Featured Card**
- Background: `#ffffff`
- Border: `1px solid rgba(0,0,0,0.05)`
- Radius: 24px
- Padding: 32px

### Input Fields

**Pill Input**
- Background: `#ffffff`
- Text: `#0d0d0d`
- Padding: 0px 12px
- Border: `1px solid rgba(0,0,0,0.08)`
- Radius: 9999px（ボタンと一致するフルピル）
- Focus: `1px solid #18E299` + outline
- Placeholder: `#888888`

### Navigation
- ホワイトスティッキーヘッダー、backdrop-filter: blur(12px)
- リンク: 14-15px / weight 500 / `#0d0d0d`
- Hover: Brand Green `#18E299` にカラー遷移
- CTA: ダークピルボタン右配置
- 下線ボーダー: `1px solid rgba(0,0,0,0.05)`

### Distinctive Components

**Atmospheric Hero**
- 全幅グラデーションウォッシュ: グリーン〜ホワイトのクラウド型
- 中央見出し（タイトトラッキング）
- ミュートグレーのサブタイトル
- デュアルCTAボタン（ダーク一次 + ゴースト二次）

**Pill Badge**
- Background: `#d4fae8`
- Text: `#0fa76e`
- Radius: 9999px
- Padding: 4px 12px
- Font: 13px / weight 500 / uppercase

### Header / Navigation
- Background: `rgba(255, 255, 255, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Border-bottom: `1px solid rgba(0, 0, 0, 0.05)`
- Nav links: 14px / weight 500 / `#333333`, hover `#18E299`
- CTA: Primary Brand ボタン（`#0d0d0d` bg, 9999px radius）右配置
- Mobile: ハンバーガーメニュー

### Footer
- Background: `#0d0d0d`
- Text: `#ffffff`（見出し）、`#888888`（リンク）
- Layout: 4列グリッド → 1列（モバイル）
- Bottom bar: `border-top: 1px solid rgba(255, 255, 255, 0.1)`, padding 24px 0

### Tabs

**Underline Variant**
- Inactive: `#666666` テキスト、border-bottom なし
- Active: `#18E299` テキスト、`border-bottom: 2px solid #18E299`
- Font: 16px / weight 500

**Pill Variant**
- Inactive: `#f5f5f5` bg、`#333333` テキスト
- Active: `#18E299` bg、`#0d0d0d` テキスト
- Radius: 9999px
- Padding: 6px 16px

### Accordion / FAQ
- Container: `1px solid rgba(0, 0, 0, 0.05)`, radius 16px, padding 24px
- Question: 16px / weight 600 / `#0d0d0d`
- Answer: 16px / weight 400 / `#333333`, line-height 1.8
- Chevron: `#666666`, 回転アニメーション toggle

### Table
- Header: `#f5f5f5` bg, 13px / weight 600 / `#666666` / uppercase
- Row border: `1px solid rgba(0, 0, 0, 0.05)`
- Row hover: `#fafafa` bg
- Cell: 16px / weight 400 / `#333333`

### Pricing Table
- Card: `#ffffff` bg, `1px solid rgba(0, 0, 0, 0.05)`, radius 16px, padding 32px
- Recommended: `border: 2px solid #18E299`, badge `#18E299` bg / `#0d0d0d` テキスト / radius 9999px
- Price: 36px / weight 600 / `#0d0d0d`
- Feature list: 16px / weight 400、チェックマーク `#18E299`
- CTA: full-width Primary Brand ボタン（`#0d0d0d` bg, 9999px radius）

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid rgba(0, 0, 0, 0.05)`, radius 16px
- Shadow: `rgba(0, 0, 0, 0.03) 0px 2px 4px`
- Quote: 15px / weight 400 / `#333333`, line-height 1.8
- Author: 14px / weight 600 / `#0d0d0d`
- Avatar: 40px, radius 50%

### Alert / Notice

**Info**
- Background: `rgba(55, 114, 207, 0.10)`
- Border-left: `4px solid #3772cf`
- Radius: 8px

**Success**
- Background: `rgba(24, 226, 153, 0.10)`
- Border-left: `4px solid #18E299`
- Radius: 8px

**Warning**
- Background: `rgba(195, 125, 13, 0.10)`
- Border-left: `4px solid #c37d0d`
- Radius: 8px

### Step / Timeline
- Vertical line: `2px solid rgba(0, 0, 0, 0.05)`
- Circle: 32px, `#18E299` bg, `#0d0d0d` テキスト（ステップ番号）
- Step title: 18px / weight 600 / `#0d0d0d`
- Step body: 16px / weight 400 / `#333333`

### Checklist
- Checkmark icon: `#18E299`
- Icon circle: 24px, `rgba(24, 226, 153, 0.15)` bg
- Text: 16px / weight 400 / `#333333`, line-height 2.0

### CTA Banner
- Background: `#18E299`
- Heading: 24px / weight 600 / `#ffffff`
- Button: `#ffffff` bg, `#18E299` テキスト, radius 9999px
- Padding: 48px 32px

### Logo Bar
- Grayscale filter, opacity 0.5 → 1.0 hover
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `rgba(0, 0, 0, 0.05)` bg, radius 3px
- Fill: `#18E299` bg, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#ffffff` bg, `1px solid rgba(0, 0, 0, 0.05)`, radius 20px（16px + 4px）
- Shadow: `rgba(0, 0, 0, 0.03) 0px 2px 4px`
- Max-width: 560px, padding 32px

### Floating CTA
- Position: fixed bottom-right（right 24px, bottom 24px）
- Background: `#18E299`
- Text: `#ffffff`, 15px / weight 500
- Radius: 9999px
- Shadow: `rgba(0, 0, 0, 0.06) 0px 1px 2px`
- Padding: 12px 24px

## 5. Layout Principles

### Spacing Scale
8px — base unit
2px, 4px, 5px, 6px, 7px, 8px, 10px, 12px, 16px, 24px, 32px, 48px, 64px

### Grid
- Max width: 1200px
- Hero: 中央1列、96px+ トップパディング
- Feature sections: 2〜3列 CSS Grid
- Horizontal padding: 24px（モバイル）〜 32px（デスクトップ）

### Whitespace
- セクション間: 48px〜96px（ドキュメント品質の呼吸空間）
- カードパディング: 24px〜32px
- コンテンツ密度は低め — セクションごとに1〜2メッセージ

### Border Radius Scale
- Small (4px): インラインコード、タグ
- Medium (8px): ナビボタン、小コンテナ
- Standard (16px): カード、コンテンツコンテナ
- Large (24px): フィーチャーカード、ヒーローコンテナ
- Pill (9999px): ボタン、入力、バッジ — シグネチャーシェイプ

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Flat (Level 0) | none | ページ背景、テキストブロック |
| Subtle Border (Level 1) | `1px solid rgba(0,0,0,0.05)` | 標準カードボーダー |
| Medium Border (Level 1b) | `1px solid rgba(0,0,0,0.08)` | インタラクティブ要素 |
| Ambient Shadow (Level 2) | `rgba(0,0,0,0.03) 0px 2px 4px` | 微細なカードリフト |
| Button Shadow (Level 2b) | `rgba(0,0,0,0.06) 0px 1px 2px` | ボタンマイクロ深度 |
| Focus Ring | `1px solid #18E299` | フォーカスアウトライン |

### Shadow Philosophy
シャドウはほとんど使用しない。深度はボーダー駆動 — 5%透明度のボーダーが視覚的重量なしに分離を生む。紙のようにフラットで明快 — ドキュメンテーション企業にふさわしい美学。

## 7. Do's and Don'ts

### Do
- 9999px フルピルをボタンと入力に — シグネチャーシェイプ
- ボーダーは 5% 透明度 `rgba(0,0,0,0.05)` に — 強いボーダーは空気感を壊す
- レタースペーシングはサイズに比例: 64px → -1.28px、40px → -0.8px、24px → -0.24px、16px → normal
- 3ウェイトのみ: 400（読む）、500（操作する）、600（伝える）
- Brand Green（`#18E299`）は控えめに — CTAとホバー状態のみ
- 等幅大文字で技術ラベル、サンセリフで他全部
- セクション間は 64px〜96px（デスクトップ）

### Don't
- グレー背景セクションを作らない — 全面ホワイト、ボーダーと余白で分離
- 700 weight を使わない — システム全体で最大 600
- Brand Green を装飾的な塗りに使わない
- ボーダーを 8% 以上にしない
- ヒーローグラデーション以外に色背景を使わない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、ハンバーガーナビ、40px見出し |
| Tablet | 768-1024px | 2列グリッド |
| Desktop | > 1024px | フルレイアウト、3列、64px見出し、max-width |

- タッチターゲット: 8px+ 垂直パディング
- Hero: 64px → 40px（モバイル）
- Section spacing: 96px → 48px（モバイル）
- Trust bar: グリッド → 横スクロール or スタック

## 9. Agent Prompt Guide

```
Primary CTA: #0d0d0d
Background: #ffffff
Heading text: #0d0d0d
Body text: #333333
Border: rgba(0,0,0,0.05)
Brand accent: #18E299
Link hover: #18E299
Focus ring: #18E299

Heading font: Inter 600 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)
Code font: Source Code Pro 500

Radius: pills 9999px, cards 16px, featured 24px
Max width: 1200px
Section gap: 48-96px
```
