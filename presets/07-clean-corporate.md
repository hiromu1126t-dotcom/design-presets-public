# DESIGN.md — Clean Corporate

信頼と安定感を伝えるコーポレートデザイン。ブルーを基調に、整然としたグリッドと堅実なタイポグラフィで企業の信頼性を表現。BtoB、SaaS、コンサルティング、士業向き。

## 1. Visual Theme & Atmosphere

白い背景にブルーのアクセント、整理されたグリッドレイアウト。派手さはないが、堅実で信頼感がある。情報密度をやや高めに取り、機能的な印象を重視。

**Key Characteristics:**
- ブルー基調の信頼感パレット
- 整然としたグリッドとカードレイアウト
- 中程度の角丸（8px）
- 明確な視覚階層
- データ表示にも対応

## 2. Color Palette & Roles

### Primary
- **Brand Blue** (`#2563eb`): CTA、アクティブ状態、ブランドカラー
- **Dark Blue** (`#1e3a5f`): 見出し、ナビゲーション
- **Pure White** (`#ffffff`): ページ背景

### Blue Scale
- **Blue 700** (`#1d4ed8`): ホバー時
- **Blue 100** (`#dbeafe`): バッジ背景、薄いアクセント面
- **Blue 50** (`#eff6ff`): セクション背景

### Text
- **Primary** (`#1e293b`): 見出し
- **Body** (`#334155`): 本文
- **Secondary** (`#64748b`): 説明文
- **Muted** (`#94a3b8`): プレースホルダー

### Surface
- **Gray 50** (`#f8fafc`): セクション背景
- **Gray 100** (`#f1f5f9`): カード背景（ニュートラル）

### Status
- **Success** (`#16a34a`): 成功
- **Warning** (`#f59e0b`): 警告
- **Error** (`#dc2626`): エラー
- **Info** (`#2563eb`): 情報

### Border
- **Border Default** (`#e2e8f0`): 標準ボーダー
- **Border Strong** (`#cbd5e1`): 強調ボーダー

### Shadow
- **Shadow SM** (`0 1px 2px rgba(0,0,0,0.05)`): 小
- **Shadow MD** (`0 4px 6px rgba(0,0,0,0.07)`): 中
- **Shadow LG** (`0 10px 15px rgba(0,0,0,0.1)`): 大

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", sans-serif`
- **コード・数値**: `"JetBrains Mono", "SF Mono", monospace`

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 44px (2.75rem) | 700 | 1.4 | -0.5px | 0.02em | ヒーロー |
| Display Large | 36px (2.25rem) | 700 | 1.4 | -0.3px | 0.02em | セカンダリ |
| Section Heading | 28px (1.75rem) | 700 | 1.5 | normal | 0.02em | セクション |
| Sub-heading | 22px (1.375rem) | 600 | 1.5 | normal | 0.02em | サブ |
| Body Large | 18px (1.125rem) | 400 | 1.8 | normal | 0.04em | リード |
| Body | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 本文 |
| Body Medium | 16px (1rem) | 500 | 1.8 | normal | 0.04em | 強調 |
| Button | 14px (0.875rem) | 600 | 1.0 | 0.02em | 0.04em | ボタン |
| Caption | 13px (0.8125rem) | 400 | 1.6 | normal | 0.02em | 注釈 |
| Data | 14px (0.875rem) | 500 | 1.4 | normal | — | 数値表示 |

### Japanese Typography Notes
- 堅実な weight 700 見出し + weight 400 本文
- 行間 1.8、字間 0.04em で読みやすさ重視
- 本文最小 15px
- Google Fonts: `Inter` wght@400;500;600;700 + `Noto Sans JP` wght@400;500;700

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#2563eb`
- Text: `#ffffff`
- Padding: 10px 20px
- Radius: 8px
- Font: 14px / weight 600
- Hover: `#1d4ed8`
- Shadow: `0 1px 2px rgba(0,0,0,0.05)`

