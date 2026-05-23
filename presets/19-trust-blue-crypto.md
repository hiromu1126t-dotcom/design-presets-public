# DESIGN.md --- Trust Blue Crypto

クリーンで信頼感のある暗号資産プラットフォーム向けデザイン。深い青(`#0052ff`)を唯一のブランドアクセントとし、白と近黒のバイナリパレットで金融グレードの信頼性を表現する。ピル型CTAとダーク/ライトセクションの交互配置が特徴。

## 1. Visual Theme & Atmosphere

白い背景とニアブラック(`#0a0b0d`)のダークセクションを交互に配置し、プロフェッショナルな金融インターフェースを構築。ディープブルー(`#0052ff`)は機能的インタラクション要素にのみ使用し、装飾的には使わない。56pxラディウスのピル型CTAがブランドの一貫性を担う。

**Key Characteristics:**
- ディープブルー(`#0052ff`)を唯一のブランドアクセントとして使用
- 56pxラディウスのピル型ボタンとホバー時のライトブルー遷移
- ニアブラック(`#0a0b0d`)ダークセクション + ホワイトライトセクション
- クールグレー(`#eef0f3`)のセカンダリサーフェス
- ディスプレイ見出しの行間1.00 --- 超タイト
- 一部ボタンラベルで `text-transform: lowercase` を採用

## 2. Color Palette & Roles

### Primary
- **Deep Blue** (`#0052ff`): プライマリブランド、リンク、CTAボーダー
- **Pure White** (`#ffffff`): メインライトサーフェス
- **Near Black** (`#0a0b0d`): テキスト、ダークセクション背景
- **Cool Gray Surface** (`#eef0f3`): セカンダリボタン背景

### Interactive
- **Hover Blue** (`#578bfa`): ボタンホバー背景
- **Link Blue** (`#0667d0`): セカンダリリンク色
- **Muted Blue** (`#5b616e`): ボーダー色（20%透明度）

### Surface
- **Dark Card** (`#282b31`): ダークボタン/カード背景
- **Light Surface** (`rgba(247,247,247,0.88)`): 微細なサーフェス

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "Hiragino Kaku Gothic ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", "Hiragino Kaku Gothic ProN", sans-serif`
- **コード・数値**: `"Source Code Pro", "SF Mono", monospace`
- font-family 指定順: 英語フォント → 日本語フォント（英数字に英語フォントを適用）

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 80px (5rem) | 400 | 1.4 | normal | 0.02em | 最大見出し |
| Display Secondary | 64px (4rem) | 400 | 1.4 | normal | 0.02em | セカンダリ見出し |
| Display Third | 52px (3.25rem) | 400 | 1.4 | normal | 0.02em | サード見出し |
| Section Heading | 36px (2.25rem) | 400 | 1.5 | normal | 0.03em | セクション見出し |
| Card Title | 32px (2rem) | 400 | 1.5 | normal | 0.03em | カード見出し |
| Feature Title | 18px (1.125rem) | 600 | 1.6 | normal | 0.04em | 特徴強調 |
| Body Bold | 16px (1rem) | 700 | 1.8 | normal | 0.04em | 強調本文 |
| Body | 18px (1.125rem) | 400 | 1.8 | normal | 0.04em | 標準本文 |
| Body Small | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 二次本文 |
| Button | 16px (1rem) | 600 | 1.2 | 0.16px | 0.04em | ボタンラベル |
| Caption | 14px (0.875rem) | 600-700 | 1.7 | normal | 0.02em | メタデータ |
| Small | 13px (0.8125rem) | 600 | 1.7 | normal | 0.02em | タグ |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `Inter` wght@400;600;700 + `Noto Sans JP` wght@400;700

## 4. Component Stylings

### Buttons

**Primary Pill (56px radius)**
- Background: `#eef0f3` or `#282b31`
- Radius: 56px
- Border: `1px solid` matching background
- Hover: `#578bfa` (light blue)
- Focus: `2px solid black` outline

**Full Pill (100000px radius)**
- 最大ピル形状に使用

**Blue Bordered**
- Border: `1px solid #0052ff`
- Background: transparent

### Cards & Containers
- Radius: 8px--40px range
- Borders: `1px solid rgba(91,97,110,0.2)`

### Header / Navigation
- Background: `rgba(255,255,255,0.85)`, `backdrop-filter: blur(12px)`
- Position: `fixed`, top 0, `z-index: 100`, height 64px
- Nav links: 14px weight 500, `#5b616e`, hover `#0a0b0d`
- CTA in nav: Primary Pill (56px radius), `#eef0f3` bg
- Mobile: ハンバーガーメニュー、576px 以下で切替

### Footer
- Background: `#0a0b0d`
- Text: `#ffffff`, リンク `#578bfa`
- Layout: 4カラムグリッド → モバイル1カラム
- Bottom bar: `border-top: 1px solid rgba(91,97,110,0.2)`
- Padding: 48px 0

### Tabs

**Underline Variant**
- Border-bottom: `2px solid transparent`（非アクティブ）
- Active: `border-bottom: 2px solid #0052ff`
- Text: 14px weight 500, `#5b616e`、active `#0a0b0d`

