# DESIGN.md — Noble Navy Amber

> 濃紺×アンバーの上品プロフェッショナル系デザイン。教育・コンサル・研修プログラム・オンライン講座向け。

---

## 1. Visual Theme & Atmosphere

**デザイン哲学**: 「プロフェッショナル × 温かみ」  
濃紺（ダークネイビー）で信頼感と格式を演出し、アンバー/ゴールドのアクセントで親しみやすさと行動喚起力を加える。ダーク&ライトセクションの交互配置で視覚リズムを作り、情報の階層を明確にする。

**キーワード**: 信頼・専門性・段階的成長・温かみ・上品

---

## 2. Color Palette & Roles

### メインパレット

| Role | Color | HEX | Usage |
|------|-------|-----|-------|
| Primary BG (Dark) | ダークネイビー | `#1B2246` | ヒーロー、ダークセクション背景 |
| Primary BG (Light) | オフホワイト | `#F7F7FB` | ライトセクション背景 |
| Card BG | ホワイト | `#FFFFFF` | カード、コンテンツエリア |
| Accent | アンバー | `#D4883A` | CTA、アクセント、アイコン |
| Accent Light | ライトゴールド | `#F0C78A` | バッジ、薄いハイライト |
| Accent Gradient End | ライトアンバー | `#E5A35B` | グラデーション終点 |
| Text Primary | ダークグレー | `#333333` | 本文テキスト |
| Text Secondary | ミディアムグレー | `#666666` | 補足テキスト |
| Text On Dark | ホワイト | `#FFFFFF` | ダークセクション上テキスト |
| Secondary Blue | セカンダリブルー | `#3B5998` | サブ要素、リンク |
| Deep BG | ディープネイビー | `#0E1229` | フッター背景 |
| Border | ライトグレー | `#E0E0E0` | ボーダー、区切り線 |

### グラデーション

```css
/* CTA ボタン */
background: linear-gradient(135deg, #D4883A, #E5A35B);

/* ダークセクション微グラデ（オプション） */
background: linear-gradient(180deg, #1B2246, #0E1229);

/* アクセントボーダー */
border-image: linear-gradient(180deg, #D4883A, #F0C78A) 1;
```

---

## 3. Typography Rules

### フォントスタック

```css
/* 見出し（明朝） */
font-family: 'Shippori Mincho', 'Hiragino Mincho ProN', 'Yu Mincho', serif;

/* 本文（ゴシック） */
font-family: 'Zen Kaku Gothic New', 'Noto Sans JP', 'Hiragino Kaku Gothic ProN', sans-serif;
```

### タイポグラフィ階層

| Element | Size (PC) | Size (SP) | Weight | Line-Height | Letter-Spacing | Font |
|---------|-----------|-----------|--------|-------------|----------------|------|
| H1（ヒーロー） | 4rem (64px) | 2rem (32px) | 900 | 1.3 | 0.04em | 明朝 |
| H2（セクション見出し） | 2.2rem (35px) | 1.5rem (24px) | 900 | 1.4 | 0.04em | 明朝 |
| H3（サブ見出し） | 1.4rem (22px) | 1.2rem (19px) | 700 | 1.5 | 0.03em | ゴシック |
| H4（カード見出し） | 1.15rem (18px) | 1rem (16px) | 700 | 1.5 | 0.03em | ゴシック |
| Body | 18px | 16px | 400 | 1.8 | 0.04em | ゴシック |
| Small / Caption | 14px | 13px | 400 | 1.6 | 0.03em | ゴシック |
| Label / Badge | 12px | 11px | 700 | 1.4 | 0.08em | ゴシック |

### 日本語タイポグラフィルール

- 本文行間: `line-height: 1.8` 以上
- 本文字間: `letter-spacing: 0.04em`（負の値は使用しない）
- 本文最小サイズ: `16px`
- `font-display: swap` 指定
- 英語フォントを font-family の先頭に配置しない（日本語フォント優先）

---

## 4. Component Stylings

### Buttons

