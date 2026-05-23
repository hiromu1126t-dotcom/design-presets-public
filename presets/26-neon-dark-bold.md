# DESIGN.md — Neon Dark Bold

白いキャンバスにカラフルなプロダクトカードを浮かべる、ポップで親しみやすいAIプロダクトショーケース型デザイン。ピル型ボタンと紫系グロウシャドウが特徴で、遊び心のある丸みとブルー系アクセントが明るさを演出する。

## 1. Visual Theme & Atmosphere

白を基調とした広々としたレイアウトに、鮮やかなグラデーションカードでプロダクトを際立たせるショーケース型デザイン。カードはピンク・パープル・オレンジ・ブルーなど多彩なグラデーションを持ち、白い背景に映えるアプリアイコンのような存在感を放つ。ピル型ナビゲーション（9999px radius）と大きめの角丸カード（20px-24px）の組み合わせで、テクノロジーを親しみやすく見せる。

**Key Characteristics:**
- 白背景にカラフルなプロダクトカードがアクセント
- マルチフォント: DM Sans（UI）、Outfit（ディスプレイ）、Poppins（中間）、Roboto（データ）
- ピルボタン（9999px radius）でナビゲーションとCTA
- 大きめ角丸カード（20px-24px）でショーケース感
- ブランドブルー: `#1456f0` ～ `#3b82f6` ～ `#60a5fa`
- ブランドピンク `#ea5ec1` は装飾アクセントのみ
- 紫系シャドウ `rgba(44, 30, 116, 0.16)` でブランドカラーと連動した深み
- ダークフッター `#181e25`

## 2. Color Palette & Roles

### Primary
- **Brand Blue** (`#1456f0`): ブランドのアイデンティティカラー
- **Sky Blue** (`#3daeff`): ライトなブランドバリエーション
- **Brand Pink** (`#ea5ec1`): 装飾アクセント専用（テキスト・ボタンには使用しない）

### Blue Scale
- **Primary 200** (`#bfdbfe`): ライトブルー背景
- **Primary Light** (`#60a5fa`): アクティブ状態、ハイライト
- **Primary 500** (`#3b82f6`): 標準ブルーアクション
- **Primary 600** (`#2563eb`): ホバー状態
- **Primary 700** (`#1d4ed8`): プレス・アクティブ状態
- **Brand Deep** (`#17437d`): 強調用ディープブルー

### Text Colors
- **Near Black** (`#222222`): プライマリテキスト
- **Dark** (`#18181b`): ボタンテキスト、見出し
- **Charcoal** (`#181e25`): ダーク面テキスト、フッター背景
- **Dark Gray** (`#45515e`): セカンダリテキスト
- **Mid Gray** (`#8e8e93`): ターシャリテキスト
- **Light Gray** (`#5f5f5f`): ヘルパーテキスト

### Surface & Background
- **Pure White** (`#ffffff`): プライマリ背景
- **Light Gray** (`#f0f0f0`): セカンダリボタン背景
- **Glass White** (`hsla(0, 0%, 100%, 0.4)`): フロストガラスオーバーレイ
- **Border Light** (`#f2f3f5`): 区切り線
- **Border Gray** (`#e5e7eb`): コンポーネントボーダー

### Shadows
- **Standard** (`rgba(0, 0, 0, 0.08) 0px 4px 6px`): デフォルトカードシャドウ
- **Soft Glow** (`rgba(0, 0, 0, 0.08) 0px 0px 22.576px`): アンビエントシャドウ
- **Brand Purple** (`rgba(44, 30, 116, 0.16) 0px 0px 15px`): ブランドグロウ
- **Brand Purple Offset** (`rgba(44, 30, 116, 0.11) 6.5px 2px 17.5px`): 方向性グロウ
- **Card Elevation** (`rgba(36, 36, 36, 0.08) 0px 12px 16px -4px`): カード浮遊シャドウ

## 3. Typography Rules

