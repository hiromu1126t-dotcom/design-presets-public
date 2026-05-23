# DESIGN.md — Crimson Authority

> 権威性と信頼感を演出するプレミアムLP向けデザインシステム。
> 深紅のアクセントカラーと明朝体の見出しで格式と実績を表現。
> セミナー集客・講座販売・コンサルティング系に最適。

---

## 1. Visual Theme & Atmosphere

- **テーマ**: ライト基調 + ダークセクション交互
- **雰囲気**: 権威的・プレミアム・信頼・実績重視
- **トーン**: 落ち着いた高級感。赤は「情熱・決断」を象徴し、明朝体が「格式・知性」を伝える
- **ファーストビュー**: ダーク背景に大きなキャッチコピー + ピル型CTA
- **セクション切替**: 白 → ベージュ → ダーク → 白 のリズムで飽きさせない

---

## 2. Color Palette & Roles

### Primary Colors

| Role | Color | HEX | Usage |
|------|-------|-----|-------|
| Background (白) | `rgb(255,255,255)` | `#FFFFFF` | メインセクション背景 |
| Background (ダーク) | `rgb(51,51,51)` | `#333333` | ダークセクション背景、フッター |
| Background (ベージュ) | `rgb(231,226,215)` | `#E7E2D7` | アクセントセクション背景 |
| Background (ライトグレー) | `rgb(245,245,245)` | `#F5F5F5` | カード背景、サブセクション |
| Accent (深紅) | `rgb(188,18,26)` | `#BC121A` | CTA、強調テキスト、バッジ、ライン |
| Accent (深紅10%) | `rgba(188,18,26,0.1)` | `#BC121A1A` | アクセント背景、ホバー |
| Text (Primary) | `rgb(51,51,51)` | `#333333` | 本文テキスト |
| Text (Black) | `rgb(0,0,0)` | `#000000` | 見出し、強調 |
| Text (White) | `rgb(255,255,255)` | `#FFFFFF` | ダーク背景上のテキスト |
| Text (Gray) | `rgb(102,102,102)` | `#666666` | サブテキスト、キャプション |
| Border | `rgb(210,210,210)` | `#D2D2D2` | 区切り線、カードボーダー |
| Sub Accent (オレンジ) | `rgb(211,84,0)` | `#D35400` | Before/After、注目ラベル |
| Sub Accent (ネイビー) | `rgb(52,73,94)` | `#34495E` | 補足情報、セカンダリバッジ |

### カラー使い分けルール
- **CTA**: 深紅 `#BC121A` グラデーションまたはソリッド + 白テキスト
- **セクション英字ラベル**: 深紅 `#BC121A`
- **数字の強調**: 深紅 or 88px超の大きなサイズ
- **ダークセクション**: `#333` 背景 + 白テキスト
- **ベージュセクション**: `#E7E2D7` 背景で和の温かみ

---

## 3. Typography Rules

### フォントスタック

```css
/* 見出し（明朝） */
--font-heading: "EB Garamond", "Garamond Premier Pro", "Noto Serif JP", serif;

/* 英字ラベル（セリフ） */
--font-label-en: "EB Garamond", "Garamond Premier Pro", serif;

/* 本文（ゴシック） */
--font-body: "Noto Sans JP", sans-serif;
```

### タイポグラフィ階層

| Element | Font | Size (PC) | Size (SP) | Weight | Line Height | Letter Spacing |
|---------|------|-----------|-----------|--------|-------------|----------------|
| Display (数値) | Noto Serif JP | 88px | 48px | 700 | 1.0 | 0 |
| H1 | Noto Serif JP | 40px | 24px | 600 | 1.8 | 0.04em |
| H2 | Noto Serif JP | 36px | 22px | 500-600 | 1.4 | 0.04-0.08em |
| H3 | Noto Serif JP | 24px | 18px | 600 | 1.6 | 0.01em |
| H4 | Noto Sans JP | 20px | 16px | 600 | 1.6 | 0.02em |
| Body | Noto Sans JP | 16px | 15px | 400 | 1.8 | 0.04em |
| Body Large | Noto Sans JP | 18px | 16px | 400 | 1.8 | 0.04em |
| Caption | Noto Sans JP | 14px | 12px | 400 | 1.6 | 0.02em |
| Section Label (EN) | EB Garamond | 20px | 16px | 400 | 1.2 | 0.08em |
| CTA Text | Noto Sans JP | 22px | 16px | 600 | 1.4 | 0.04em |

