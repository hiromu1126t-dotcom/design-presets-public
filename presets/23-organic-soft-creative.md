# DESIGN.md — Organic Soft Creative

温かみのあるクリーム背景にカラフルなスウォッチカラーが弾ける、遊び心あるクラフト感のデザイン。手触り感のあるボーダーとプレイフルなホバーアニメーションで、ものづくりの喜びを表現する。

## 1. Visual Theme & Atmosphere

ウォームクリーム（`#faf9f7`）のキャンバスにオート麦色のボーダー（`#dad4c8`）が手漉き紙のような質感を与え、その上にマッチャグリーン・スラッシーシアン・レモンゴールド・ウベパープル・ポメグラネイトピンク・ブルーベリーネイビーの鮮やかなスウォッチカラーが踊るデザイン。ホバー時にボタンが回転＋跳ね上がり＋ハードシャドウで物理的な楽しさを生む。

**Key Characteristics:**
- ウォームクリーム（`#faf9f7`）背景にオート麦色ボーダー（`#dad4c8`）
- 名前付きスウォッチパレット: Matcha, Slushie, Lemon, Ube, Pomegranate, Blueberry
- プレイフルなホバーアニメーション: `rotateZ(-8deg)` + `translateY(-80%)` + ハードオフセットシャドウ
- 寛大な border-radius: 24px カード、40px セクション、1584px ピル
- ソリッド＋ダッシュボーダーの混在
- 多層シャドウ（インセットハイライト付き）

## 2. Color Palette & Roles

### Primary
- **Black** (`#000000`): テキスト、見出し
- **Pure White** (`#ffffff`): カード背景、ボタン背景
- **Warm Cream** (`#faf9f7`): ページ背景 — 温かい紙のようなキャンバス

### Swatch Palette — Named Colors

**Matcha (Green)**
- **Matcha 300** (`#84e7a5`): ライトグリーンアクセント
- **Matcha 600** (`#078a52`): ミドルグリーン
- **Matcha 800** (`#02492a`): ディープグリーン（ダークセクション用）

**Slushie (Cyan)**
- **Slushie 500** (`#3bd3fd`): ブライトシアンアクセント
- **Slushie 800** (`#0089ad`): ディープティール

**Lemon (Gold)**
- **Lemon 400** (`#f8cc65`): ウォームペールゴールド
- **Lemon 500** (`#fbbd41`): プライマリゴールド
- **Lemon 700** (`#d08a11`): ディープアンバー
- **Lemon 800** (`#9d6a09`): ダークアンバー

**Ube (Purple)**
- **Ube 300** (`#c1b0ff`): ソフトラベンダー
- **Ube 800** (`#43089f`): ディープパープル
- **Ube 900** (`#32037d`): ダーケストパープル

**Pomegranate (Pink/Red)**
- **Pomegranate 400** (`#fc7981`): ウォームコーラルピンク

**Blueberry (Navy Blue)**
- **Blueberry 800** (`#01418d`): ディープネイビー

### Neutral Scale (Warm)
- **Warm Silver** (`#9f9b93`): 二次/ミュートテキスト
- **Warm Charcoal** (`#55534e`): 三次テキスト
- **Dark Charcoal** (`#333333`): リンクテキスト

### Surface & Border
- **Oat Border** (`#dad4c8`): プライマリボーダー — 温かいクリーム色の構造線
- **Oat Light** (`#eee9df`): セカンダリ（明るめ）ボーダー
- **Cool Border** (`#e6e8ec`): クール色調ボーダー
- **Dark Border** (`#525a69`): ダークセクション用ボーダー

### Badges
- **Badge Blue Bg** (`#f0f8ff`): ブルーバッジサーフェス
- **Badge Blue Text** (`#3859f9`): ビビッドブルーバッジテキスト
- **Focus Ring** (`rgb(20, 110, 245) solid 2px`): フォーカスインジケーター

