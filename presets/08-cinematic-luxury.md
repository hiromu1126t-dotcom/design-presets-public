# DESIGN.md — Cinematic Luxury

シネマティックな黒背景にプロダクトが浮かび上がるラグジュアリーデザイン。余白が広く、要素は少なく、一つ一つが「展示」されるような空間。高級商材、ブランド、自動車、不動産、ジュエリー向き。

## 1. Visual Theme & Atmosphere

純黒のキャンバスに製品やサービスが美術館の展示のように配置される。UIは完全に透明化し、コンテンツだけが存在する。ライト/ダークセクションの交互配置で映画的なペーシングを作る。

**Key Characteristics:**
- 純黒 + ライトグレーのセクション交互配置
- SF Pro 系のクリーンなフォント
- 単一のブルーアクセント（インタラクティブのみ）
- 極めて広い余白
- pill shape のCTA

## 2. Color Palette & Roles

### Primary
- **Pure Black** (`#000000`): ヒーロー背景、没入セクション
- **Light Gray** (`#f5f5f7`): ライトセクション背景
- **Near Black** (`#1d1d1f`): ライトセクションのテキスト

### Interactive
- **Action Blue** (`#0071e3`): CTA背景、フォーカス
- **Link Blue** (`#0066cc`): テキストリンク
- **Bright Blue** (`#2997ff`): ダーク背景でのリンク

### Text
- **White** (`#ffffff`): ダーク背景のテキスト
- **Near Black** (`#1d1d1f`): ライト背景の見出し・本文
- **Black 80%** (`rgba(0,0,0,0.8)`): 二次テキスト
- **Black 48%** (`rgba(0,0,0,0.48)`): 三次テキスト

### Surface
- **Dark Surface** (`#272729`): ダークセクションのカード
- **Dark Surface 2** (`#28282a`): ダークカードのバリエーション

### Shadow
- **Subtle** (`0 2px 10px rgba(0,0,0,0.05)`): ライトセクション
- **Dark Subtle** (`0 2px 10px rgba(0,0,0,0.3)`): ダークセクション

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, "Helvetica Neue", sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", sans-serif`

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 56px (3.5rem) | 600 | 1.2 | -0.28px | 0.02em | シネマティック見出し |
| Display Large | 48px (3rem) | 600 | 1.3 | -0.24px | 0.02em | セカンダリ |
| Section Heading | 40px (2.5rem) | 600 | 1.3 | -0.2px | 0.02em | セクション |
| Sub-heading | 28px (1.75rem) | 600 | 1.4 | normal | 0.02em | サブ |
| Body Large | 21px (1.3125rem) | 400 | 1.7 | normal | 0.04em | リード |
| Body | 17px (1.0625rem) | 400 | 1.7 | -0.01em | 0.04em | 本文 |
| Button | 17px (1.0625rem) | 400 | 1.0 | -0.01em | 0.04em | ボタン |
| Caption | 14px (0.875rem) | 400 | 1.6 | normal | 0.02em | 注釈 |
| Label | 12px (0.75rem) | 600 | 1.0 | 0.06em | 0.08em | ラベル |

### Japanese Typography Notes
- weight 600 を中心に使用（700は太すぎ、400は弱すぎ）
- 日本語見出しサイズは英語 × 0.85（字面が大きいため）
- 行間 1.7 以上
- ダーク背景での日本語は `font-weight: 400` 以上（300は禁止）
- `-webkit-font-smoothing: antialiased` 全体適用

## 4. Component Stylings

### Buttons

**Primary CTA**
- Background: `#0071e3`
- Text: `#ffffff`
- Padding: 12px 28px
- Radius: 980px（pill shape）
- Font: 17px / weight 400
- Hover: `#0077ed`

**Dark CTA**
- Background: `#1d1d1f`
- Text: `#ffffff`
- Padding: 12px 28px
- Radius: 980px
- Hover: `#333336`

**Light CTA（ダークセクション用）**
- Background: `#ffffff`
- Text: `#1d1d1f`
- Padding: 12px 28px
- Radius: 980px

**Text Link**
- Color: `#0066cc`（ライト背景）/ `#2997ff`（ダーク背景）
- Hover: underline
- Font: 同サイズ、同ウェイト

### Cards
- **ライトセクション**: bg `#ffffff`, radius 16px, shadow subtle
- **ダークセクション**: bg `#272729`, radius 16px, border none

