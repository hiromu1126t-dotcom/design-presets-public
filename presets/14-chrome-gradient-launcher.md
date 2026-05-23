# DESIGN.md — Chrome Gradient Launcher

macOSウィンドウクロームを彷彿とさせる多層シャドウと、ブルーティントのニアブラック背景にレッドアクセントを添えた、精密機器のようなダークUI。インセットハイライトが物理的な深度を生み出し、正のレタースペーシングが暗い画面での読みやすさを確保する。

## 1. Visual Theme & Atmosphere

背景はほぼ黒だがわずかにブルーティント（`#07080a`）で、macOSネイティブアプリの内部にいるような感覚を生み出す。多層のbox-shadowとインセットハイライトが物理的な深度をシミュレートし、カードやボタンが暗いデスク上のガラス要素のように見える。

Signature Red（`#FF6363`）はヒーローの斜めストライプパターンにほぼ限定して使用され、ブランドの「パンクチュエーション」として機能する。本文には正のレタースペーシング（+0.2px〜+0.4px）を適用し、ダークUIでの読みやすさを確保する。

**Key Characteristics:**
- ブルーティントのニアブラック背景（`#07080a`） — 純黒ではない
- macOSネイティブの多層シャドウシステム（インセットハイライト付き）
- Signature Red（`#FF6363`）はパンクチュエーションカラー — ヒーロー装飾、エラー状態
- 本文に正のレタースペーシング（+0.2px） — ダークモードでの軽やかな読み心地
- 半透明白ボーダー（0.06〜0.1 opacity）によるダーク面のコンテインメント
- キーボードショートカットスタイリング（グラデーションキーキャップ）

## 2. Color Palette & Roles

### Primary
- **Near-Black Blue** (`#07080a`): ページ背景 — 微かなブルーの寒色トーン
- **Pure White** (`#ffffff`): 見出しテキスト、高強調要素
- **Signature Red** (`#FF6363`): ブランドアクセント — ヒーロー装飾、危険状態

### Secondary & Accent
- **Interactive Blue** (`#55b3ff`): リンク、フォーカス状態、選択アイテム
- **Success Green** (`#5fc992`): 成功状態、ポジティブインジケーター
- **Warning Yellow** (`#ffbc33`): 警告アクセント、ハイライト
- **Blue Transparent** (`hsla(202, 100%, 67%, 0.15)`): インタラクティブ面のブルーティント

### Surface & Background
- **Deep Background** (`#07080a`): ページキャンバス
- **Surface 100** (`#101111`): カード背景
- **Key Start** (`#121212`): キーボードキーグラデーション開始
- **Key End** (`#0d0d0d`): キーボードキーグラデーション終了
- **Card Surface** (`#1b1c1e`): バッジ背景、タグ

### Neutrals & Text
- **Near White** (`#f9f9f9`): 本文テキスト
- **Light Gray** (`#cecece`): 二次テキスト
- **Silver** (`#c0c0c0`): 三次テキスト
- **Medium Gray** (`#9c9c9d`): リンクデフォルト
- **Dim Gray** (`#6a6b6c`): 無効テキスト
- **Dark Gray** (`#434345`): ミュートボーダー
- **Border** (`#252829`): カード・区切り線

### Shadow
- **Warm Glow** (`rgba(215, 201, 175, 0.05)`): 微かなウォームグロー
- **Blue Info Glow** (`rgba(0, 153, 255, 0.15)`): インタラクティブ状態

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"Inter", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"Source Code Pro", "SF Mono", ui-monospace, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 64px (4rem) | 600 | 1.10 | 0px | 0.02em | ヒーロー見出し |
| Section Display | 56px (3.5rem) | 400 | 1.17 | 0.2px | 0.02em | セクション大見出し |
| Section Heading | 24px (1.5rem) | 500 | 1.4 | 0.2px | 0.03em | セクション見出し |
| Card Heading | 22px (1.375rem) | 400 | 1.4 | 0px | 0.03em | カード見出し |
| Sub-heading | 20px (1.25rem) | 500 | 1.6 | 0.2px | 0.04em | サブ見出し |
| Body Large | 18px (1.125rem) | 400 | 1.6 | 0.2px | 0.04em | リード文 |
| Body | 16px (1rem) | 500 | 1.8 | 0.2px | 0.04em | 本文（weight 500 で暗い面の可読性確保） |
| Button | 16px (1rem) | 600 | 1.15 | 0.3px | 0.04em | ボタンラベル |
| Nav Link | 16px (1rem) | 500 | 1.4 | 0.3px | 0.04em | ナビリンク |
| Caption | 14px (0.875rem) | 500 | 1.4 | 0.2px | 0.02em | キャプション |
| Small | 12px (0.75rem) | 600 | 1.5 | 0px | 0.02em | バッジ、タグ |
| Code | 14px (0.875rem) | 500 | 1.6 | 0.3px | — | コードブロック |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- ダーク面では weight 500 を本文のベースラインに（可読性向上）
- `font-display: swap` を必ず指定
- Google Fonts: `Inter` wght@400;500;600 + `Noto Sans JP` wght@400;500;700

## 4. Component Stylings