### Shadows
- **Clay Shadow** (`rgba(0,0,0,0.1) 0px 1px 1px, rgba(0,0,0,0.04) 0px -1px 1px inset, rgba(0,0,0,0.05) 0px -0.5px 1px`): 多層インセットハイライト
- **Hard Offset** (`rgb(0,0,0) -7px 7px`): ホバー状態 — プレイフルなハードシャドウ

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"DM Sans", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"DM Sans", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"Space Mono", monospace`
- font-family 指定順: 英語フォント → 日本語フォント（英数字に英語フォントを適用）

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 80px (5rem) | 600 | 1.4 | -3.2px | 0.02em | 最大見出し |
| Display Secondary | 60px (3.75rem) | 600 | 1.4 | -2.4px | 0.02em | セカンダリ見出し |
| Section Heading | 44px (2.75rem) | 600 | 1.4 | -0.88px〜-1.32px | 0.02em | セクション見出し |
| Card Heading | 32px (2rem) | 600 | 1.4 | -0.64px | 0.03em | カード見出し |
| Feature Title | 20px (1.25rem) | 600 | 1.5 | -0.4px | 0.03em | フィーチャータイトル |
| Sub-heading | 20px (1.25rem) | 500 | 1.5 | -0.16px | 0.03em | サブ見出し |
| Body Large | 20px (1.25rem) | 400 | 1.5 | normal | 0.04em | 大本文 |
| Body | 18px (1.125rem) | 400 | 1.7 | -0.36px | 0.04em | 本文 |
| Body Standard | 16px (1rem) | 400 | 1.7 | normal | 0.04em | 標準本文 |
| Body Medium | 16px (1rem) | 500 | 1.5 | -0.16px〜-0.32px | 0.04em | 中ウェイト本文 |
| Button | 16px (1rem) | 500 | 1.5 | -0.16px | 0.04em | ボタンラベル |
| Button Large | 24px (1.5rem) | 400 | 1.5 | normal | 0.04em | 大ボタン |
| Button Small | 12.8px (0.8rem) | 500 | 1.5 | -0.128px | 0.02em | 小ボタン |
| Nav Link | 15px (0.94rem) | 500 | 1.7 | normal | 0.04em | ナビリンク |
| Caption | 14px (0.875rem) | 400 | 1.6 | -0.14px | 0.02em | キャプション |
| Small | 12px (0.75rem) | 400 | 1.5 | normal | 0.02em | 小テキスト |
| Uppercase Label | 12px (0.75rem) | 600 | 1.4 | 1.08px | 0.06em | 大文字ラベル |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `DM Sans` wght@400;500;600 + `Noto Sans JP` wght@400;500;700 + `Space Mono` wght@400;700

## 4. Component Stylings

### Buttons

**Primary (Transparent with Hover Animation)**
- Background: transparent (`rgba(239, 241, 243, 0)`)
- Text: `#000000`
- Padding: 6.4px 12.8px
- Border: none（またはアウトライン: `1px solid #717989`）
- Hover: 背景がスウォッチカラーに変化、テキスト白、`rotateZ(-8deg)`, `translateY(-80%)`, ハードシャドウ `rgb(0,0,0) -7px 7px`
- Focus: `rgb(20, 110, 245) solid 2px`

**White Solid**
- Background: `#ffffff`
- Text: `#000000`
- Padding: 6.4px
- Hover: スウォッチカラーに変化 + 回転＋シャドウアニメーション

**Ghost Outlined**
- Background: transparent
- Text: `#000000`
- Padding: 8px
- Border: `1px solid #717989`
- Radius: 4px
- Hover: スウォッチカラー背景、白テキスト、回転アニメーション

### Cards & Containers
- Background: `#ffffff`（クリームキャンバス上）
- Border: `1px solid #dad4c8`（ウォームオート）または `1px dashed #dad4c8`
- Radius: 12px（標準）、24px（フィーチャー）、40px（セクション）
- Shadow: `rgba(0,0,0,0.1) 0px 1px 1px, rgba(0,0,0,0.04) 0px -1px 1px inset, rgba(0,0,0,0.05) 0px -0.5px 1px`
- スウォッチパレットをセクション背景に使用

### Input Fields
- Text: `#000000`
- Border: `1px solid #717989`
- Radius: 4px
- Focus: `rgb(20, 110, 245) solid 2px`

### Navigation
- クリーム背景にスティッキートップナビ
- 15px weight 500 ナビリンク
- ボーダーボトム: `1px solid #dad4c8`
- モバイル: 767px でハンバーガー

### Distinctive Components

**Swatch Color Sections**
- スウォッチカラー背景のフル幅セクション（matcha green, slushie cyan, ube purple, lemon gold）
- ダークスウォッチには白テキスト、ライトスウォッチには黒テキスト

**Playful Hover Buttons**
- ホバー時に -8deg 回転 + 上方移動
- ハードオフセットシャドウ（`-7px 7px`）
- コントラストスウォッチカラーに背景遷移

**Dashed Border Elements**
- ダッシュボーダー（`1px dashed #dad4c8`）をソリッドボーダーと併用
- 手描き感のあるクラフト的品質を追加

