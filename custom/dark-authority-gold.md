# DESIGN.md — Dark Authority Gold

> ダーク背景×ゴールドアクセントで権威性と希少性を演出する書籍・情報商材LP向けデザインシステム。
> 深い紺黒の背景にゴールドとマゼンタのグラデーションCTAが映える、ダイレクトレスポンス特化デザイン。
> 書籍販売・情報商材・高単価オファー・FB広告LP に最適。

---

## 1. Visual Theme & Atmosphere

- **テーマ**: ダーク基調 + ライトセクション交互
- **雰囲気**: 権威的・高級感・希少性・緊急性
- **トーン**: 深い紺黒がプロフェッショナルな信頼感を、ゴールドが価値と希少性を、マゼンタが行動喚起を伝える
- **ファーストビュー**: ダークグラデーション背景に商品画像 + ゴールド見出し + ピル型グラデーションCTA
- **セクション切替**: ダーク → ライトピンク → ダーク → 白 → ダーク のリズムで飽きさせない
- **キーワード**: Bold, Premium, Scarcity, Direct Response

---

## 2. Color Palette & Roles

### Primary Colors

| Role | Color | HEX | Usage |
|------|-------|-----|-------|
| Background (ダーク) | `rgb(13,13,43)` | `#0D0D2B` | メインダークセクション背景 |
| Background (ディープネイビー) | `rgb(20,20,60)` | `#14143C` | ヒーロー、フッター |
| Background (ライトピンク) | `rgb(255,245,248)` | `#FFF5F8` | ライトアクセントセクション |
| Background (白) | `rgb(255,255,255)` | `#FFFFFF` | カード背景、ライトセクション |
| Background (ライトグレー) | `rgb(248,248,250)` | `#F8F8FA` | サブセクション背景 |
| Accent (ゴールド) | `rgb(245,197,24)` | `#F5C518` | 見出しハイライト、星評価、価格強調 |
| Accent (マゼンタ) | `rgb(233,30,140)` | `#E91E8C` | CTA、バッジ、注目ポイント |
| Accent (ディープピンク) | `rgb(200,20,100)` | `#C81464` | CTAグラデーション終点 |
| Text (White) | `rgb(255,255,255)` | `#FFFFFF` | ダーク背景上の本文 |
| Text (LightGray) | `rgb(200,200,210)` | `#C8C8D2` | ダーク背景上のサブテキスト |
| Text (Dark) | `rgb(34,34,34)` | `#222222` | ライトセクションの本文 |
| Text (Gray) | `rgb(102,102,102)` | `#666666` | キャプション、注記 |
| Border (Dark) | `rgb(40,40,80)` | `#282850` | ダークセクションの区切り |
| Border (Light) | `rgb(230,230,235)` | `#E6E6EB` | ライトセクションの区切り |
| Gradient (CTA) | — | `#E91E8C → #F5C518` | CTAボタングラデーション |
| Gradient (Hero BG) | — | `#0D0D2B → #1A1A4E` | ヒーロー背景グラデーション |

### カラー使い分けルール
- **CTA**: マゼンタ→ゴールド グラデーション + 白テキスト + ボールドシャドウ
- **見出しハイライト**: ゴールド `#F5C518` でキーワードを強調
- **価格・数字**: ゴールドまたはマゼンタで大きく表示
- **ダークセクション**: `#0D0D2B` 背景 + 白テキスト
- **ライトセクション**: `#FFF5F8` or `#FFFFFF` 背景 + ダークテキスト
- **バッジ（おすすめ等）**: マゼンタ背景 + 白テキスト
- **取り消し線価格**: `#999` + text-decoration: line-through
- **割引バッジ**: ゴールド背景 + ダークテキスト

---

## 3. Typography Rules

### フォントスタック