**Primary（CTA）**
```css
.btn-primary {
  background: linear-gradient(135deg, #D4883A, #E5A35B);
  color: #FFFFFF;
  padding: 20px 60px;
  border-radius: 50px;
  font-size: 18px;
  font-weight: 700;
  border: none;
  box-shadow: 0 10px 25px rgba(212, 136, 58, 0.4);
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(212, 136, 58, 0.5);
}
```

**Secondary**
```css
.btn-secondary {
  background: transparent;
  color: #D4883A;
  padding: 16px 40px;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 700;
  border: 2px solid #D4883A;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-secondary:hover {
  background: #D4883A;
  color: #FFFFFF;
}
```

**Ghost（ダークBG上）**
```css
.btn-ghost {
  background: transparent;
  color: #FFFFFF;
  padding: 16px 40px;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 700;
  border: 2px solid rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: #FFFFFF;
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(27, 34, 70, 0.08);
}
/* SP */
@media (max-width: 768px) {
  .card { padding: 25px 20px; }
}
```

### Input Fields

```css
.input-field {
  background: #FFFFFF;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  padding: 14px 18px;
  font-size: 16px;
  color: #333333;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.input-field:focus {
  border-color: #D4883A;
  box-shadow: 0 0 0 3px rgba(212, 136, 58, 0.15);
  outline: none;
}
```

### Badge / Pill

```css
.badge {
  display: inline-block;
  background: rgba(212, 136, 58, 0.12);
  color: #D4883A;
  padding: 6px 16px;
  border-radius: 50px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.badge--dark {
  background: rgba(240, 199, 138, 0.15);
  color: #F0C78A;
}
```

### Header / Navigation

```css
.header {
  background: #1B2246;
  padding: 16px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}
.header__logo {
  color: #FFFFFF;
  font-family: 'Shippori Mincho', serif;
  font-size: 20px;
  font-weight: 700;
}
.header__nav-link {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  text-decoration: none;
  transition: color 0.3s ease;
}
.header__nav-link:hover {
  color: #F0C78A;
}
```

### Footer

```css
.footer {
  background: #0E1229;
  color: rgba(255, 255, 255, 0.6);
  padding: 60px 0 30px;
  font-size: 14px;
}
.footer__heading {
  color: #FFFFFF;
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 16px;
}
.footer__link {
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: color 0.3s ease;
}
.footer__link:hover {
  color: #F0C78A;
}
```

### Tabs — Underline

```css
.tab-underline {
  padding: 12px 24px;
  border-bottom: 3px solid transparent;
  color: #666666;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.tab-underline--active {
  border-bottom-color: #D4883A;
  color: #D4883A;
}
```

### Tabs — Pill

```css
.tab-pill {
  padding: 10px 24px;
  border-radius: 50px;
  background: transparent;
  color: #666666;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.tab-pill--active {
  background: linear-gradient(135deg, #D4883A, #E5A35B);
  color: #FFFFFF;
}
```

### Accordion / FAQ

```css
.accordion {
  background: #FFFFFF;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  margin-bottom: 12px;
  overflow: hidden;
}
.accordion__header {
  padding: 20px 24px;
  font-weight: 700;
  color: #333333;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.accordion__header:hover {
  background: #F7F7FB;
}
.accordion__body {
  padding: 0 24px 20px;
  color: #666666;
  line-height: 1.8;
}
```

### Table

```css
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th {
  background: #1B2246;
  color: #FFFFFF;
  padding: 14px 20px;
  text-align: left;
  font-weight: 700;
}
.table td {
  padding: 14px 20px;
  border-bottom: 1px solid #E0E0E0;
  color: #333333;
}
.table tr:hover td {
  background: #F7F7FB;
}
```

### Pricing Table

```css
.pricing-card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 48px 40px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  text-align: center;
  position: relative;
}
.pricing-card--featured {
  border: 2px solid #D4883A;
  box-shadow: 0 10px 30px rgba(212, 136, 58, 0.15);
}
.pricing-card__price {
  font-size: 3rem;
  font-weight: 900;
  color: #1B2246;
  font-family: 'Shippori Mincho', serif;
}
.pricing-card__period {
  font-size: 14px;
  color: #666666;
}
.pricing-card__badge {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #D4883A, #E5A35B);
  color: #FFFFFF;
  padding: 6px 24px;
  border-radius: 50px;
  font-size: 13px;
  font-weight: 700;
}
```