### Header / Navigation
- Background: `rgba(250,249,247,0.85)`, `backdrop-filter: blur(12px)`
- Position: `fixed`, top 0, `z-index: 100`, height 64px
- Nav links: 14px weight 500, `#9f9b93`, hover `#000000`
- Border-bottom: `1px solid #dad4c8`
- Mobile: ハンバーガーメニュー、767px 以下で切替

### Footer
- Background: `#000000`
- Text: `#ffffff`, リンク `#84e7a5` hover
- Layout: 4カラムグリッド → モバイル1カラム
- Bottom bar: `border-top: 1px solid #55534e`
- Radius: 40px（コンテナ）
- Padding: 48px 0

### Tabs

**Underline Variant**
- Border-bottom: `2px solid transparent`（非アクティブ）
- Active: `border-bottom: 2px solid #078a52`
- Text: 14px weight 500, `#9f9b93`、active `#000000`

**Pill Variant**
- Active: background `#078a52`, text `#ffffff`
- Inactive: background `#faf9f7`, text `#9f9b93`, border `1px solid #dad4c8`
- Radius: 9999px
- Padding: 8px 16px

### Accordion / FAQ
- Container: `1px solid #dad4c8`, radius 12px
- Question: 16px weight 600, `#000000`
- Answer: 16px weight 400, `#55534e`, line-height 1.7
- Chevron: `#9f9b93`, 回転アニメーション
- Divider: `1px solid #dad4c8`
- Padding: 16px 20px

### Table
- Header bg: `#faf9f7`
- Header text: 13px weight 600 uppercase, `#9f9b93`
- Row border: `1px solid #dad4c8`
- Row hover: `rgba(7,138,82,0.04)`
- Cell padding: 12px 16px

### Pricing Table
- Card: `1px solid #dad4c8`, radius 24px
- Recommended: `border: 2px solid #078a52`, バッジ `#078a52` bg + `#ffffff` text
- Price: 36px weight 700, `#000000`
- Feature list: checkmark `#078a52`, 16px weight 400
- CTA: フル幅、スウォッチカラー bg、radius 12px

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid #dad4c8`, radius 24px
- Shadow: `rgba(0,0,0,0.1) 0px 1px 1px, rgba(0,0,0,0.04) 0px -1px 1px inset, rgba(0,0,0,0.05) 0px -0.5px 1px`
- Quote: 15px weight 400, `#000000`, line-height 1.7
- Author: 14px weight 600, `#000000`
- Avatar: 40px, `border-radius: 50%`

### Alert / Notice

**Info**
- Background: `rgba(7,138,82,0.1)`
- Border-left: `4px solid #078a52`
- Radius: 12px
- Text: 14px weight 500, `#000000`

**Success**
- Background: `rgba(132,231,165,0.2)`
- Border-left: `4px solid #84e7a5`

**Warning**
- Background: `rgba(251,189,65,0.15)`
- Border-left: `4px solid #fbbd41`

### Step / Timeline
- Vertical line: `2px solid #dad4c8`
- Circle: 32px, background `#078a52`, text `#ffffff`
- Step title: 18px weight 600, `#000000`
- Step body: 16px weight 400, `#55534e`

### Checklist
- Checkmark: `#078a52` icon
- Circle bg: `rgba(7,138,82,0.15)`, 24px
- Text: 16px weight 400, `#000000`, line-height 2.0

### CTA Banner
- Background: `#078a52`
- Heading: 24px weight 700, `#ffffff`
- Button: `#ffffff` bg, `#078a52` text, 12px radius
- Padding: 48px

### Logo Bar
- Filter: `grayscale(1)`, opacity `0.5` → hover `1.0`
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `#dad4c8`, radius 3px
- Fill: `#078a52`, radius 3px

### Modal / Dialog
- Overlay: `rgba(0,0,0,0.6)`
- Card: `#ffffff` bg, radius 28px
- Shadow: `rgba(0,0,0,0.1) 0px 1px 1px, rgba(0,0,0,0.04) 0px -1px 1px inset, rgba(0,0,0,0.05) 0px -0.5px 1px`
- Max-width: 560px
- Padding: 32px

### Floating CTA
- Position: fixed, bottom-right (24px offset)
- Background: `#078a52`
- Text: `#ffffff`, 14px weight 500
- Radius: 9999px
- Padding: 12px 24px
- Shadow: `rgb(0,0,0) -7px 7px`

## 5. Layout Principles

