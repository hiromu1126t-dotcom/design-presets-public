# DESIGN.md — Terminal Block Dark

暖かみのある深いダーク背景にパーチメント色テキストを配した、ライフスタイルブランドのようなターミナルデザイン。Regular ウェイト主体、大文字ラベルのワイドトラッキング、自然写真とターミナルスクリーンショットの融合で、落ち着いたエディトリアルな雰囲気を醸す。

## 1. Visual Theme & Atmosphere

暖かいダーク背景に温かみのあるパーチメントテキスト（`#faf9f6`）を配した、「焚き火のそばにいるような」ターミナルデザイン。冷たいブルーティントの黒ではなく、焦げ木や深い土のような暖かみ。Regular ウェイト（400）主体で、見出しですらボールドを使わない抑制。自然写真がターミナルスクリーンショットの間に挟まれ、ツールとライフスタイルの融合を表現。

**Key Characteristics:**
- 暖かいダーク背景（焦げ木・深い土のトーン）
- パーチメントテキスト `#faf9f6`（純白ではなくクリーム系）
- Regular ウェイト（400）がデフォルト — 見出しもボールドなし
- 大文字ラベル: 1.4px-2.4px の letter-spacing でエディトリアル感
- ピル型ダークボタン（`#353534`, 50px radius）— 控えめなCTA
- ほぼモノクローマティック: ウォームグレーパレットのみ
- 半透明ボーダー `rgba(226, 226, 226, 0.35)` でゴースト的な封じ込め

## 2. Color Palette & Roles

### Primary
- **Warm Parchment** (`#faf9f6`): プライマリテキスト。微かなクリーム
- **Earth Gray** (`#353534`): ボタン背景、ダークインタラクティブ面
- **Deep Void**: ページ背景（ウォームダーク）

### Secondary
- **Stone Gray** (`#868584`): セカンダリテキスト
- **Ash Gray** (`#afaeac`): 本文テキスト、ボタンテキスト
- **Purple-Tint Gray** (`#666469`): リンクテキスト（微かなパープルアンダートーン）

### Surface & Background
- **Frosted Veil** (`rgba(255, 255, 255, 0.04)`): 超微細な白オーバーレイ
- **Mist Border** (`rgba(226, 226, 226, 0.35)`): 半透明ボーダー
- **Translucent Parchment** (`rgba(250, 249, 246, 0.9)`): やや透明な面

## 3. Typography Rules

### Font Family
- **見出し・本文（英語）**: `"DM Sans", system-ui, -apple-system, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"JetBrains Mono", "Source Code Pro", ui-monospace, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 80px (5rem) | 400 | 1.4 | -2.4px | 0.02em | 最大インパクト |
| Section Display | 56px (3.5rem) | 400 | 1.4 | -0.56px | 0.02em | セクション見出し |
| Section Heading | 48px (3rem) | 400 | 1.4 | -0.48px～-0.96px | 0.02em | 代替見出し |
| Feature Heading | 40px (2.5rem) | 400 | 1.4 | -0.4px | 0.02em | フィーチャーブロック |
| Sub-heading | 32px (2rem) | 400 | 1.4 | normal | 0.03em | サブ見出し |
| Body Heading | 24px (1.5rem) | 400 | 1.5 | -0.72px～0px | 0.03em | コンテンツイントロ |
| Card Title | 22px (1.38rem) | 500 | 1.4 | normal | 0.03em | カードヘッダー |
| Body Large | 20px (1.25rem) | 400 | 1.6 | -0.2px | 0.04em | プライマリ本文 |
| Body | 18px (1.13rem) | 400 | 1.6 | -0.18px | 0.04em | 標準本文 |
| Nav/UI | 16px (1rem) | 400 | 1.5 | normal | 0.04em | ナビリンク |
| Button Text | 16px (1rem) | 500 | 1.5 | normal | 0.04em | ボタンラベル |
| Caption | 14px (0.88rem) | 400 | 1.4 | 1.4px | 0.02em | 大文字ラベル |
| Small Label | 12px (0.75rem) | 400 | 1.5 | 2.4px | 0.06em | 大文字マイクロラベル |
| Code | 16px (1rem) | 400 | 1.4 | -0.2px | — | コード表示 |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `DM Sans` wght@400;500 + `JetBrains Mono` wght@400 + `Noto Sans JP` wght@400;500
- Regular（400）がデフォルト、Medium（500）はカードタイトルとボタンのみ

## 4. Component Stylings

### Buttons
- **Dark Pill**: `#353534` 背景、`#afaeac` テキスト、50px radius、10px padding
- **Frosted Tag**: `rgba(255,255,255,0.16)` 背景、6px radius、`1px 6px` padding
- **Ghost**: 背景なし、テキストのみ + ホバー下線