### Testimonial Card

```css
.testimonial {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
}
.testimonial__quote {
  font-size: 16px;
  line-height: 1.8;
  color: #333333;
  font-style: italic;
  border-left: 3px solid #D4883A;
  padding-left: 20px;
  margin-bottom: 20px;
}
.testimonial__author {
  font-weight: 700;
  color: #1B2246;
}
.testimonial__role {
  font-size: 14px;
  color: #666666;
}
```

### Alert / Notice

```css
.alert {
  padding: 16px 20px;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.6;
}
.alert--info {
  background: rgba(59, 89, 152, 0.08);
  color: #3B5998;
  border-left: 4px solid #3B5998;
}
.alert--success {
  background: rgba(46, 125, 50, 0.08);
  color: #2E7D32;
  border-left: 4px solid #2E7D32;
}
.alert--warning {
  background: rgba(212, 136, 58, 0.1);
  color: #D4883A;
  border-left: 4px solid #D4883A;
}
```

### Step / Timeline

```css
.timeline {
  position: relative;
  padding-left: 40px;
}
.timeline::before {
  content: '';
  position: absolute;
  left: 15px;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, #D4883A, #F0C78A);
}
.timeline__item {
  position: relative;
  margin-bottom: 40px;
}
.timeline__dot {
  position: absolute;
  left: -33px;
  top: 4px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #D4883A;
  border: 3px solid #FFFFFF;
  box-shadow: 0 0 0 3px rgba(212, 136, 58, 0.2);
}
.timeline__phase {
  font-size: 12px;
  font-weight: 700;
  color: #D4883A;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 4px;
}
.timeline__title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #1B2246;
  margin-bottom: 8px;
}
```

### Checklist

```css
.checklist__item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  font-size: 16px;
  color: #333333;
  line-height: 1.6;
}
.checklist__icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(212, 136, 58, 0.12);
  color: #D4883A;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}
```

### CTA Banner

```css
.cta-banner {
  background: linear-gradient(135deg, #1B2246, #3B5998);
  border-radius: 16px;
  padding: 60px 40px;
  text-align: center;
  color: #FFFFFF;
}
.cta-banner__heading {
  font-family: 'Shippori Mincho', serif;
  font-size: 2rem;
  font-weight: 900;
  margin-bottom: 16px;
}
.cta-banner__text {
  font-size: 16px;
  opacity: 0.85;
  margin-bottom: 32px;
  line-height: 1.8;
}
```

### Logo Bar

```css
.logo-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 48px;
  flex-wrap: wrap;
  padding: 40px 0;
  opacity: 0.5;
  filter: grayscale(1);
}
.logo-bar img {
  height: 32px;
  object-fit: contain;
}
```

### Progress Bar

```css
.progress-bar {
  background: #E0E0E0;
  border-radius: 50px;
  height: 10px;
  overflow: hidden;
}
.progress-bar__fill {
  background: linear-gradient(90deg, #D4883A, #E5A35B);
  height: 100%;
  border-radius: 50px;
  transition: width 0.6s ease;
}
```

### Modal / Dialog

```css
.modal-overlay {
  background: rgba(14, 18, 41, 0.7);
  backdrop-filter: blur(4px);
}
.modal {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 48px;
  max-width: 560px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}
.modal__title {
  font-family: 'Shippori Mincho', serif;
  font-size: 1.5rem;
  font-weight: 900;
  color: #1B2246;
  margin-bottom: 16px;
}
```

### Floating CTA

```css
.floating-cta {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 999;
  background: linear-gradient(135deg, #D4883A, #E5A35B);
  color: #FFFFFF;
  padding: 16px 32px;
  border-radius: 50px;
  font-weight: 700;
  box-shadow: 0 8px 24px rgba(212, 136, 58, 0.4);
  cursor: pointer;
  transition: all 0.3s ease;
}
.floating-cta:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 32px rgba(212, 136, 58, 0.5);
}
```

---

## 5. Layout Principles

### コンテナ

```css
.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
}
```

### セクションスペーシング