### Sections
- フルブリードで画面幅いっぱい
- コンテンツは中央寄せ max-width 内
- ダーク / ライト交互配置
- 各セクションに十分な上下パディング（80-120px）

### Header / Navigation
- Background: `rgba(0, 0, 0, 0.7)` (dark section) / `rgba(245, 245, 247, 0.8)` (light section)
- Backdrop: `blur(12px)`
- Position: fixed top, z-index 100
- Height: 64px
- Nav links: 14px / weight 500 / `rgba(0,0,0,0.48)` (light bg) / `rgba(255,255,255,0.7)` (dark bg)
- Nav hover: `#1d1d1f` (light bg) / `#ffffff` (dark bg)
- Mobile: hamburger menu icon, slide-in overlay

### Footer
- Background: `#000000`
- Text: `#ffffff` (heading), `rgba(255,255,255,0.7)` (links), `rgba(255,255,255,0.48)` (muted)
- Layout: 4-column grid → 1-column mobile
- Padding: 80px 0
- Bottom bar: `border-top: 1px solid rgba(255,255,255,0.12)`, padding 24px 0
- Link hover: `#ffffff`

### Tabs

**Underline Variant**
- Container border-bottom: `1px solid rgba(0,0,0,0.1)` (light) / `1px solid rgba(255,255,255,0.12)` (dark)
- Tab text: 14px / weight 500 / `rgba(0,0,0,0.48)`
- Active: `#0071e3`, border-bottom `2px solid #0071e3`
- Hover: `#1d1d1f`
- Padding: 10px 16px

**Pill Variant**
- Active: background `#0071e3`, text `#ffffff`, radius 9999px
- Inactive: background `#f5f5f7` (light) / `#272729` (dark), text `rgba(0,0,0,0.48)`, radius 9999px
- Padding: 6px 16px
- Gap: 4px

### Accordion / FAQ
- Container: background `#ffffff` (light) / `#272729` (dark), radius 16px
- Border: none (dark) / `1px solid rgba(0,0,0,0.06)` (light)
- Question: 16px / weight 600 / `#1d1d1f` (light) / `#ffffff` (dark), padding 16px 24px
- Answer: 16px / weight 400 / `rgba(0,0,0,0.8)` (light) / `rgba(255,255,255,0.7)` (dark), padding 0 24px 16px
- Chevron: `rgba(0,0,0,0.48)`, 20px, rotate 180deg on open
- Hover: subtle background shift

### Table
- Header: background `#f5f5f7` (light) / `#272729` (dark)
- Header text: 13px / weight 600 / uppercase / `#1d1d1f` (light) / `#ffffff` (dark)
- Row border-bottom: `1px solid rgba(0,0,0,0.06)` (light) / `1px solid rgba(255,255,255,0.06)` (dark)
- Cell padding: 12px 16px
- Row hover: `rgba(0,0,0,0.02)` (light) / `rgba(255,255,255,0.04)` (dark)
- Text: 14px / weight 400

### Pricing Table
- Card: background `#ffffff` (light) / `#272729` (dark), radius 16px
- Shadow: subtle (light) / none (dark)
- Recommended: border `2px solid #0071e3`, badge background `#0071e3` text `#ffffff`, radius 980px
- Plan name: 28px / weight 600 / `#1d1d1f`
- Price: 36px / weight 700 / `#1d1d1f`
- Feature list: 16px / weight 400 / `rgba(0,0,0,0.8)`, checkmark `#0071e3`
- CTA: full-width pill button (radius 980px), padding 12px 0
- Card padding: 40px

### Testimonial Card
- Background: `#ffffff` (light) / `#272729` (dark)
- Radius: 16px
- Shadow: subtle (light) / none (dark)
- Padding: 32px
- Quote: 15px / weight 400 / `rgba(0,0,0,0.8)` (light) / `rgba(255,255,255,0.7)` (dark), line-height 1.7
- Author name: 14px / weight 600 / `#1d1d1f` (light) / `#ffffff` (dark)
- Author role: 14px / weight 400 / `rgba(0,0,0,0.48)`
- Avatar: 40px, border-radius 50%

### Alert / Notice

**Info**
- Background: `rgba(0, 113, 227, 0.1)`
- Border-left: `4px solid #0071e3`
- Radius: 16px
- Padding: 16px 24px
- Text: 14px / weight 500 / `#1d1d1f`