### 日本語タイポグラフィルール
- 見出し: `Noto Serif JP`（明朝）で格式・権威を演出
- 本文: `Noto Sans JP`（ゴシック）で可読性確保
- 行間: 本文 1.8 以上
- 字間: 0.03-0.08em（負の値は使わない）
- 本文最小サイズ: 16px（SP: 15px）
- `font-display: swap` 指定
- 英語フォント (`EB Garamond`) を `font-family` の先頭に配置

---

## 4. Component Stylings

### Buttons

**Primary CTA（深紅ピル）**
```css
.btn-primary {
  background: #BC121A;
  color: #FFFFFF;
  font-size: 22px;
  font-weight: 600;
  padding: 18px 60px;
  border-radius: 80px;
  border: none;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  letter-spacing: 0.04em;
  transition: all 0.3s ease;
}
.btn-primary:hover {
  background: #a00f17;
  box-shadow: 0 6px 16px rgba(0,0,0,0.25);
  transform: translateY(-2px);
}
```

**Secondary（白枠線）**
```css
.btn-secondary {
  background: transparent;
  color: #333333;
  font-size: 16px;
  font-weight: 500;
  padding: 12px 32px;
  border-radius: 80px;
  border: 2px solid #333333;
  transition: all 0.3s ease;
}
.btn-secondary:hover {
  background: #333333;
  color: #FFFFFF;
}
```

**Ghost（テキストリンク）**
```css
.btn-ghost {
  background: transparent;
  color: #BC121A;
  font-size: 16px;
  font-weight: 500;
  padding: 8px 0;
  border: none;
  border-bottom: 1px solid #BC121A;
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 3px 10.5px rgba(0,0,0,0.1);
}
.card--dark {
  background: #F5F5F5;
  border: none;
}
```

### Input Fields

```css
.input {
  background: #FFFFFF;
  border: 1px solid #D2D2D2;
  border-radius: 4px;
  padding: 12px 16px;
  font-size: 16px;
  font-family: "Noto Sans JP", sans-serif;
  color: #333333;
}
.input:focus {
  border-color: #BC121A;
  outline: none;
  box-shadow: 0 0 0 3px rgba(188,18,26,0.1);
}
.input-label {
  font-size: 14px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 6px;
}
.input-required {
  background: #BC121A;
  color: #FFFFFF;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  margin-left: 8px;
}
```

### Badge / Pill

```css
.badge {
  display: inline-block;
  background: rgba(188,18,26,0.1);
  color: #BC121A;
  font-size: 14px;
  font-weight: 600;
  padding: 4px 16px;
  border-radius: 80px;
}
.badge--solid {
  background: #BC121A;
  color: #FFFFFF;
}
.badge--dark {
  background: #34495E;
  color: #FFFFFF;
}
```

### Header / Navigation

```css
.header {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(8px);
  padding: 12px 40px;
  z-index: 1000;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}
```

### Footer

```css
.footer {
  background: #333333;
  color: #FFFFFF;
  padding: 40px 0 24px;
  text-align: center;
  font-size: 14px;
}
.footer a {
  color: #FFFFFF;
  text-decoration: none;
  margin: 0 12px;
}
```

### Tabs (Underline)

```css
.tab {
  font-size: 16px;
  font-weight: 500;
  color: #666666;
  padding: 12px 24px;
  border-bottom: 2px solid transparent;
  cursor: pointer;
}
.tab--active {
  color: #BC121A;
  border-bottom-color: #BC121A;
}
```

