# DESIGN.md — Monochrome Precision

白と黒のみで構成されるミニマリスト・デベロッパー向けデザイン。極端な負のレタースペーシングと shadow-as-border テクニックで、インフラのように無駄を削ぎ落とした精密さを表現する。

## 1. Visual Theme & Atmosphere

圧倒的に白い（`#ffffff`）キャンバスにニアブラック（`#171717`）のテキストを配した、ギャラリーのような静寂のデザインシステム。すべての不要な要素が取り除かれ、構造だけが残る。ディスプレイサイズでは-2.4px〜-2.88pxの攻撃的な負のレタースペーシングにより、テキストが「本番用に圧縮されたコード」のように感じられる。

従来の CSS border の代わりに `box-shadow: 0px 0px 0px 1px rgba(0,0,0,0.08)` を使用する shadow-as-border 哲学が全体を貫く。多層シャドウスタックで各レイヤーがボーダー、エレベーション、アンビエントの役割を担う。

**Key Characteristics:**
- 極端な負のレタースペーシング（ディスプレイで -2.4px〜-2.88px）
- Shadow-as-border テクニック: `box-shadow 0px 0px 0px 1px` でボーダーを代替
- 多層シャドウスタック（ボーダー＋エレベーション＋アンビエント）
- 白キャンバスに `#171717` テキスト — 微かな温かみのニアブラック
- ワークフロー色: Ship Red (`#ff5b4f`)、Preview Pink (`#de1d8d`)、Develop Blue (`#0a72ef`)
- フォーカスリング: `hsla(212, 100%, 48%, 1)`
- ピルバッジ（9999px）

## 2. Color Palette & Roles

### Primary
- **Near Black** (`#171717`): 見出し、本文テキスト、ダークCTA。純黒ではなくわずかな温みを持つ
- **Pure White** (`#ffffff`): ページ背景、カード面
- **True Black** (`#000000`): コンソール／コード文脈のみ

### Workflow Accent
- **Ship Red** (`#ff5b4f`): 本番デプロイステップ — 温かく緊迫感のあるコーラルレッド
- **Preview Pink** (`#de1d8d`): プレビューステップ — ビビッドなマゼンタピンク
- **Develop Blue** (`#0a72ef`): 開発ステップ — 明るく集中的な青

### Interactive
- **Link Blue** (`#0072f5`): リンク色（下線付き）
- **Focus Blue** (`hsla(212, 100%, 48%, 1)`): フォーカスリング
- **Ring Blue** (`rgba(147, 197, 253, 0.5)`): Tailwind リング

### Neutral Scale
- **Gray 900** (`#171717`): 見出し、ナビ
- **Gray 600** (`#4d4d4d`): 二次テキスト、説明文
- **Gray 500** (`#666666`): 三次テキスト
- **Gray 400** (`#808080`): プレースホルダー、無効状態
- **Gray 100** (`#ebebeb`): ボーダー、区切り
- **Gray 50** (`#fafafa`): 微細なサーフェスティント

### Surface & Overlay
- **Overlay Backdrop** (`hsla(0, 0%, 98%, 1)`): モーダル背景
- **Badge Blue Bg** (`#ebf5ff`): ピルバッジ背景
- **Badge Blue Text** (`#0068d6`): ピルバッジテキスト