**Secondary**
- Background: `#ffffff`
- Text: `#2563eb`
- Border: `1px solid #2563eb`
- Padding: 10px 20px
- Radius: 8px
- Hover: background `#eff6ff`

**Ghost**
- Background: transparent
- Text: `#334155`
- Padding: 10px 20px
- Hover: background `#f1f5f9`

### Cards
- Background: `#ffffff`
- Border: `1px solid #e2e8f0`
- Radius: 8px
- Shadow: Shadow SM
- Padding: 24px
- Hover: Shadow MD

### Tables
- Header BG: `#f8fafc`
- Header Text: `#1e293b` / weight 600
- Row Border: `1px solid #e2e8f0`
- Row Hover: `#f8fafc`
- Cell Padding: 12px 16px

### Input Fields
- Background: `#ffffff`
- Border: `1px solid #e2e8f0`
- Radius: 8px
- Padding: 10px 14px
- Focus: border `#2563eb`, shadow `0 0 0 3px rgba(37,99,235,0.15)`
- Label: 14px / weight 500 / `#334155`

### Badge
- Background: `#dbeafe`
- Text: `#1d4ed8`
- Radius: 6px
- Padding: 4px 10px
- Font: 12px / weight 500

### Header / Navigation
- Background: `rgba(255, 255, 255, 0.85)`
- Backdrop: `blur(12px)`
- Position: fixed top, z-index 100
- Height: 64px
- Border-bottom: `1px solid #e2e8f0`
- Nav links: 14px / weight 500 / `#64748b`
- Nav hover: `#1e293b`
- Mobile: hamburger menu icon (`#334155`), slide-in drawer

### Footer
- Background: `#1e293b`
- Text: `#ffffff` (heading), `#94a3b8` (links), `#64748b` (muted)
- Layout: 4-column grid → 1-column mobile
- Padding: 48px 0
- Bottom bar: `border-top: 1px solid #334155`, padding 24px 0
- Link hover: `#ffffff`

### Tabs

**Underline Variant**
- Container border-bottom: `1px solid #e2e8f0`
- Tab text: 14px / weight 500 / `#64748b`
- Active: `#2563eb`, border-bottom `2px solid #2563eb`
- Hover: `#334155`
- Padding: 10px 16px

**Pill Variant**
- Active: background `#2563eb`, text `#ffffff`, radius 9999px
- Inactive: background `#f1f5f9`, text `#64748b`, radius 9999px
- Padding: 6px 16px
- Gap: 4px

### Accordion / FAQ
- Container: background `#ffffff`, border `1px solid #e2e8f0`, radius 8px
- Question: 16px / weight 600 / `#1e293b`, padding 16px 20px
- Answer: 16px / weight 400 / `#334155`, padding 0 20px 16px
- Divider: `1px solid #e2e8f0`
- Chevron: `#64748b`, 20px, rotate 180deg on open
- Hover: background `#f8fafc`

### Table
- Header: background `#f8fafc`, text `#1e293b` / 13px / weight 600 / uppercase
- Header border-bottom: `1px solid #e2e8f0`
- Row border-bottom: `1px solid #e2e8f0`
- Cell padding: 12px 16px
- Row hover: background `#f8fafc`
- Text: 14px / weight 400 / `#334155`

### Pricing Table
- Card: background `#ffffff`, border `1px solid #e2e8f0`, radius 8px, shadow Shadow SM
- Recommended: border `2px solid #2563eb`, badge background `#dbeafe` text `#1d4ed8`
- Plan name: 22px / weight 600 / `#1e293b`
- Price: 36px / weight 700 / `#1e293b`
- Feature list: 16px / weight 400 / `#334155`, checkmark `#2563eb`
- CTA: full-width Primary button, padding 12px 0
- Card padding: 32px

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid #e2e8f0`
- Radius: 8px
- Shadow: Shadow SM
- Padding: 24px
- Quote: 15px / weight 400 / `#334155`, line-height 1.8
- Author name: 14px / weight 600 / `#1e293b`
- Author role: 14px / weight 400 / `#64748b`
- Avatar: 40px, border-radius 50%