### Font Family
- **ディスプレイ（英語）**: `"Outfit", "Inter", -apple-system, system-ui, sans-serif`
- **ディスプレイ（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **UI・本文（英語）**: `"DM Sans", "Inter", -apple-system, system-ui, sans-serif`
- **UI・本文（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **中間見出し（英語）**: `"Poppins", "Inter", sans-serif`
- **データ・技術（英語）**: `"Roboto", "Inter", sans-serif`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 80px (5rem) | 500 | 1.4 | normal | 0.02em | 最大見出し（Outfit） |
| Section Heading | 31px (1.94rem) | 600 | 1.5 | normal | 0.02em | セクション見出し（Outfit） |
| Section Heading Alt | 32px (2rem) | 600 | 1.4 | normal | 0.02em | コンパクト見出し |
| Card Title | 28px (1.75rem) | 500-600 | 1.7 | normal | 0.03em | カード見出し（Outfit） |
| Sub-heading | 24px (1.5rem) | 500 | 1.5 | normal | 0.03em | 中間見出し（Poppins） |
| Feature Label | 18px (1.13rem) | 500 | 1.5 | normal | 0.03em | 機能名ラベル（Poppins） |
| Body Large | 20px (1.25rem) | 500 | 1.5 | normal | 0.04em | 強調本文（DM Sans） |
| Body | 16px (1rem) | 400-500 | 1.8 | normal | 0.04em | 本文（DM Sans） |
| Nav/Link | 14px (0.88rem) | 400-500 | 1.5 | normal | 0.03em | ナビゲーション |
| Caption | 13px (0.81rem) | 400 | 1.7 | normal | 0.02em | メタ情報 |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `DM Sans` wght@400;500;600;700 + `Outfit` wght@500;600 + `Poppins` wght@500 + `Noto Sans JP` wght@400;500;700

## 4. Component Stylings

### Buttons

**Pill Primary Dark**
- Background: `#181e25`
- Text: `#ffffff`
- Padding: 11px 20px
- Radius: 8px
- Font: 16px / weight 500

**Pill Nav**
- Background: `rgba(0, 0, 0, 0.05)`
- Text: `#18181b`
- Radius: 9999px
- フィルタートグル、ナビタブに使用

**Pill White**
- Background: `#ffffff`
- Text: `rgba(24, 30, 37, 0.8)`
- Radius: 9999px
- Opacity: 0.5（デフォルト）

**Secondary Light**
- Background: `#f0f0f0`
- Text: `#333333`
- Padding: 11px 20px
- Radius: 8px

### Product Cards
- Background: 鮮やかなグラデーション（ピンク/パープル/オレンジ/ブルー）
- Radius: 20px-24px
- Shadow: `rgba(44, 30, 116, 0.16) 0px 0px 15px`（紫グロウ）
- 各カード独自のカラーパレット

### AI Product Cards (Matrix)
- Background: white + subtle shadow
- Radius: 13px-16px
- Shadow: `rgba(0, 0, 0, 0.08) 0px 4px 6px`

### Links
- **Primary**: `#18181b` / `#181e25`, underline
- **Secondary**: `#8e8e93`
- **On Dark**: `rgba(255, 255, 255, 0.8)`

### Header / Navigation
- Background: `rgba(255, 255, 255, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Nav links: 14px weight 500, `#45515e`, hover `#222222`
- CTA button: Pill Primary Dark
- Mobile: hamburger menu icon `#222222`

### Footer
- Background: `#181e25`
- Text: `#ffffff`, secondary `rgba(255, 255, 255, 0.8)`
- Layout: 4-column grid → 1-column mobile
- Bottom bar: `border-top: 1px solid rgba(255, 255, 255, 0.15)`
- Padding: 48px 32px

### Tabs

**Underline Variant**
- Inactive: 14px weight 500, `#45515e`, no border
- Active: `#222222`, `border-bottom: 2px solid #3b82f6`
- Hover: `#222222`

**Pill Variant**
- Inactive: `#f0f0f0` bg, `#45515e` text, radius 9999px
- Active: `#3b82f6` bg, `#ffffff` text, radius 9999px

### Accordion / FAQ
- Container: `1px solid #e5e7eb`, radius 20px, padding 24px
- Question: 16px weight 600, `#222222`
- Answer: 16px weight 400, `#45515e`, line-height 1.8
- Chevron: `#8e8e93`, rotate 180deg on open
- Divider: `1px solid #f2f3f5`

### Table
- Header bg: `#f0f0f0`
- Header text: 13px weight 600, `#45515e`, uppercase
- Row border: `1px solid #f2f3f5`
- Row hover: `rgba(59, 130, 246, 0.04)`
- Cell text: 16px weight 400, `#222222`

### Pricing Table
- Card: `#ffffff` bg, `1px solid #e5e7eb`, radius 20px, padding 32px
- Recommended: `1px solid #3b82f6` + badge `#3b82f6` bg `#ffffff` text radius 9999px
- Shadow: `rgba(44, 30, 116, 0.16) 0px 0px 15px` on recommended
- Price: 36px weight 600, `#222222`
- Feature list: 16px weight 400, `#45515e`, checkmark `#3b82f6`
- CTA: full-width Pill Primary Dark

### Testimonial Card
- Card: `#ffffff` bg, `1px solid #e5e7eb`, radius 20px, padding 24px
- Shadow: `rgba(0, 0, 0, 0.08) 0px 4px 6px`
- Quote: 15px weight 400, `#45515e`, line-height 1.8
- Author: 14px weight 600, `#222222`
- Avatar: 40px circle (radius 9999px)

### Alert / Notice