### Shadow & Depth
- **Border Shadow** (`rgba(0, 0, 0, 0.08) 0px 0px 0px 1px`): 従来ボーダーの代替
- **Subtle Elevation** (`rgba(0, 0, 0, 0.04) 0px 2px 2px`): カードの微かなリフト
- **Card Stack** (`rgba(0,0,0,0.08) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 2px, rgba(0,0,0,0.04) 0px 8px 8px -8px, #fafafa 0px 0px 0px 1px`): 完全な多層カードシャドウ
- **Ring Border** (`rgb(235, 235, 235) 0px 0px 0px 1px`): タブ・画像用リングボーダー

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", Arial, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Roboto Mono, Menlo, monospace`
- font-family 指定順: 英語フォント → 日本語フォント
- OpenType Features: `"liga"` を全テキストで有効化、数値キャプションに `"tnum"`

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 48px (3rem) | 600 | 1.4 | -2.4px〜-2.88px | 0.02em | 最大圧縮、ビルボード |
| Section Heading | 40px (2.5rem) | 600 | 1.4 | -2.4px | 0.02em | セクション見出し |
| Sub-heading Large | 32px (2rem) | 600 | 1.5 | -1.28px | 0.02em | カード見出し |
| Sub-heading | 32px (2rem) | 400 | 1.5 | -1.28px | 0.02em | 軽めの二次見出し |
| Card Title | 24px (1.5rem) | 600 | 1.5 | -0.96px | 0.03em | フィーチャーカード |
| Body Large | 20px (1.25rem) | 400 | 1.8 | normal | 0.04em | イントロ、説明 |
| Body | 18px (1.13rem) | 400 | 1.7 | normal | 0.04em | 標準本文 |
| Body Small | 16px (1rem) | 400 | 1.7 | normal | 0.04em | UI テキスト |
| Body Semibold | 16px (1rem) | 600 | 1.5 | -0.32px | 0.03em | 強調ラベル |
| Button / Link | 14px (0.875rem) | 500 | 1.43 | normal | 0.02em | ボタン、リンク |
| Caption | 12px (0.75rem) | 400-500 | 1.5 | normal | 0.02em | メタデータ |
| Mono Body | 16px (1rem) | 400 | 1.5 | normal | — | コードブロック |
| Mono Caption | 13px (0.81rem) | 500 | 1.54 | normal | — | コードラベル |
| Mono Small | 12px (0.75rem) | 500 | 1.4 | normal | — | `text-transform: uppercase` |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない（英語の負レタースペーシングは英字のみ）
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `Inter` wght@400;500;600 + `Noto Sans JP` wght@400;500;700 + `JetBrains Mono` wght@400;500
- 3ウェイトシステム: 400（本文）、500（UI）、600（見出し）

## 4. Component Stylings

### Buttons

**Primary Dark**
- Background: `#171717`
- Text: `#ffffff`
- Padding: 8px 16px
- Radius: 6px
- CTA 用（「今すぐ始める」等）

**Primary White (Shadow-bordered)**
- Background: `#ffffff`
- Text: `#171717`
- Padding: 0px 6px
- Radius: 6px
- Shadow: `rgb(235, 235, 235) 0px 0px 0px 1px`（リングボーダー）

**Pill Badge**
- Background: `#ebf5ff`
- Text: `#0068d6`
- Padding: 0px 10px
- Radius: 9999px
- Font: 12px weight 500

**Large Pill (Navigation)**
- Background: transparent or `#171717`
- Radius: 64px-100px

### Cards & Containers
- Background: `#ffffff`
- Border: shadow 経由 — `rgba(0, 0, 0, 0.08) 0px 0px 0px 1px`
- Radius: 8px（標準）、12px（特集・画像カード）
- Shadow stack: `rgba(0,0,0,0.08) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 2px, #fafafa 0px 0px 0px 1px`
- Hover: シャドウ微強化

### Input Fields
- Focus shadow: `1px 0 0 0 var(--ds-gray-alpha-600)`
- Focus outline: `2px solid hsla(212, 100%, 48%, 1)`
- Border: shadow テクニックで実装（従来 border は不使用）

### Header / Navigation
- Background: `rgba(255, 255, 255, 0.85)`
- Backdrop: `blur(12px)`
- Position: fixed top, z-index 100
- Height: 64px
- Border-bottom: shadow technique — `rgba(0, 0, 0, 0.08) 0px 1px 0px 0px`
- Nav links: 14px / weight 500 / `#666666`
- Nav hover: `#171717`
- Mobile: hamburger menu icon (`#171717`), slide-in drawer

### Footer
- Background: `#171717`
- Text: `#ffffff` (heading), `#808080` (links), `#4d4d4d` (muted)
- Layout: 4-column grid → 1-column mobile
- Padding: 48px 0
- Bottom bar: `border-top: 1px solid #363636`, padding 24px 0
- Link hover: `#ffffff`

### Tabs

**Underline Variant**
- Container border-bottom: shadow technique — `rgba(0, 0, 0, 0.08) 0px 1px 0px 0px`
- Tab text: 14px / weight 500 / `#666666`
- Active: `#171717`, border-bottom `2px solid #171717`
- Hover: `#4d4d4d`
- Padding: 10px 16px