| Element | PC | SP |
|---------|----|----|
| セクション上下パディング | 80px | 60px |
| セクション間マージン | 0（パディングで管理） | 0 |
| カード内パディング | 40px | 25px 20px |
| 要素間ギャップ | 24px | 16px |

### グリッドシステム

```css
/* 2カラムグリッド */
.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
@media (max-width: 768px) {
  .grid-2 { grid-template-columns: 1fr; }
}

/* プロフィール等 */
.grid-sidebar {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 40px;
}
@media (max-width: 768px) {
  .grid-sidebar {
    grid-template-columns: 1fr;
  }
}
```

### セクション背景パターン

```
ダーク (#1B2246) → ライト (#F7F7FB) → ホワイト (#FFFFFF) → ダーク → ...
```

交互に切り替えることでセクション区切りを明確にする。

---

## 6. Depth & Elevation

| Level | Shadow | Usage |
|-------|--------|-------|
| Level 0 | none | フラット要素 |
| Level 1 | `0 5px 20px rgba(0,0,0,0.05)` | カード標準 |
| Level 2 | `0 10px 30px rgba(27,34,70,0.08)` | カードホバー |
| Level 3 | `0 10px 25px rgba(212,136,58,0.4)` | CTAボタン |
| Level 4 | `0 20px 60px rgba(0,0,0,0.2)` | モーダル |

**テキストシャドウ**（ダークBG上のヒーロー）:
```css
text-shadow: 0 4px 15px rgba(0, 0, 0, 0.6);
```

---

## 7. Do's and Don'ts

### Do's
- ダーク/ライトセクションを交互に配置して視覚リズムを作る
- CTAボタンにはグラデーション + シャドウで立体感を出す
- 見出しには明朝体、本文にはゴシック体を使い分ける
- アクセントカラー（アンバー）はCTAとハイライトに限定して使用
- タイムラインやステップ表現でプロセスの段階を視覚化

### Don'ts
- アンバーを背景色として広範囲に使わない（アクセントのみ）
- ダークセクションで暗い色のテキストを使わない
- 角丸を16pxより大きくしない（ピルボタン除く）
- 3色以上のグラデーションを使わない
- フォントサイズを16px未満にしない（本文）

---

## 8. Responsive Behavior

### ブレークポイント

| Name | Width | Notes |
|------|-------|-------|
| Desktop | > 1024px | 通常レイアウト |
| Tablet | 769px - 1024px | グリッド2列→1列へ |
| Mobile | <= 768px | 全スタック、パディング縮小 |

### レスポンシブルール

```css
@media (max-width: 768px) {
  /* タイポグラフィ縮小 */
  h1 { font-size: 2rem; }
  h2 { font-size: 1.5rem; }
  body { font-size: 16px; }

  /* セクション余白縮小 */
  .section { padding: 60px 0; }

  /* カード余白縮小 */
  .card { padding: 25px 20px; }

  /* CTAボタンフル幅 */
  .btn-primary { width: 100%; padding: 18px 24px; }

  /* グリッド→スタック */
  .grid-2 { grid-template-columns: 1fr; }
}
```

---

## 9. Agent Prompt Guide

**Quick Reference for AI Agents:**

- **Theme**: ダーク&ライト交互セクション、濃紺×アンバー
- **Feel**: プロフェッショナル、信頼感、上品、温かみ
- **Heading font**: Shippori Mincho (明朝)
- **Body font**: Zen Kaku Gothic New (ゴシック)
- **Primary BG Dark**: `#1B2246`
- **Primary BG Light**: `#F7F7FB`
- **Accent**: `#D4883A` (amber/gold gradient to `#E5A35B`)
- **Text**: `#333333` on light, `#FFFFFF` on dark
- **Border-radius**: 8px cards, 12px large elements, 50px buttons (pill)
- **Shadow**: soft (`0 5px 20px rgba(0,0,0,0.05)`)
- **CTA**: Gradient pill button with shadow, hover lift -3px
- **Section pattern**: Dark → Light → White → Dark (alternating)
- **Container**: 1000px max-width
- **JP rules**: line-height 1.8+, letter-spacing 0.04em, min 16px body