### Buttons

**Primary Pill**
- Background: transparent
- Text: `#ffffff`
- Radius: 86px（ピル型）
- Shadow: `rgba(255, 255, 255, 0.1) 0px 1px 0px 0px inset`
- Hover: opacity 0.6

**CTA（Download）**
- Background: `hsla(0, 0%, 100%, 0.815)`
- Text: `#18191a`
- Radius: 86px（ピル型）
- Hover: `#ffffff` 背景

**Secondary**
- Background: transparent
- Text: `#ffffff`
- Border: `1px solid rgba(255, 255, 255, 0.1)`
- Radius: 6px
- Shadow: `rgba(0, 0, 0, 0.03) 0px 7px 3px`
- Hover: opacity 0.6

**Ghost**
- Background: transparent
- Text: `#6a6b6c`
- Radius: 86px
- Hover: opacity 0.6、テキスト白

### Cards
- Background: `#101111`
- Border: `1px solid rgba(255, 255, 255, 0.06)`
- Radius: 12px〜16px
- Elevated: ring shadow `rgb(27, 28, 30) 0px 0px 0px 1px` + `rgb(7, 8, 10) 0px 0px 0px 1px inset`
- Feature: warm glow `rgba(215, 201, 175, 0.05) 0px 0px 20px 5px`

### Input Fields
- Background: `#07080a`
- Border: `1px solid rgba(255, 255, 255, 0.08)`
- Radius: 8px
- Focus: ブルーグロー `hsla(202, 100%, 67%, 0.15)`
- Text: `#f9f9f9`、Placeholder: `#6a6b6c`
- Label: `#9c9c9d` / 14px / weight 500

### Header / Navigation
- Background: `rgba(7, 8, 10, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Nav links: 14px / weight 500 / `#9c9c9d`, letter-spacing 0.3px, hover `#f9f9f9`
- CTA: Pill型ボタン（`hsla(0, 0%, 100%, 0.815)` bg）右配置
- Mobile: ハンバーガーメニュー

### Footer
- Background: `#07080a`（`border-top: 1px solid #252829`）
- Text: `#f9f9f9`（見出し）、`#9c9c9d`（リンク）
- Layout: 4列グリッド → 1列（モバイル）
- Bottom bar: `border-top: 1px solid #252829`, padding 24px 0

### Tabs

**Underline Variant**
- Inactive: `#9c9c9d` テキスト、border-bottom なし
- Active: `#55b3ff` テキスト、`border-bottom: 2px solid #55b3ff`
- Font: 16px / weight 500 / letter-spacing 0.2px

**Pill Variant**
- Inactive: `#101111` bg、`#9c9c9d` テキスト
- Active: `#55b3ff` bg、`#ffffff` テキスト
- Radius: 9999px
- Padding: 6px 16px

### Accordion / FAQ
- Container: `1px solid rgba(255, 255, 255, 0.06)`, radius 12px, padding 24px
- Question: 16px / weight 600 / `#f9f9f9`, letter-spacing 0.2px
- Answer: 16px / weight 500 / `#cecece`, line-height 1.8
- Chevron: `#9c9c9d`, 回転アニメーション toggle

### Table
- Header: `#101111` bg, 13px / weight 600 / `#9c9c9d` / uppercase, letter-spacing 0.3px
- Row border: `1px solid #252829`
- Row hover: `rgba(255, 255, 255, 0.03)` bg
- Cell: 16px / weight 500 / `#f9f9f9`

### Pricing Table
- Card: `#101111` bg, `1px solid rgba(255, 255, 255, 0.06)`, radius 16px, padding 32px
- Recommended: `border: 2px solid #55b3ff`, badge `#55b3ff` bg / `#ffffff` テキスト / radius 6px
- Price: 36px / weight 700 / `#ffffff`
- Feature list: 16px / weight 500、チェックマーク `#55b3ff`
- CTA: full-width CTA ボタン（`hsla(0, 0%, 100%, 0.815)` bg, `#18191a` text）

### Testimonial Card
- Background: `#101111`
- Border: `1px solid rgba(255, 255, 255, 0.06)`, radius 16px
- Quote: 15px / weight 500 / `#cecece`, line-height 1.8, letter-spacing 0.2px
- Author: 14px / weight 600 / `#f9f9f9`
- Avatar: 40px, radius 50%

### Alert / Notice

**Info**
- Background: `hsla(202, 100%, 67%, 0.10)`
- Border-left: `4px solid #55b3ff`
- Radius: 8px

**Success**
- Background: `rgba(95, 201, 146, 0.10)`
- Border-left: `4px solid #5fc992`
- Radius: 8px

**Warning**
- Background: `rgba(255, 188, 51, 0.10)`
- Border-left: `4px solid #ffbc33`
- Radius: 8px

### Step / Timeline
- Vertical line: `2px solid #252829`
- Circle: 32px, `#55b3ff` bg, `#ffffff` テキスト（ステップ番号）
- Step title: 18px / weight 600 / `#f9f9f9`, letter-spacing 0.2px
- Step body: 16px / weight 500 / `#cecece`