**Pill Variant**
- Active: background `#171717`, text `#ffffff`, radius 9999px
- Inactive: background `#fafafa`, text `#666666`, radius 9999px
- Shadow: `rgb(235, 235, 235) 0px 0px 0px 1px`
- Padding: 6px 16px
- Gap: 4px

### Accordion / FAQ
- Container: background `#ffffff`, shadow `rgba(0, 0, 0, 0.08) 0px 0px 0px 1px`, radius 8px
- Question: 16px / weight 600 / `#171717`, padding 16px 20px
- Answer: 16px / weight 400 / `#4d4d4d`, padding 0 20px 16px
- Divider: shadow technique — `rgba(0, 0, 0, 0.08) 0px 1px 0px 0px`
- Chevron: `#666666`, 20px, rotate 180deg on open
- Hover: background `#fafafa`

### Table
- Header: background `#fafafa`, shadow `rgb(235, 235, 235) 0px 0px 0px 1px`
- Header text: 13px / weight 600 / uppercase / `#171717`
- Row border-bottom: shadow technique — `rgba(0, 0, 0, 0.08) 0px 1px 0px 0px`
- Cell padding: 12px 16px
- Row hover: background `#fafafa`
- Text: 14px / weight 400 / `#4d4d4d`

### Pricing Table
- Card: background `#ffffff`, shadow stack (Card Stack), radius 8px
- Recommended: shadow `rgba(0, 0, 0, 0.08) 0px 0px 0px 2px`, badge background `#ebf5ff` text `#0068d6` radius 9999px
- Plan name: 24px / weight 600 / `#171717`, letter-spacing -0.96px
- Price: 36px / weight 700 / `#171717`, letter-spacing -1.44px
- Feature list: 16px / weight 400 / `#4d4d4d`, checkmark `#171717`
- CTA: full-width, background `#171717`, text `#ffffff`, radius 6px, padding 12px 0
- Card padding: 32px

### Testimonial Card
- Background: `#ffffff`
- Shadow: Card Stack (`rgba(0,0,0,0.08) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 2px, #fafafa 0px 0px 0px 1px`)
- Radius: 8px
- Padding: 24px
- Quote: 15px / weight 400 / `#4d4d4d`, line-height 1.7
- Author name: 14px / weight 600 / `#171717`
- Author role: 14px / weight 400 / `#666666`
- Avatar: 40px, border-radius 50%

### Alert / Notice

**Info**
- Background: `rgba(10, 114, 239, 0.1)`
- Border-left: `4px solid #0a72ef`
- Radius: 6px
- Padding: 16px 20px
- Text: 14px / weight 500 / `#171717`

**Success**
- Background: `rgba(22, 163, 74, 0.1)`
- Border-left: `4px solid #16a34a`

**Warning**
- Background: `rgba(245, 158, 11, 0.1)`
- Border-left: `4px solid #f59e0b`

### Step / Timeline
- Vertical line: `2px solid #ebebeb`
- Circle: 32px, background `#171717`, text `#ffffff`, border-radius 50%
- Step title: 18px / weight 600 / `#171717`, letter-spacing -0.36px
- Step description: 16px / weight 400 / `#4d4d4d`
- Gap between steps: 32px

### Checklist
- Checkmark: `#171717`, 24px circle background `rgba(23, 23, 23, 0.15)`
- Text: 16px / weight 400 / `#4d4d4d`, line-height 2.0
- Gap between items: 8px

### CTA Banner
- Background: `#171717`
- Text: 24px / weight 700 / `#ffffff`, letter-spacing -0.96px
- Sub-text: 16px / weight 400 / `rgba(255, 255, 255, 0.7)`
- Button: background `#ffffff`, text `#171717`, radius 6px, padding 12px 28px
- Padding: 48px
- Radius: 8px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Alignment: center, flex-wrap
- Transition: opacity 0.3s ease

### Progress Bar
- Track: 6px height, background `#ebebeb`, radius 3px
- Fill: background `#171717`, radius 3px
- Animation: transition width 0.4s ease

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: background `#ffffff`, radius 12px
- Shadow: Full Card stack + `rgba(0,0,0,0.04) 0px 8px 8px -8px`
- Max-width: 560px
- Padding: 32px
- Close button: 24px, `#666666`, hover `#171717`