### Alert / Notice

**Info**
- Background: `rgba(37, 99, 235, 0.1)`
- Border-left: `4px solid #2563eb`
- Radius: 8px
- Padding: 16px 20px
- Text: 14px / weight 500 / `#1e293b`

**Success**
- Background: `rgba(22, 163, 74, 0.1)`
- Border-left: `4px solid #16a34a`

**Warning**
- Background: `rgba(245, 158, 11, 0.1)`
- Border-left: `4px solid #f59e0b`

### Step / Timeline
- Vertical line: `2px solid #e2e8f0`
- Circle: 32px, background `#2563eb`, text `#ffffff`, border-radius 50%
- Step title: 18px / weight 600 / `#1e293b`
- Step description: 16px / weight 400 / `#334155`
- Gap between steps: 32px

### Checklist
- Checkmark: `#2563eb`, 24px circle background `rgba(37, 99, 235, 0.15)`
- Text: 16px / weight 400 / `#334155`, line-height 2.0
- Gap between items: 8px

### CTA Banner
- Background: `#2563eb`
- Text: 24px / weight 700 / `#ffffff`
- Sub-text: 16px / weight 400 / `rgba(255, 255, 255, 0.9)`
- Button: background `#ffffff`, text `#2563eb`, radius 8px, padding 12px 28px
- Padding: 48px
- Radius: 8px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Alignment: center, flex-wrap
- Transition: opacity 0.3s ease

### Progress Bar
- Track: 6px height, background `#e2e8f0`, radius 3px
- Fill: background `#2563eb`, radius 3px
- Animation: transition width 0.4s ease

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: background `#ffffff`, radius 12px, shadow Shadow LG
- Max-width: 560px
- Padding: 32px
- Close button: 24px, `#64748b`, hover `#1e293b`

### Floating CTA
- Position: fixed, bottom 24px, right 24px
- Background: `#2563eb`
- Text: `#ffffff`, 14px / weight 600
- Radius: 9999px
- Padding: 12px 24px
- Shadow: Shadow MD
- Hover: background `#1d4ed8`
- z-index: 90

## 5. Layout Principles

### Spacing Scale
4px — 8px — 12px — 16px — 20px — 24px — 32px — 40px — 48px — 64px — 80px — 96px

### Grid
- Max width: 1200px
- Columns: 12
- Gutter: 24px

### Whitespace
- セクション間 64px-96px（エレガント系より狭め、情報密度を少し高く）
- カード間 24px

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | border only | テーブル、フラット |
| Level 1 | Shadow SM | カード、入力 |
| Level 2 | Shadow MD | ホバー、ドロップダウン |
| Level 3 | Shadow LG | モーダル |

## 7. Do's and Don'ts

### Do
- ブルーをアクセントに、信頼感を演出
- 整然としたカードグリッドで情報を整理
- テーブルやデータ表示を積極的に使う
- ステータスカラー（成功/警告/エラー）を適切に使い分ける
- アイコンは Lucide / Heroicons のアウトライン系

### Don't
- 丸すぎるデザイン（radius 16px以上）にしない
- ポップな色を使わない
- 装飾的なグラデーションを使わない
- 見出しに weight 800 以上を使わない
- カジュアルすぎるフォント（丸ゴシック等）を使わない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、見出し 28px |
| Tablet | 768-1024px | 2列、見出し 32px |
| Desktop | > 1024px | 12列、見出し 44px |

## 9. Agent Prompt Guide

```
Background: #ffffff
Surface: #f8fafc
Accent: #2563eb
Heading: #1e3a5f
Body: #334155
Secondary: #64748b
Border: #e2e8f0

Heading: Inter 700 (EN) + Noto Sans JP 700 (JP)
Body: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 8px
Max width: 1200px
Section gap: 64-96px
```