### Tabs (Pill)

```css
.tab-pill {
  font-size: 14px;
  font-weight: 500;
  color: #333333;
  padding: 8px 20px;
  border-radius: 80px;
  background: #F5F5F5;
}
.tab-pill--active {
  background: #BC121A;
  color: #FFFFFF;
}
```

### Accordion / FAQ

```css
.accordion {
  border-bottom: 1px solid #D2D2D2;
  padding: 24px 0;
}
.accordion__question {
  font-family: "Noto Serif JP", serif;
  font-size: 18px;
  font-weight: 600;
  color: #333333;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  cursor: pointer;
}
.accordion__q-label {
  color: #BC121A;
  font-family: "EB Garamond", serif;
  font-size: 24px;
  font-weight: 600;
  flex-shrink: 0;
}
.accordion__answer {
  font-size: 16px;
  line-height: 1.8;
  color: #333333;
  padding: 16px 0 0 40px;
}
.accordion__a-label {
  color: #34495E;
  font-family: "EB Garamond", serif;
  font-size: 24px;
  font-weight: 600;
}
```

### Table

```css
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th {
  background: #333333;
  color: #FFFFFF;
  font-weight: 600;
  padding: 14px 20px;
  text-align: left;
}
.table td {
  padding: 14px 20px;
  border-bottom: 1px solid #D2D2D2;
  color: #333333;
}
.table tr:nth-child(even) td {
  background: #F5F5F5;
}
```

### Pricing Table

```css
.pricing-card {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 40px 32px;
  box-shadow: 0 8px 16px rgba(0,0,0,0.15);
  text-align: center;
}
.pricing-card--featured {
  border: 3px solid #BC121A;
  position: relative;
}
.pricing-card__badge {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: #BC121A;
  color: #FFFFFF;
  padding: 6px 24px;
  border-radius: 80px;
  font-size: 14px;
  font-weight: 600;
}
.pricing-card__price {
  font-family: "EB Garamond", serif;
  font-size: 48px;
  font-weight: 700;
  color: #333333;
}
.pricing-card__unit {
  font-size: 16px;
  color: #666666;
}
```

### Testimonial Card

```css
.testimonial {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 3px 10.5px rgba(0,0,0,0.1);
}
.testimonial__header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}
.testimonial__avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
}
.testimonial__name {
  font-family: "Noto Serif JP", serif;
  font-size: 18px;
  font-weight: 600;
  color: #333333;
}
.testimonial__role {
  font-size: 14px;
  color: #666666;
}
.testimonial__body {
  font-size: 16px;
  line-height: 1.8;
  color: #333333;
}
/* Before/After 型 */
.testimonial__before {
  background: #F5F5F5;
  border-left: 4px solid #D35400;
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
  margin-bottom: 12px;
}
.testimonial__after {
  background: rgba(188,18,26,0.1);
  border-left: 4px solid #BC121A;
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
}
.testimonial__label {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin-bottom: 4px;
}
.testimonial__before .testimonial__label { color: #D35400; }
.testimonial__after .testimonial__label { color: #BC121A; }
```

### Alert / Notice

```css
/* Info */
.alert--info {
  background: #F5F5F5;
  border-left: 4px solid #34495E;
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
  color: #333333;
}
/* Success */
.alert--success {
  background: rgba(39,174,96,0.08);
  border-left: 4px solid #27AE60;
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
}
/* Warning */
.alert--warning {
  background: rgba(211,84,0,0.08);
  border-left: 4px solid #D35400;
  padding: 16px 20px;
  border-radius: 0 8px 8px 0;
}
```

### Step / Timeline

```css
.step {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 32px 0;
}
.step__number {
  font-family: "EB Garamond", serif;
  font-size: 48px;
  font-weight: 700;
  color: #BC121A;
  line-height: 1;
  flex-shrink: 0;
}
.step__title {
  font-family: "Noto Serif JP", serif;
  font-size: 20px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 8px;
}
.step__body {
  font-size: 16px;
  line-height: 1.8;
  color: #333333;
}
```