### Cards
- 半透明ボーダー `rgba(226, 226, 226, 0.35)` で封じ込め
- Radius: 8px-12px
- ホバー: 最小限 — 落ち着いた美学維持

### Navigation
- ダーク背景、パーチメントテキスト
- Stone Gray `#868584` でミュートナビ
- ダークピルCTA

### Header / Navigation (Extended)
- Background: `rgba(0, 0, 0, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Nav links: 14px weight 400, `#868584`, hover `#faf9f6`
- CTA button: Dark Pill (`#353534`)
- Mobile: hamburger menu icon `#faf9f6`

### Footer
- Background: `#353534`
- Text: `#faf9f6`, secondary `#868584`
- Layout: 4-column grid → 1-column mobile
- Bottom bar: `border-top: 1px solid rgba(226, 226, 226, 0.35)`
- Padding: 48px 32px

### Tabs

**Underline Variant**
- Inactive: 14px weight 400, `#868584`, no border
- Active: `#faf9f6`, `border-bottom: 2px solid #faf9f6`
- Hover: `#afaeac`

**Pill Variant**
- Inactive: `rgba(255, 255, 255, 0.04)` bg, `#868584` text, radius 50px
- Active: `#353534` bg, `#faf9f6` text, radius 50px

### Accordion / FAQ
- Container: `1px solid rgba(226, 226, 226, 0.35)`, radius 12px, padding 24px
- Question: 16px weight 500, `#faf9f6`
- Answer: 16px weight 400, `#afaeac`, line-height 1.6
- Chevron: `#868584`, rotate 180deg on open
- Divider: `1px solid rgba(226, 226, 226, 0.35)`

### Table
- Header bg: `rgba(255, 255, 255, 0.04)`
- Header text: 13px weight 400, `#868584`, uppercase, letter-spacing 1.4px
- Row border: `1px solid rgba(226, 226, 226, 0.35)`
- Row hover: `rgba(255, 255, 255, 0.04)`
- Cell text: 16px weight 400, `#faf9f6`

### Pricing Table
- Card: transparent bg, `1px solid rgba(226, 226, 226, 0.35)`, radius 12px, padding 32px
- Recommended: `1px solid #faf9f6` + badge `#353534` bg `#faf9f6` text radius 50px
- Price: 36px weight 400, `#faf9f6`
- Feature list: 16px weight 400, `#afaeac`, checkmark `#faf9f6`
- CTA: full-width Dark Pill

### Testimonial Card
- Card: transparent bg, `1px solid rgba(226, 226, 226, 0.35)`, radius 12px, padding 24px
- Quote: 15px weight 400, `#afaeac`, line-height 1.6
- Author: 14px weight 500, `#faf9f6`
- Avatar: 40px circle (radius 9999px), `1px solid rgba(226, 226, 226, 0.35)`

### Alert / Notice

**Info**
- Background: `rgba(250, 249, 246, 0.1)`
- Border-left: `4px solid #faf9f6`
- Radius: 8px
- Text: 16px weight 400, `#faf9f6`

**Success**
- Background: `rgba(175, 174, 172, 0.1)`
- Border-left: `4px solid #afaeac`
- Radius: 8px

**Warning**
- Background: `rgba(134, 133, 132, 0.1)`
- Border-left: `4px solid #868584`
- Radius: 8px