### Floating CTA
- Position: fixed, bottom 24px, right 24px
- Background: `#171717`
- Text: `#ffffff`, 14px / weight 500
- Radius: 9999px
- Padding: 12px 24px
- Shadow: `rgba(0, 0, 0, 0.08) 0px 0px 0px 1px, rgba(0, 0, 0, 0.04) 0px 2px 2px`
- Hover: background `#000000`
- z-index: 90

## 5. Layout Principles

### Spacing Scale
8px — base unit
1px, 2px, 3px, 4px, 5px, 6px — micro
8px, 10px, 12px, 14px, 16px — standard
32px, 36px, 40px — component gap
80-120px+ — section gap

### Grid
- Max width: 1200px
- Hero: centered single-column
- Feature sections: 2-3 column card grid
- フルワイド区切り: `border-bottom: 1px solid #171717`

### Whitespace
- セクション間は 80-120px+ の大きな余白
- 攻撃的な負レタースペーシングの見出しを広い余白で相殺
- 色の変化なし — シャドウボーダーとスペーシングのみで分離

### Border Radius Scale
- Micro (2px): インラインコード
- Subtle (4px): 小コンテナ
- Standard (6px): ボタン、リンク
- Comfortable (8px): カード、リストアイテム
- Image (12px): 特集カード（上部のみ丸め）
- Large (64px): タブナビピル
- Full Pill (9999px): バッジ、ステータスピル
- Circle (50%): メニュートグル、アバター

## 6. Depth & Elevation

| Level | Treatment | 用途 |
|-------|-----------|------|
| Flat (Level 0) | なし | ページ背景、テキストブロック |
| Ring (Level 1) | `rgba(0,0,0,0.08) 0px 0px 0px 1px` | shadow-as-border |
| Light Ring (Level 1b) | `rgb(235,235,235) 0px 0px 0px 1px` | タブ、画像 |
| Subtle Card (Level 2) | Ring + `rgba(0,0,0,0.04) 0px 2px 2px` | 標準カード |
| Full Card (Level 3) | Ring + Subtle + `rgba(0,0,0,0.04) 0px 8px 8px -8px` + inner `#fafafa` ring | 特集カード |
| Focus | `2px solid hsla(212, 100%, 48%, 1)` outline | キーボードフォーカス |

## 7. Do's and Don'ts

### Do
- ディスプレイサイズで攻撃的な負レタースペーシング（48px で -2.4px〜-2.88px）
- shadow-as-border（`0px 0px 0px 1px rgba(0,0,0,0.08)`）を CSS border の代わりに使用
- 全テキストで `"liga"` を有効化
- 3ウェイト: 400（本文）、500（UI）、600（見出し）
- 多層シャドウスタックでカードを構成
- `#171717` を `#000000` の代わりに使用
- 無彩色パレットを維持

### Don't
- 英語テキストに正のレタースペーシングを使わない
- weight 700 を本文に使わない
- 従来の CSS `border` をカードに使わない
- 温かい色（オレンジ、黄、緑）を UI に導入しない
- ワークフローアクセント色を装飾的に使わない
- 0.1 以上の重いシャドウを使わない
- カードシャドウから内側 `#fafafa` リングを省略しない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | <600px | 1列、タイトパディング |
| Tablet Small | 600-768px | 2列グリッド開始 |
| Tablet | 768-1024px | フルカードグリッド |
| Desktop | 1024-1200px | 標準デスクトップ |
| Desktop Large | >1200px | フルレイアウト、max-width 1200px |

- Hero 48px → モバイルでスケールダウン（負トラッキング比例維持）
- タッチターゲット最小 44x44px
- セクション間: 80px+ → モバイルで 48px

## 9. Agent Prompt Guide

```
Primary CTA: #171717
Background: #ffffff
Heading text: #171717
Body text: #4d4d4d
Border (shadow): rgba(0, 0, 0, 0.08) 0px 0px 0px 1px
Link: #0072f5
Focus ring: hsla(212, 100%, 48%, 1)

Heading font: Inter 600 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 6-8px
Max width: 1200px
Section gap: 80-120px
```