**Info**
- Background: `rgba(59, 130, 246, 0.1)`
- Border-left: `4px solid #3b82f6`
- Radius: 8px
- Text: 16px weight 400, `#222222`

**Success**
- Background: `rgba(16, 185, 129, 0.1)`
- Border-left: `4px solid #10b981`
- Radius: 8px

**Warning**
- Background: `rgba(245, 158, 11, 0.1)`
- Border-left: `4px solid #f59e0b`
- Radius: 8px

### Step / Timeline
- Vertical line: 2px solid `#e5e7eb`
- Circle: 32px, `#3b82f6` bg, `#ffffff` text, radius 9999px
- Step title: 18px weight 600, `#222222`
- Step description: 16px weight 400, `#45515e`

### Checklist
- Checkmark icon: `#3b82f6`
- Icon circle: 24px, `rgba(59, 130, 246, 0.15)` bg, radius 9999px
- Text: 16px weight 400, `#222222`, line-height 2.0

### CTA Banner
- Background: `#3b82f6`
- Heading: 24px weight 600, `#ffffff`
- Button: `#ffffff` bg, `#3b82f6` text, radius 8px, padding 11px 20px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Container: no border, center-aligned

### Progress Bar
- Track: 6px height, `#e5e7eb` bg, radius 3px
- Fill: `#3b82f6`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#ffffff` bg, radius 24px, max-width 560px
- Shadow: `rgba(44, 30, 116, 0.16) 0px 0px 15px`
- Close button: `#8e8e93`, hover `#222222`

### Floating CTA
- Position: fixed bottom-right (24px offset)
- Background: `#3b82f6`
- Text: `#ffffff`, 16px weight 500
- Radius: 9999px
- Shadow: `rgba(44, 30, 116, 0.16) 0px 0px 15px`

## 5. Layout Principles

### Spacing Scale
8px — base unit
1px, 2px, 4px, 6px — micro
8px, 10px, 11px — tight
14px, 16px, 24px — standard
32px, 40px, 50px — medium
64px, 80px — large section gap

### Grid
- Max width: 1200px
- Columns: 12
- Gutter: 24px

### Whitespace
- セクション間: 64px-80px
- カード間: 16px-24px（ギャラリー配置）
- 製品カード内部: 16px-24px

### Border Radius Scale
- 4px: タグ、バッジ
- 8px: ボタン、小カード
- 11px-13px: ミディアムカード
- 16px-20px: ラージカード
- 22px-24px: ヒーローカード
- 30px-32px: バッジピル
- 9999px: ナビタブ、ボタン

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | フラット |
| Level 1 | `rgba(0, 0, 0, 0.08) 0px 4px 6px` | 標準カード |
| Level 2 | `rgba(0, 0, 0, 0.08) 0px 0px 22.576px` | アンビエント |
| Level 3 | `rgba(44, 30, 116, 0.16) 0px 0px 15px` | フィーチャーカード |
| Level 4 | `rgba(36, 36, 36, 0.08) 0px 12px 16px -4px` | ホバー |

## 7. Do's and Don'ts

### Do
- 白背景をメインに、カラフルなカードで視覚的アクセントを
- ナビタブにはピル radius（9999px）を適用
- プロダクトカードには大きめ角丸（20px-24px）
- 紫系シャドウをフィーチャーカードに
- ウェイト500-600で見出し、700はボタン等の強調のみ
- ユニバーサル 1.50 行間をボディテキストに

### Don't
- メインコンテンツに色付き背景を使わない
- プロダクトカードに鋭角（0-4px）を使わない
- ブランドピンク `#ea5ec1` をテキストやボタンに使わない
- 見出しにweight 700を使わない（500-600の範囲）
- シャドウ opacity を 0.16 以上にしない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、カード縦積み、見出し ~40px |
| Tablet | 768-1024px | 2列グリッド |
| Desktop | > 1024px | フルレイアウト、横スクロールカード |

- モバイルでは見出しサイズをデスクトップの 0.5 倍
- タッチターゲット最小 44px × 44px
- セクション間隔: 64-80px → 32-40px（モバイル）

## 9. Agent Prompt Guide

```
Background: #ffffff (primary), #181e25 (dark/footer)
Text: #222222 (primary), #45515e (secondary), #8e8e93 (muted)
Brand Blue: #1456f0, #3b82f6 (primary-500), #2563eb (hover)
Brand Pink: #ea5ec1 (accent only)
Borders: #e5e7eb, #f2f3f5

Display font: Outfit 500-600 (EN) + Noto Sans JP 700 (JP)
Body font: DM Sans 400-500 (EN) + Noto Sans JP 400 (JP)

Radius: 8px (buttons), 20-24px (cards), 9999px (pills)
Max width: 1200px
Section gap: 64-80px
```