### Checklist

```css
.checklist__item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 8px 0;
  font-size: 16px;
  line-height: 1.6;
  color: #333333;
}
.checklist__icon {
  color: #BC121A;
  font-size: 18px;
  flex-shrink: 0;
  margin-top: 2px;
}
```

### CTA Banner

```css
.cta-banner {
  background: #333333;
  padding: 60px 40px;
  text-align: center;
  border-radius: 0;
}
.cta-banner__title {
  font-family: "Noto Serif JP", serif;
  font-size: 32px;
  font-weight: 600;
  color: #FFFFFF;
  margin-bottom: 16px;
  letter-spacing: 0.08em;
}
.cta-banner__sub {
  font-size: 18px;
  color: rgba(255,255,255,0.8);
  margin-bottom: 32px;
}
/* CTA Banner 内のボタンは .btn-primary を使用 */
```

### Logo Bar

```css
.logo-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 48px;
  padding: 40px 0;
  flex-wrap: wrap;
}
.logo-bar img {
  height: 40px;
  opacity: 0.6;
  filter: grayscale(100%);
  transition: all 0.3s ease;
}
.logo-bar img:hover {
  opacity: 1;
  filter: none;
}
```

### Progress Bar

```css
.progress {
  background: #F5F5F5;
  border-radius: 80px;
  height: 12px;
  overflow: hidden;
}
.progress__bar {
  background: #BC121A;
  height: 100%;
  border-radius: 80px;
  transition: width 0.6s ease;
}
```

### Modal / Dialog

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 40px;
  max-width: 560px;
  width: 90%;
  box-shadow: 0 8px 16px rgba(0,0,0,0.15);
}
.modal__close {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 24px;
  color: #666666;
  cursor: pointer;
}
```

### Floating CTA

```css
.floating-cta {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1500;
}
.floating-cta__btn {
  background: #BC121A;
  color: #FFFFFF;
  font-size: 16px;
  font-weight: 600;
  padding: 16px 32px;
  border-radius: 80px;
  box-shadow: 0 8px 16px rgba(188,18,26,0.3);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}