```css
--font-heading: 'Inter', 'Noto Sans JP', sans-serif;
--font-body: 'Inter', 'Noto Sans JP', sans-serif;
--font-accent: 'Inter', 'Noto Sans JP', sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### 階層テーブル

| Level | Tag | Size (desktop) | Size (mobile) | Weight | Line-Height | Letter-Spacing | Color |
|-------|-----|-----------------|---------------|--------|-------------|----------------|-------|
| Hero Heading | h1 | 48px | 28px | 900 | 1.2 | 0.02em | #FFFFFF / ゴールドアクセント |
| Section Heading | h2 | 36px | 24px | 800 | 1.3 | 0.02em | #FFFFFF or #222222 |
| Sub Heading | h3 | 24px | 20px | 700 | 1.4 | 0.02em | #FFFFFF or #222222 |
| Card Title | h4 | 20px | 18px | 700 | 1.4 | 0.01em | #222222 |
| Body | p | 16px | 15px | 400 | 1.8 | 0.04em | #FFFFFF or #222222 |
| Small / Caption | small | 14px | 13px | 400 | 1.6 | 0.03em | #C8C8D2 or #666666 |
| Price (大) | span | 48px | 32px | 900 | 1.1 | -0.02em | #F5C518 |
| Price (通常) | span | 20px | 16px | 400 | 1.4 | 0em | #999999 + line-through |

### 日本語タイポグラフィルール
- 見出しフォント: `Noto Sans JP` weight 700-900
- 本文行間: `1.8`（日本語の可読性確保）
- 本文字間: `0.04em`（負の値は使わない）
- 本文最小サイズ: `16px`
- `font-display: swap` を全Webフォントに指定
- 英語フォント（Inter）を `font-family` の先頭に配置

---

## 4. Component Stylings

### Buttons

#### Primary Button (CTA)
```css
.btn-primary {
  background: linear-gradient(135deg, #E91E8C 0%, #F5C518 100%);
  color: #FFFFFF;
  font-weight: 800;
  font-size: 18px;
  padding: 18px 48px;
  border: none;
  border-radius: 9999px;
  box-shadow: 0 4px 20px rgba(233, 30, 140, 0.4);
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.05em;
}
.btn-primary:hover {
  box-shadow: 0 6px 28px rgba(233, 30, 140, 0.55);
  transform: translateY(-2px);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: transparent;
  color: #F5C518;
  font-weight: 700;
  font-size: 16px;
  padding: 14px 36px;
  border: 2px solid #F5C518;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-secondary:hover {
  background: #F5C518;
  color: #0D0D2B;
}
```

#### Ghost Button
```css
.btn-ghost {
  background: transparent;
  color: #FFFFFF;
  font-weight: 600;
  font-size: 14px;
  padding: 10px 24px;
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 9999px;
  cursor: pointer;
}
.btn-ghost:hover {
  border-color: #F5C518;
  color: #F5C518;
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  border: 1px solid #E6E6EB;
}
/* ダーク背景上のカード */
.card--on-dark {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(8px);
  color: #FFFFFF;
}
```

### Input Fields

```css
.input {
  background: #FFFFFF;
  border: 1px solid #E6E6EB;
  border-radius: 8px;
  padding: 14px 16px;
  font-size: 16px;
  color: #222222;
  transition: border-color 0.2s;
}
.input:focus {
  border-color: #E91E8C;
  outline: none;
  box-shadow: 0 0 0 3px rgba(233, 30, 140, 0.15);
}
/* ダーク背景上 */
.input--on-dark {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
  color: #FFFFFF;
}
```

### Badge / Pill

```css
.badge {
  display: inline-block;
  background: #E91E8C;
  color: #FFFFFF;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 9999px;
  letter-spacing: 0.05em;
}
.badge--gold {
  background: #F5C518;
  color: #0D0D2B;
}
.badge--discount {
  background: linear-gradient(135deg, #E91E8C, #F5C518);
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 800;
  padding: 6px 18px;
}
```

### Header / Navigation

```css
.header {
  background: #0D0D2B;
  padding: 16px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.header__logo {
  color: #FFFFFF;
  font-weight: 800;
  font-size: 20px;
}
.header__nav a {
  color: #C8C8D2;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s;
}
.header__nav a:hover {
  color: #F5C518;
}
```

### Footer

```css
.footer {
  background: #0A0A20;
  color: #C8C8D2;
  padding: 48px 0 24px;
  font-size: 13px;
}
.footer a {
  color: #C8C8D2;
  text-decoration: none;
}
.footer a:hover {
  color: #F5C518;
}
.footer__copyright {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 24px;
  margin-top: 32px;
  text-align: center;
  font-size: 12px;
  color: #888;
}
```

### Tabs (Underline)

```css
.tab {
  color: #C8C8D2;
  font-weight: 600;
  padding: 12px 24px;
  border-bottom: 2px solid transparent;
  cursor: pointer;
}
.tab--active {
  color: #F5C518;
  border-bottom-color: #F5C518;
}
```

### Tabs (Pill)

```css
.tab-pill {
  background: rgba(255, 255, 255, 0.06);
  color: #C8C8D2;
  padding: 10px 24px;
  border-radius: 9999px;
  font-weight: 600;
  cursor: pointer;
}
.tab-pill--active {
  background: linear-gradient(135deg, #E91E8C, #F5C518);
  color: #FFFFFF;
}
```

### Accordion / FAQ

```css
.accordion {
  border: 1px solid #E6E6EB;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 12px;
}
.accordion__header {
  background: #FFFFFF;
  padding: 20px 24px;
  font-weight: 700;
  font-size: 16px;
  color: #222222;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.accordion__header::after {
  content: '▼';
  font-size: 12px;
  color: #E91E8C;
  transition: transform 0.2s;
}
.accordion--open .accordion__header::after {
  transform: rotate(180deg);
}
.accordion__body {
  padding: 0 24px 20px;
  font-size: 15px;
  line-height: 1.8;
  color: #666666;
}
/* ダーク背景用 */
.accordion--dark {
  border-color: rgba(255, 255, 255, 0.1);
}
.accordion--dark .accordion__header {
  background: rgba(255, 255, 255, 0.04);
  color: #FFFFFF;
}
.accordion--dark .accordion__body {
  color: #C8C8D2;
}
```

### Table

```css
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th {
  background: #0D0D2B;
  color: #F5C518;
  padding: 14px 20px;
  font-weight: 700;
  font-size: 14px;
  text-align: left;
}
.table td {
  padding: 14px 20px;
  border-bottom: 1px solid #E6E6EB;
  font-size: 15px;
  color: #222222;
}
.table tr:nth-child(even) td {
  background: #F8F8FA;
}
```

### Pricing Table

```css
.pricing-card {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 32px;
  text-align: center;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  border: 1px solid #E6E6EB;
  position: relative;
}
.pricing-card--featured {
  border: 2px solid #E91E8C;
  box-shadow: 0 8px 40px rgba(233, 30, 140, 0.2);
  transform: scale(1.05);
}
.pricing-card__badge {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #E91E8C, #F5C518);
  color: #FFFFFF;
  font-size: 13px;
  font-weight: 800;
  padding: 6px 24px;
  border-radius: 9999px;
}
.pricing-card__price {
  font-size: 48px;
  font-weight: 900;
  color: #222222;
}
.pricing-card__price-currency {
  font-size: 20px;
  font-weight: 700;
}
.pricing-card__original-price {
  font-size: 18px;
  color: #999;
  text-decoration: line-through;
}
```

### Testimonial Card

```css
.testimonial {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 28px;
}
.testimonial__text {
  font-size: 15px;
  line-height: 1.8;
  color: #FFFFFF;
  font-style: italic;
}
.testimonial__author {
  margin-top: 16px;
  font-size: 14px;
  font-weight: 700;
  color: #F5C518;
}
/* ライト背景用 */
.testimonial--light {
  background: #FFFFFF;
  border-color: #E6E6EB;
}
.testimonial--light .testimonial__text {
  color: #222222;
}
.testimonial--light .testimonial__author {
  color: #E91E8C;
}
```

### Alert / Notice

```css
/* Info */
.alert--info {
  background: rgba(245, 197, 24, 0.1);
  border-left: 4px solid #F5C518;
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
  color: #222222;
  font-size: 15px;
}
/* Success */
.alert--success {
  background: rgba(46, 204, 113, 0.1);
  border-left: 4px solid #2ECC71;
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
  color: #222222;
}
/* Warning */
.alert--warning {
  background: rgba(233, 30, 140, 0.08);
  border-left: 4px solid #E91E8C;
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
  color: #222222;
}
```

### Step / Timeline

```css
.step {
  display: flex;
  gap: 20px;
  margin-bottom: 32px;
}
.step__number {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #E91E8C, #F5C518);
  color: #FFFFFF;
  font-weight: 900;
  font-size: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.step__content h4 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 6px;
}
.step__content p {
  font-size: 15px;
  color: #666666;
  line-height: 1.8;
}
```

### Checklist

```css
.checklist li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 15px;
  line-height: 1.7;
}
.checklist li::before {
  content: '✔';
  color: #F5C518;
  font-weight: 700;
  flex-shrink: 0;
}
/* ダーク背景用 */
.checklist--dark li {
  color: #FFFFFF;
}
```

### CTA Banner

```css
.cta-banner {
  background: linear-gradient(135deg, #14143C 0%, #0D0D2B 50%, #1A0A2E 100%);
  padding: 64px 32px;
  text-align: center;
  border-radius: 0;
}
.cta-banner__heading {
  font-size: 32px;
  font-weight: 900;
  color: #FFFFFF;
  margin-bottom: 8px;
}
.cta-banner__heading span {
  color: #F5C518;
}
.cta-banner__sub {
  color: #C8C8D2;
  font-size: 16px;
  margin-bottom: 32px;
}
```

### Logo Bar

```css
.logo-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 48px;
  padding: 32px 0;
  flex-wrap: wrap;
}
.logo-bar img {
  height: 32px;
  opacity: 0.5;
  filter: grayscale(100%);
  transition: all 0.3s;
}
.logo-bar img:hover {
  opacity: 1;
  filter: grayscale(0%);
}
```

### Progress Bar

```css
.progress {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 9999px;
  height: 8px;
  overflow: hidden;
}
.progress__fill {
  height: 100%;
  background: linear-gradient(90deg, #E91E8C, #F5C518);
  border-radius: 9999px;
  transition: width 0.6s ease;
}
```

### Modal / Dialog

```css
.modal-overlay {
  background: rgba(13, 13, 43, 0.85);
  backdrop-filter: blur(4px);
}
.modal {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 40px;
  max-width: 520px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}
.modal__close {
  color: #999;
  font-size: 24px;
  cursor: pointer;
}
.modal__close:hover {
  color: #E91E8C;
}
```

### Floating CTA

```css
.floating-cta {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 999;
  background: linear-gradient(135deg, #E91E8C, #F5C518);
  color: #FFFFFF;
  font-weight: 800;
  font-size: 16px;
  padding: 16px 32px;
  border-radius: 9999px;
  box-shadow: 0 8px 32px rgba(233, 30, 140, 0.45);
  cursor: pointer;
  transition: all 0.3s;
  border: none;
}
.floating-cta:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 40px rgba(233, 30, 140, 0.6);
}
```

---

## 5. Layout Principles

### スペーシング

| Level | Value |
|-------|-------|
| セクション間 | 80px (mobile: 56px) |
| セクション内パディング | 80px 0 (mobile: 48px 0) |
| コンポーネント間 | 32px |
| カード内パディング | 32px (mobile: 24px) |
| テキスト段落間 | 20px |

### グリッド

```css
.container {
  max-width: 800px;       /* 書籍LP: 読みやすい幅 */
  margin: 0 auto;
  padding: 0 24px;
}
.container--wide {
  max-width: 1080px;      /* 価格カード横並び等 */
}
```

### レイアウトルール
- 書籍LPは **シングルカラム中央揃え** が基本（max-width: 800px）
- 価格カードは **3カラム横並び**（mobile: 縦積み）
- 商品画像は中央寄せ、最大幅 480px
- CTAは常に中央揃え、最大幅 400px

---

## 6. Depth & Elevation

### シャドウシステム

| Level | Value | Usage |
|-------|-------|-------|
| None | `none` | フラット要素 |
| Subtle | `0 2px 8px rgba(0,0,0,0.06)` | ホバー前のカード |
| Card | `0 4px 24px rgba(0,0,0,0.08)` | カード、価格テーブル |
| Featured | `0 8px 40px rgba(233,30,140,0.2)` | おすすめカード |
| CTA | `0 4px 20px rgba(233,30,140,0.4)` | CTAボタン |
| CTA Hover | `0 6px 28px rgba(233,30,140,0.55)` | CTAホバー |
| Modal | `0 20px 60px rgba(0,0,0,0.3)` | モーダル |
| Floating | `0 8px 32px rgba(233,30,140,0.45)` | Floating CTA |

### ボーダー
- ライトセクションのカード: `1px solid #E6E6EB`
- ダークセクション: `1px solid rgba(255,255,255,0.1)`
- おすすめカード: `2px solid #E91E8C`

---

## 7. Do's and Don'ts

### Do's ✔
- ゴールドはハイライト・強調ポイントに限定して使う（読ませたい箇所だけ）
- CTAは常にマゼンタ→ゴールドグラデーション + ピル型
- ダークセクションでは十分なコントラスト比を確保（白テキスト + 行間 1.8）
- 価格表示は大きく太く、取り消し線で元値を見せる
- バッジ（おすすめ/◯%OFF）で視線誘導
- 保証バッジは必ずCTA近くに配置

### Don'ts ✘
- ゴールドを背景全体に使わない（アクセント用途のみ）
- マゼンタとゴールドを本文テキスト色に使わない
- ダーク背景にグレーテキスト（#666以下）は使わない（コントラスト不足）
- 角丸を0pxにしない（最低8px、ボタンは9999px）
- CTAボタンを四角にしない（必ずピル型）
- 画像の周りにボーダーを付けない（シャドウで浮かせる）

---

## 8. Responsive Behavior

### ブレークポイント

| Name | Width | Notes |
|------|-------|-------|
| Desktop | 1080px+ | 3カラム価格カード |
| Tablet | 768px〜1079px | 2カラム or 縦積み |
| Mobile | 〜767px | 完全縦積み |

### レスポンシブルール
- **Hero見出し**: 48px → 28px
- **セクション見出し**: 36px → 24px
- **価格カード**: 横並び → 縦積み（おすすめカードを先頭に）
- **CTAボタン**: padding 18px 48px → 16px 32px、width: 100%（mobile）
- **セクションpadding**: 80px → 48px
- **container padding**: 24px → 16px
- **画像**: max-width: 100%、height: auto

---

## 9. Agent Prompt Guide

### クイックリファレンス

```
テーマ:     ダーク基調（紺黒）+ ライトセクション交互
アクセント:  ゴールド #F5C518（強調）/ マゼンタ #E91E8C（CTA）
フォント:   Inter + Noto Sans JP（ゴシック）
角丸:       ボタン 9999px / カード 16px / インプット 8px
シャドウ:   マゼンタシャドウ（CTA）/ 標準シャドウ（カード）
CTA:        グラデーション（マゼンタ→ゴールド）+ ピル型 + ボールドシャドウ
レイアウト:  800px中央揃えシングルカラム（書籍LP基本）
保証表示:   CTAの直下にチェックマーク付き
価格表示:   大フォント + 取り消し線元値 + 割引バッジ
```

### CSSカスタムプロパティ

```css
:root {
  --color-bg-dark: #0D0D2B;
  --color-bg-deep: #14143C;
  --color-bg-light-pink: #FFF5F8;
  --color-bg-white: #FFFFFF;
  --color-bg-light-gray: #F8F8FA;
  --color-accent-gold: #F5C518;
  --color-accent-magenta: #E91E8C;
  --color-accent-deep-pink: #C81464;
  --color-text-white: #FFFFFF;
  --color-text-light-gray: #C8C8D2;
  --color-text-dark: #222222;
  --color-text-gray: #666666;
  --color-border-dark: #282850;
  --color-border-light: #E6E6EB;
  --font-heading: 'Inter', 'Noto Sans JP', sans-serif;
  --font-body: 'Inter', 'Noto Sans JP', sans-serif;
  --radius-pill: 9999px;
  --radius-card: 16px;
  --radius-input: 8px;
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.08);
  --shadow-cta: 0 4px 20px rgba(233, 30, 140, 0.4);
  --shadow-featured: 0 8px 40px rgba(233, 30, 140, 0.2);
  --gradient-cta: linear-gradient(135deg, #E91E8C 0%, #F5C518 100%);
  --gradient-hero: linear-gradient(135deg, #0D0D2B 0%, #1A1A4E 100%);
  --container-width: 800px;
  --container-wide: 1080px;
}
```