### Checklist
- Checkmark icon: `#55b3ff`
- Icon circle: 24px, `hsla(202, 100%, 67%, 0.15)` bg
- Text: 16px / weight 500 / `#f9f9f9`, line-height 2.0

### CTA Banner
- Background: `#55b3ff`
- Heading: 24px / weight 700 / `#ffffff`
- Button: `#ffffff` bg, `#55b3ff` テキスト, radius 86px
- Padding: 48px 32px

### Logo Bar
- Grayscale filter, opacity 0.5 → 1.0 hover
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `#252829` bg, radius 3px
- Fill: `#55b3ff` bg, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#101111` bg, radius 20px（16px + 4px）
- Shadow: `rgba(255, 255, 255, 0.05) 0px 1px 0px 0px inset, rgba(255, 255, 255, 0.25) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0px -1px 0px 0px inset`
- Max-width: 560px, padding 32px

### Floating CTA
- Position: fixed bottom-right（right 24px, bottom 24px）
- Background: `#55b3ff`
- Text: `#ffffff`, 16px / weight 600, letter-spacing 0.3px
- Radius: 86px
- Shadow: `rgb(27, 28, 30) 0px 0px 0px 1px, rgb(7, 8, 10) 0px 0px 0px 1px inset`
- Padding: 12px 24px

## 5. Layout Principles

### Spacing Scale
8px — base unit
1px, 2px, 3px, 4px, 8px, 10px, 12px, 16px, 20px, 24px, 32px, 40px

### Grid
- Max width: 1200px
- Section padding: 80px〜120px
- Card padding: 16px〜32px
- Component gaps: 8px〜16px

### Border Radius Scale
- 2px〜3px: マイクロ要素
- 4px〜5px: キーボードキー
- 6px: ボタン、バッジ
- 8px: 入力フィールド
- 12px: 標準カード
- 16px: 大型カード
- 20px: ヒーローカード
- 86px+: ピルボタン

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 | none | `#07080a` ページ背景 |
| Level 1 | `rgba(0, 0, 0, 0.28) 0px 1.189px 2.377px` | 微かなリフト |
| Level 2 (Ring) | `rgb(27, 28, 30) 0px 0px 0px 1px` + `rgb(7, 8, 10) 0px 0px 0px 1px inset` | ダブルリングカード |
| Level 3 (Button) | `rgba(255, 255, 255, 0.05) 0px 1px 0px 0px inset` + `rgba(255, 255, 255, 0.25) 0px 0px 0px 1px` + `rgba(0, 0, 0, 0.2) 0px -1px 0px 0px inset` | macOSネイティブボタン |
| Level 4 (Key) | 5層シャドウスタック | キーボードキーキャップ |
| Level 5 (Floating) | `rgba(0, 0, 0, 0.5) 0px 0px 0px 2px` + `rgba(255, 255, 255, 0.19) 0px 0px 14px` + insets | フローティングパネル |

### Shadow Philosophy
- 外側リングでコンテインメント（従来のボーダーを置換）
- インセットトップハイライト（`rgba(255, 255, 255, 0.05〜0.25)`）で光源をシミュレート
- インセットボトムダーク（`rgba(0, 0, 0, 0.2)`）で下部シャドウ

## 7. Do's and Don'ts

### Do
- `#07080a`（純黒ではない）を背景に — ブルーティントが本質
- 本文に正のレタースペーシング（+0.2px）を適用
- インセットハイライト付きの多層シャドウで macOS ネイティブ深度を演出
- Signature Red（`#FF6363`）はパンクチュエーション使い — ヒーローとエラー状態に限定
- `rgba(255, 255, 255, 0.06)` ボーダーでカードを囲む
- 本文は weight 500 をベースラインに（ダークモードの可読性）
- ピル型（86px+）を一次CTA、矩形（6px〜8px）を二次アクションに
- ホバーは opacity 遷移（0.6）で — 色変更ではない

### Don't
- 純黒（`#000000`）を背景に使わない — ブルーティントが差別化要素
- 本文に負のレタースペーシングを使わない
- 単層フラットシャドウを使わない — 常にインセットとペアで
- 本文に weight 400 を使わない — 500 でダーク面の薄さを防ぐ
- 暖色と寒色のボーダーを混ぜない
- 重いドロップシャドウをインセット無しで使わない
- 装飾・グラデーション・カラフル背景を加えない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 600px | 1列、ハンバーガーナビ、見出し 40px |
| Tablet | 600-1024px | 2〜3列グリッド |
| Desktop | 1024-1200px | フルレイアウト、64px見出し |
| Large Desktop | > 1200px | max-width コンテナ中央配置 |

- タッチターゲット最小 44px × 44px
- モバイルではキーボードショートカット表示を簡略化

## 9. Agent Prompt Guide

```
Primary BG: #07080a
Text: #f9f9f9
Brand accent: #FF6363
Interactive: #55b3ff
Secondary text: #9c9c9d
Card surface: #101111
Border: #252829

Heading font: Inter 600 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 500 (EN) + Noto Sans JP 400 (JP)

Radius: pills 86px, cards 12-16px, inputs 8px
Max width: 1200px
Section gap: 80-120px
```