### Spacing Scale
1px — ヘアライン
4px — マイクロ間隔
6.4px — タイトパディング
8px — ベース間隔
12px — 標準コンポーネント間隔
16px — セクション内パディング
18px — 中間隔
20px — 要素間隔
24px — 大間隔

### Grid
- Max width: コンテンツ幅中央揃え
- カードグリッド: デスクトップで2〜3列
- スウォッチカラーセクションがグリッドを破る
- フッター: 40px radius コンテナ

### Border Radius Scale
- 4px: ゴーストボタン、入力
- 8px: 小カード、画像
- 11px: タグバッジ
- 12px: 標準カード、ボタン
- 24px: フィーチャーカード、画像、パネル
- 40px: 大セクション、フッター、コンテナ
- 1584px: CTA、ピル型ボタン

### Whitespace
- ウォームクリーム背景がコンテンツブロック間の温かい休憩を提供
- スウォッチカラーセクションの交互配置で色によるリズムを生成
- カード内はコンパクトに、外側は寛大なスペーシング

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Flat (Level 0) | none | クリームキャンバス |
| Clay Shadow (Level 1) | `rgba(0,0,0,0.1) 0px 1px 1px, rgba(0,0,0,0.04) 0px -1px inset, rgba(0,0,0,0.05) 0px -0.5px` | カード、ボタン |
| Hover Hard (Level 2) | `rgb(0,0,0) -7px 7px` | ホバー状態 |
| Focus (Level 3) | `rgb(20, 110, 245) solid 2px` | キーボードフォーカスリング |

### Shadow Philosophy
下方キャスト（`0px 1px 1px`）+ 上方インセットハイライト（`0px -1px 1px inset`）+ サブトルエッジ（`0px -0.5px 1px`）の三層構成。「粘土に押し込まれた」ような質感で、要素が浮きつつも埋め込まれた感覚を生む。ホバー時のハードシャドウ（`-7px 7px`）はレトロ印刷風で物理的遊び心を追加。

## 7. Do's and Don'ts

### Do
- ウォームクリーム（`#faf9f7`）をページ背景に使用 — 温かさがアイデンティティ
- スウォッチパレット（Matcha, Slushie, Lemon, Ube, Pomegranate, Blueberry）をセクション背景に
- プレイフルなホバーアニメーション: `rotateZ(-8deg)`, `translateY(-80%)`, ハードシャドウ
- ウォームオートボーダー（`#dad4c8`）を使用 — ニュートラルグレーではなく
- ソリッドとダッシュボーダーを混在させる
- 寛大な radius: 24px カード、40px セクション

### Don't
- クールグレー背景を使わない — ウォームクリーム（`#faf9f7`）は必須
- ニュートラルグレーボーダー（`#ccc`, `#ddd`）を使わない
- 1セクションに3色以上のスウォッチカラーを混ぜない
- サブトルなホバーエフェクトを使わない — 回転＋ハードシャドウがシグネチャー
- フィーチャーカードの radius を 12px 未満にしない
- 標準的なぼかしシャドウを使わない — ハードオフセットと多層インセット
- 大文字ラベルの 1.08px tracking を忘れない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile Small | < 479px | 1列、タイトパディング |
| Mobile | 479-767px | 標準モバイル、スタックレイアウト |
| Tablet | 768-991px | 2列グリッド、コンデンスナビ |
| Desktop | 992px+ | フルレイアウト、3列グリッド |

- ヒーロー: 80px → 60px → モバイルでさらに縮小
- ナビ: 水平 → 767px でハンバーガー
- カードグリッド: 3列 → 2列 → 1列
- タッチターゲット最小 44px × 44px

## 9. Agent Prompt Guide

このデザインでページを生成する際のクイックリファレンス：

```
Background: #faf9f7 (Warm Cream)
Text: #000000 (Black)
Secondary Text: #9f9b93 (Warm Silver)
Border: #dad4c8 (Oat)
Green: #078a52 (Matcha 600)
Cyan: #3bd3fd (Slushie 500)
Gold: #fbbd41 (Lemon 500)
Purple: #43089f (Ube 800)
Pink: #fc7981 (Pomegranate 400)

Heading font: DM Sans 600 (EN) + Noto Sans JP 700 (JP)
Body font: DM Sans 400 (EN) + Noto Sans JP 400 (JP)
Code font: Space Mono

Radius: 12px (cards), 24px (features), 40px (sections)
Hover: rotateZ(-8deg) translateY(-80%) + hard shadow -7px 7px
Shadow: rgba(0,0,0,0.1) 0px 1px 1px, inset highlight
```