### Step / Timeline
- Vertical line: 2px solid `rgba(226, 226, 226, 0.35)`
- Circle: 32px, `#353534` bg, `#faf9f6` text, radius 9999px
- Step title: 18px weight 500, `#faf9f6`
- Step description: 16px weight 400, `#afaeac`

### Checklist
- Checkmark icon: `#faf9f6`
- Icon circle: 24px, `rgba(250, 249, 246, 0.15)` bg, radius 9999px
- Text: 16px weight 400, `#faf9f6`, line-height 2.0

### CTA Banner
- Background: `#353534`
- Heading: 24px weight 400, `#faf9f6`
- Button: `rgba(250, 249, 246, 0.9)` bg, `#353534` text, radius 50px, padding 10px 24px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Container: no border, center-aligned

### Progress Bar
- Track: 6px height, `rgba(226, 226, 226, 0.35)` bg, radius 3px
- Fill: `#faf9f6`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: warm dark bg, `1px solid rgba(226, 226, 226, 0.35)`, radius 16px, max-width 560px
- Shadow: none (consistent with flat aesthetic)
- Close button: `#868584`, hover `#faf9f6`

### Floating CTA
- Position: fixed bottom-right (24px offset)
- Background: `#353534`
- Text: `#faf9f6`, 16px weight 500
- Radius: 50px
- Shadow: none (consistent with flat aesthetic)

## 5. Layout Principles

### Spacing Scale
8px — base unit
1px, 4px, 5px — micro
8px, 10px, 12px, 14px, 15px, 16px, 18px — standard
24px, 26px, 30px, 32px, 36px — medium
80px-120px — large section gap

### Grid
- Max width: ~1500px
- シネマティックなワイドコンテナ
- 2列フィーチャーセクション + フォトグラフィー

### Border Radius Scale
- 4px-6px: 小インタラクティブ要素
- 8px: 画像、ビデオ、標準カード
- 10px-12px: ミディアムコンテナ
- 14px: ラージコンテナ
- 40px: 大きな丸セクション
- 50px: ピルボタン

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | なし | ページキャンバス |
| Level 1 | `rgba(255, 255, 255, 0.04)` オーバーレイ | 微細な面差別化 |
| Level 2 | `rgba(226, 226, 226, 0.35)` 1px ボーダー | カード封じ込め |

フラットで落ち着いた美学。シャドウはほぼゼロ。半透明ボーダーとフォトグラフィーのレイヤリングで深度を表現。

## 7. Do's and Don'ts

### Do
- テキストは常にウォームパーチメント `#faf9f6`（純白ではない）
- ボタンは控えめなダーク `#353534` + ミュートテキスト `#afaeac`
- Regular（400）をほぼすべてに。Medium（500）は強調のみ
- 大文字ラベルにワイド letter-spacing（1.4px-2.4px）
- 半透明ボーダー `rgba(226,226,226,0.35)` でカード封じ込め

### Don't
- 純白 `#ffffff` をテキストに使わない（パーチメント `#faf9f6`）
- 鮮やかなアクセントカラーを追加しない
- Bold（700+）を使わない — Medium（500）が最大
- ヘビーなドロップシャドウを使わない
- 冷たいブルーティントのダーク背景にしない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 810px | 1列、見出し ~48px |
| Tablet | 810-1500px | 2列フィーチャー、フォト縮小 |
| Desktop | > 1500px | フルシネマティックレイアウト、見出し 80px |

## 9. Agent Prompt Guide

```
Text: #faf9f6 (Warm Parchment)
Secondary: #afaeac (Ash Gray)
Tertiary: #868584 (Stone Gray)
Button bg: #353534 (Earth Gray)
Border: rgba(226, 226, 226, 0.35)
Background: warm dark near-black

Font: DM Sans 400-500 (EN) + Noto Sans JP 400-500 (JP)
Code: JetBrains Mono

Radius: 8-12px (cards), 50px (pill buttons)
Max width: 1500px
Section gap: 80-120px
```