.floating-cta__btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 24px rgba(188,18,26,0.4);
}
```

### Statistics / Numbers

```css
.stat {
  text-align: center;
  padding: 24px;
}
.stat__number {
  font-family: "EB Garamond", serif;
  font-size: 56px;
  font-weight: 700;
  color: #BC121A;
  line-height: 1;
}
.stat__unit {
  font-size: 20px;
  font-weight: 600;
  color: #333333;
}
.stat__label {
  font-size: 16px;
  color: #666666;
  margin-top: 8px;
}
```

### Section Label (EN + JP)

```css
.section-label {
  margin-bottom: 16px;
}
.section-label__en {
  font-family: "EB Garamond", serif;
  font-size: 20px;
  font-weight: 400;
  color: #BC121A;
  letter-spacing: 0.08em;
  display: block;
}
.section-label__jp {
  font-family: "Noto Serif JP", serif;
  font-size: 36px;
  font-weight: 600;
  color: #333333;
  letter-spacing: 0.04em;
}
```

---

## 5. Layout Principles

### スペーシング

```css
--space-xs: 8px;
--space-sm: 16px;
--space-md: 24px;
--space-lg: 40px;
--space-xl: 60px;
--space-2xl: 80px;
--space-section: 100px;   /* セクション間 */
```

### グリッド

```css
--max-width: 1000px;       /* コンテンツ最大幅 */
--max-width-wide: 1200px;  /* ワイドセクション */
--gutter: 40px;            /* PC横パディング */
--gutter-sp: 20px;         /* SP横パディング */
```

### セクション構成パターン
- **フルブリード**: ダークセクション、CTAバナーは max-width なしで全幅
- **コンテンツ幅**: 通常セクションは `max-width: 1000px` + `margin: 0 auto`
- **セクション間**: 80-100px のパディング
- **ダーク↔ライト交互**: 視覚的リズムを作り、長尺LPでも飽きさせない

---

## 6. Depth & Elevation

| Level | Shadow | Usage |
|-------|--------|-------|
| Level 0 | none | フラット要素、背景 |
| Level 1 | `0 3px 10.5px rgba(0,0,0,0.1)` | カード、テスティモニアル |
| Level 2 | `0 4px 10px rgba(0,0,0,0.2)` | CTA ボタン |
| Level 3 | `0 8px 16px rgba(0,0,0,0.15)` | モーダル、フィーチャーカード |
| Level 4 | `0 3px 18px rgba(0,0,0,0.25)` | ドロップダウン、ポップオーバー |

---

## 7. Do's and Don'ts

### Do's
- 見出しには必ず `Noto Serif JP`（明朝）を使う
- 英字ラベル（Content, Example, Reason, Q&A）は `EB Garamond` で深紅色
- CTAボタンは常にピル型（`border-radius: 80px`）で深紅
- Before/After は左ボーダー付きカードで視覚的に対比
- 実績数字は大きなセリフフォントで深紅色に
- セクション切替時にダーク↔ライトを交互に

### Don'ts
- ゴシック体で見出しを書かない（権威感が薄れる）
- CTAに角丸の小さいボタンを使わない
- 深紅以外のアクセントカラーを多用しない
- 本文を13px以下にしない
- セクション間のスペースを40px以下にしない（窮屈になる）
- 影のない完全にフラットなカードにしない

---

## 8. Responsive Behavior

### ブレークポイント

```css
/* SP */
@media (max-width: 767px) {
  --gutter: 20px;
  /* H2: 22px, H3: 18px, Body: 15px */
  /* CTA padding: 14px 32px, font-size: 16px */
  /* セクションpadding: 60px 20px */
  /* カードpadding: 24px 20px */
  /* 統計数字: 36-48px */
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  --gutter: 30px;
  /* H2: 28px, H3: 20px */
  /* 2カラム → 1カラムに */
}
```

### SP固有ルール
- ナビゲーション: ハンバーガーメニュー
- カードカルーセル: 横スクロールまたはスタック
- CTA: 幅100%、固定フッターに変更可
- 統計数字: 2×2グリッドに

---

## 9. Agent Prompt Guide

### クイックリファレンス

```
Theme:     Premium Authority (Light + Dark alternating)
Accent:    #BC121A (Deep Crimson)
Dark BG:   #333333
Beige BG:  #E7E2D7
Heading:   "EB Garamond", "Noto Serif JP", serif — 500-600
Body:      "Noto Sans JP", sans-serif — 400, 16px, line-height 1.8
EN Label:  "EB Garamond", serif — crimson, 20px, tracking 0.08em
CTA:       Pill (#BC121A, radius 80px, shadow L2)
Card:      White, radius 20px, shadow L1
Spacing:   Section 80-100px, Inner 24-40px
Pattern:   Dark hero → White → Beige → Dark CTA → White → Dark footer
```

### LP構成テンプレート

1. **Hero (ダーク)**: キャッチコピー + CTA + 実績バッジ
2. **Pain (白)**: 課題提起 + 限界の可視化
3. **Transform (白)**: Before→After の構造転換
4. **Content (白/ベージュ)**: サービス概要 + 3ステップ
5. **Example (白)**: 成功事例カルーセル（Before/After型）
6. **Mid CTA (ダーク)**: 中間CTA
7. **Reason (白)**: 選ばれる理由 3つ
8. **Profile (ベージュ)**: 代表プロフィール + ストーリー
9. **Stats (白)**: 実績数値（大きな数字）
10. **Bottom CTA (ダーク)**: 最終CTA
11. **FAQ (白)**: Q&A アコーディオン
12. **Footer (ダーク)**: リンク + コピーライト