**Success**
- Background: `rgba(52, 199, 89, 0.1)`
- Border-left: `4px solid #34c759`

**Warning**
- Background: `rgba(255, 159, 10, 0.1)`
- Border-left: `4px solid #ff9f0a`

### Step / Timeline
- Vertical line: `2px solid rgba(0,0,0,0.08)` (light) / `2px solid rgba(255,255,255,0.1)` (dark)
- Circle: 32px, background `#0071e3`, text `#ffffff`, border-radius 50%
- Step title: 18px / weight 600 / `#1d1d1f`
- Step description: 16px / weight 400 / `rgba(0,0,0,0.8)`
- Gap between steps: 40px

### Checklist
- Checkmark: `#0071e3`, 24px circle background `rgba(0, 113, 227, 0.15)`
- Text: 16px / weight 400 / `#1d1d1f`, line-height 2.0
- Gap between items: 8px

### CTA Banner
- Background: `#0071e3`
- Text: 24px / weight 700 / `#ffffff`
- Sub-text: 16px / weight 400 / `rgba(255, 255, 255, 0.9)`
- Button: background `#ffffff`, text `#0071e3`, radius 980px, padding 12px 28px
- Padding: 60px
- Radius: 16px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Alignment: center, flex-wrap
- Transition: opacity 0.3s ease

### Progress Bar
- Track: 6px height, background `rgba(0,0,0,0.06)` (light) / `rgba(255,255,255,0.1)` (dark), radius 3px
- Fill: background `#0071e3`, radius 3px
- Animation: transition width 0.4s ease

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: background `#ffffff`, radius 20px, shadow `0 8px 30px rgba(0,0,0,0.1)`
- Max-width: 560px
- Padding: 40px
- Close button: 24px, `rgba(0,0,0,0.48)`, hover `#1d1d1f`

### Floating CTA
- Position: fixed, bottom 24px, right 24px
- Background: `#0071e3`
- Text: `#ffffff`, 17px / weight 400
- Radius: 980px
- Padding: 12px 28px
- Shadow: `0 8px 30px rgba(0,0,0,0.1)`
- Hover: `#0077ed`
- z-index: 90

## 5. Layout Principles

### Spacing Scale
4px — 8px — 16px — 24px — 32px — 48px — 80px — 120px — 160px

### Grid
- Max width: 1024px（狭めでプレミアム感）
- Columns: 12
- Gutter: 24px

### Whitespace
- セクション間 120px-160px（映画的な間）
- テキストブロック最大幅 720px
- 要素数を少なく、1セクション1メッセージ
- 画像は全幅 or 大きく配置（プロダクトが主役）

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | デフォルト（フラットが基本） |
| Level 1 | `0 2px 10px rgba(0,0,0,0.05)` | ライトセクションのカード |
| Level 2 | `0 8px 30px rgba(0,0,0,0.1)` | フィーチャー要素 |

- ダークセクションでは影を使わない（暗い上に影は見えない。ボーダーも不要）
- ライトセクションでも影は最小限

## 7. Do's and Don'ts

### Do
- 1セクション1メッセージで映画的なペーシング
- プロダクト写真は大きく、余白をたっぷり
- ダーク/ライトセクションを交互に
- pill shape ボタンで柔らかく誘導
- テキストは短く、インパクト重視

### Don't
- 情報を詰め込まない
- 明るい色のアクセント（黄色、オレンジ等）を使わない
- 装飾的なボーダーやシャドウを使わない
- ダークセクションで低コントラストのテキストを使わない
- 小さな画像を並べない（大きく見せる）

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 768px | 1列、見出し 32px、セクション padding 60px |
| Tablet | 768-1024px | 見出し 40px |
| Desktop | > 1024px | max-width 1024px、見出し 56px |

- 画像はモバイルでもフルブリード維持
- ボタンはモバイルでも pill shape 維持（full-width にしない）

## 9. Agent Prompt Guide

```
Dark Section: #000000 bg, #ffffff text
Light Section: #f5f5f7 bg, #1d1d1f text
Accent: #0071e3
Link (dark): #2997ff
Link (light): #0066cc

Heading: Inter 600 (EN) + Noto Sans JP 600 (JP)
Body: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 980px (buttons) / 16px (cards)
Max width: 1024px
Section padding: 80-120px
```