**Pill Variant**
- Active: background `#0052ff`, text `#ffffff`
- Inactive: background `#eef0f3`, text `#5b616e`
- Radius: 9999px
- Padding: 8px 16px

### Accordion / FAQ
- Container: `1px solid rgba(91,97,110,0.2)`, radius 8px
- Question: 16px weight 600, `#0a0b0d`
- Answer: 16px weight 400, `#5b616e`, line-height 1.8
- Chevron: `#5b616e`, 回転アニメーション
- Divider: `1px solid rgba(91,97,110,0.2)`
- Padding: 16px 20px

### Table
- Header bg: `#eef0f3`
- Header text: 13px weight 600 uppercase, `#5b616e`
- Row border: `1px solid rgba(91,97,110,0.2)`
- Row hover: `rgba(0,82,255,0.04)`
- Cell padding: 12px 16px

### Pricing Table
- Card: `1px solid rgba(91,97,110,0.2)`, radius 8px
- Recommended: `border: 2px solid #0052ff`, バッジ `#0052ff` bg + `#ffffff` text
- Price: 36px weight 700, `#0a0b0d`
- Feature list: checkmark `#0052ff`, 16px weight 400
- CTA: フル幅 Primary Pill (56px radius)

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid rgba(91,97,110,0.2)`, radius 8px
- Quote: 15px weight 400, `#0a0b0d`, line-height 1.8
- Author: 14px weight 600, `#0a0b0d`
- Avatar: 40px, `border-radius: 50%`

### Alert / Notice

**Info**
- Background: `rgba(0,82,255,0.1)`
- Border-left: `4px solid #0052ff`
- Radius: 8px
- Text: 14px weight 500, `#0a0b0d`

**Success**
- Background: `rgba(0,180,80,0.1)`
- Border-left: `4px solid #00b450`

**Warning**
- Background: `rgba(255,180,0,0.1)`
- Border-left: `4px solid #ffb400`

### Step / Timeline
- Vertical line: `2px solid rgba(91,97,110,0.2)`
- Circle: 32px, background `#0052ff`, text `#ffffff`
- Step title: 18px weight 600, `#0a0b0d`
- Step body: 16px weight 400, `#5b616e`

### Checklist
- Checkmark: `#0052ff` icon
- Circle bg: `rgba(0,82,255,0.15)`, 24px
- Text: 16px weight 400, `#0a0b0d`, line-height 2.0

### CTA Banner
- Background: `#0052ff`
- Heading: 24px weight 700, `#ffffff`
- Button: `#ffffff` bg, `#0052ff` text, 56px radius
- Padding: 48px

### Logo Bar
- Filter: `grayscale(1)`, opacity `0.5` → hover `1.0`
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `rgba(91,97,110,0.2)`, radius 3px
- Fill: `#0052ff`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Card: `#ffffff` bg, radius 12px
- Shadow: none（ミニマルシャドウシステム準拠）
- Max-width: 560px
- Padding: 32px

### Floating CTA
- Position: fixed, bottom-right (24px offset)
- Background: `#0052ff`
- Text: `#ffffff`, 14px weight 600
- Radius: 9999px
- Padding: 12px 24px
- Shadow: none

## 5. Layout Principles

### Spacing System
- Base: 8px
- Scale: 1px, 3px, 4px, 5px, 6px, 8px, 10px, 12px, 15px, 16px, 20px, 24px, 25px, 32px, 48px

### Border Radius Scale
- Small (4px--8px): 記事リンク、小カード
- Standard (12px--16px): カード、メニュー
- Large (24px--32px): フィーチャーコンテナ
- XL (40px): 大型ボタン/コンテナ
- Pill (56px): プライマリCTA
- Full (100000px): 最大ピル

### Grid
- Max width: 1200px
- Columns: 12
- Gutter: 24px
- Margin (mobile): 20px
- Margin (desktop): auto center

## 6. Depth & Elevation

ミニマルシャドウシステム --- 深度はダーク/ライトセクションのカラーコントラストで表現。

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | フラットな要素 |
| Level 1 | ダーク/ライトセクションのコントラスト | 全体の深度表現 |

## 7. Do's and Don'ts

### Do
- ディープブルー(#0052ff)はインタラクティブ要素にのみ使用
- CTAボタンは56px以上のラディウスを適用
- ダーク(#0a0b0d)とホワイトセクションを交互に配置
- 数値・金額表示には等幅数字を使用

### Don't
- ブルーを装飾的に使わない --- 機能的用途のみ
- CTAにシャープコーナーを使わない --- 56px最低
- ダーク/ライトの二値構造を崩さない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 576px | 1列、見出し縮小 |
| Tablet | 576-768px | 2列開始 |
| Desktop | 768-1280px | 標準デスクトップ |
| Large | > 1280px | フルレイアウト |

- タッチターゲット最小 44px x 44px
- モバイルでは見出しサイズをデスクトップの 0.67 倍

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Primary: #0052ff
Dark surface: #0a0b0d
Background: #ffffff
Secondary surface: #eef0f3
Hover: #578bfa
Text: #0a0b0d

Heading font: Inter 400 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 56px (buttons), 8-40px (cards)
Max width: 1200px
Section gap: 64-96px
```
