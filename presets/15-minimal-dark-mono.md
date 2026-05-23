# DESIGN.md — Minimal Dark Mono

純黒の虚空にフロストブルーのボーダーと3書体のエディトリアルヒエラルキーを配した、シネマティックな暗黒ミニマルデザイン。セリフ体のヒーロー見出し、ジオメトリックサンセリフのセクション見出し、サンセリフの本文という3層構造が雑誌のような品格を与える。アイシーブルーのボーダーが暗闇の中でクリスタルのように光る。

## 1. Visual Theme & Atmosphere

純黒（`#000000`）にニアホワイト（`#f0f0f0`）テキストが浮かぶ、写真ギャラリーのような制御された暗闇。3書体のエディトリアルヒエラルキー — セリフ体ヒーロー（96px）、ジオメトリックサンセリフのセクション見出し、サンセリフの本文 — が雑誌の表紙のような品格を生む。

フロストブルーのボーダーシステム `rgba(214, 235, 253, 0.19)` がすべてのコンテナに冷たくクリスタルな質感を与える。ピル型ボタン（9999px radius）、マルチカラーアクセント（オレンジ、グリーン、ブルー、イエロー、レッド）、等幅フォントをデザイン要素として活用。

**Key Characteristics:**
- 純黒背景にニアホワイト（`#f0f0f0`）テキスト — シアトリカルな暗闇
- 3書体ヒエラルキー: セリフ体（ヒーロー）、ジオメトリックサンセリフ（セクション）、サンセリフ（本文）
- フロストブルーボーダー: `rgba(214, 235, 253, 0.19)` — アイシーなシマー
- マルチカラーアクセント: オレンジ、グリーン、ブルー、イエロー、レッド（各CSS変数スケール）
- ピル型ボタン・タグ（9999px radius）
- 等幅フォントをデザイン要素として前面に活用
- リングシャドウ: `rgba(176, 199, 217, 0.145) 0px 0px 0px 1px`

## 2. Color Palette & Roles

### Primary
- **Void Black** (`#000000`): ページ背景
- **Near White** (`#f0f0f0`): プライマリテキスト
- **Pure White** (`#ffffff`): 最高強調テキスト、リンクハイライト

### Accent Scale — Orange
- **Orange 4** (`#ff5900`): 22% opacity — 微かなウォームグロー
- **Orange 10** (`#ff801f`): プライマリオレンジアクセント
- **Orange 11** (`#ffa057`): ライトオレンジ、二次使用

### Accent Scale — Green
- **Green 3** (`#22ff99`): 12% opacity — かすかなエメラルド
- **Green 4** (`#11ff99`): 18% opacity — サクセスインジケーター

### Accent Scale — Blue
- **Blue 4** (`#0075ff`): 34% opacity — ミディアムブルー
- **Blue 10** (`#3b9eff`): ブライトブルー — リンク、インタラクティブ要素

### Accent Scale — Other
- **Yellow 9** (`#ffc53d`): ウォームゴールド、警告・ハイライト
- **Red 5** (`#ff2047`): 34% opacity — エラー状態

### Neutral Scale
- **Silver** (`#a1a4a5`): 二次テキスト
- **Dark Gray** (`#464a4d`): 三次テキスト
- **Mid Gray** (`#5c5c5c`): ホバー状態
- **Medium Gray** (`#494949`): 四次テキスト

### Borders & Shadows
- **Frost Border** (`rgba(214, 235, 253, 0.19)`): シグネチャーアイシーボーダー
- **Frost Border Alt** (`rgba(217, 237, 254, 0.145)`): リストアイテム用の軽量版
- **Ring Shadow** (`rgba(176, 199, 217, 0.145) 0px 0px 0px 1px`): シャドウとしてのボーダー
- **Subtle Shadow** (`rgba(0, 0, 0, 0.1) 0px 1px 3px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px`): 微細カードエレベーション

## 3. Typography Rules

### Font Family
- **見出しセリフ（英語）**: `"Playfair Display", Georgia, serif` — ヒーローヘッドライン専用
- **見出しサンセリフ（英語）**: `"DM Sans", -apple-system, system-ui, sans-serif` — セクション見出し
- **見出し（日本語）**: `"Shippori Mincho", "Noto Sans JP", serif` — ヒーロー用 / `"Noto Sans JP", sans-serif` — セクション用
- **本文**: `"Inter", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"Source Code Pro", ui-monospace, SFMono-Regular, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 96px (6rem) | 400 | 1.00 | -0.96px | 0.02em | セリフ体、雑誌表紙風 |
| Display Hero (Mobile) | 76.8px (4.8rem) | 400 | 1.00 | -0.768px | 0.02em | モバイル縮小 |
| Section Heading | 56px (3.5rem) | 400 | 1.20 | -2.8px | 0.02em | ジオメトリックサンセリフ |
| Sub-heading | 20px (1.25rem) | 400 | 1.4 | normal | 0.03em | ジオメトリックサンセリフ |
| Sub-heading Compact | 16px (1rem) | 400 | 1.5 | -0.8px | 0.04em | コンパクトサブ |
| Feature Title | 24px (1.5rem) | 500 | 1.5 | normal | 0.03em | サンセリフ |
| Body Large | 18px (1.125rem) | 400 | 1.7 | normal | 0.04em | リード文 |
| Body | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 本文 |
| Body Semibold | 16px (1rem) | 600 | 1.8 | normal | 0.04em | 強調本文 |
| Nav Link | 14px (0.875rem) | 500 | 1.43 | 0.35px | 0.04em | 正のトラッキング |
| Button / Link | 14px (0.875rem) | 500-600 | 1.43 | normal | 0.04em | ボタン、CTA |
| Caption | 14px (0.875rem) | 400 | 1.6 | normal | 0.02em | 説明文 |
| Small | 12px (0.75rem) | 400-500 | 1.5 | normal | 0.02em | タグ、メタ |
| Code Body | 16px (1rem) | 400 | 1.5 | normal | — | コードブロック |
| Code Small | 14px (0.875rem) | 400 | 1.43 | normal | — | インラインコード |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- ヒーロー見出し（日本語）は Shippori Mincho で雑誌的な品格を演出
- セクション見出し以下（日本語）は Noto Sans JP で可読性を優先
- `font-display: swap` を必ず指定
- Google Fonts: `Playfair Display` wght@400 + `DM Sans` wght@400;500 + `Inter` wght@400;500;600 + `Shippori Mincho` wght@400;700 + `Noto Sans JP` wght@400;500;700 + `Source Code Pro` wght@400;500

## 4. Component Stylings

### Buttons

**Primary Transparent Pill**
- Background: transparent
- Text: `#f0f0f0`
- Padding: 5px 12px
- Radius: 9999px（フルピル）
- Border: `1px solid rgba(214, 235, 253, 0.19)`（フロストボーダー）
- Hover: `rgba(255, 255, 255, 0.28)` 背景

**White Solid Pill**
- Background: `#ffffff`
- Text: `#000000`
- Padding: 5px 12px
- Radius: 9999px
- 高コントラストCTA

**Ghost Button**
- Background: transparent
- Text: `#f0f0f0`
- Radius: 4px
- Hover: 微細な背景ティント

### Cards & Containers
- Background: transparent or 微かなダークティント
- Border: `1px solid rgba(214, 235, 253, 0.19)`（フロストボーダー）
- Radius: 16px（標準）、24px（大型パネル）
- Shadow: `rgba(176, 199, 217, 0.145) 0px 0px 0px 1px`（リングシャドウ）
- 従来の box-shadow エレベーションは使用しない

### Input Fields
- Text: `#f0f0f0`
- Radius: 4px
- Focus: シャドウベースのリング

### Navigation
- スティッキーダークヘッダー、フロストボーダー下線
- ナビリンク: 14px / weight 500 / +0.35px tracking
- ピル型CTAを右端に配置

### Header / Navigation
- Background: `rgba(0, 0, 0, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Border-bottom: `1px solid rgba(214, 235, 253, 0.19)`
- Nav links: 14px / weight 500 / `#a1a4a5`, letter-spacing 0.35px, hover `#f0f0f0`
- CTA: White Solid Pill（`#ffffff` bg）右配置
- Mobile: ハンバーガーメニュー

### Footer
- Background: `#000000`（`border-top: 1px solid rgba(214, 235, 253, 0.19)`）
- Text: `#f0f0f0`（見出し）、`#a1a4a5`（リンク）
- Layout: 4列グリッド → 1列（モバイル）
- Bottom bar: `border-top: 1px solid rgba(214, 235, 253, 0.19)`, padding 24px 0

### Tabs

**Underline Variant**
- Inactive: `#a1a4a5` テキスト、border-bottom なし
- Active: `#ff801f` テキスト、`border-bottom: 2px solid #ff801f`
- Font: 16px / weight 500

**Pill Variant**
- Inactive: transparent bg、`#a1a4a5` テキスト、`1px solid rgba(214, 235, 253, 0.19)`
- Active: `#ff801f` bg、`#000000` テキスト
- Radius: 9999px
- Padding: 6px 16px

### Accordion / FAQ
- Container: `1px solid rgba(214, 235, 253, 0.19)`, radius 16px, padding 24px
- Question: 16px / weight 600 / `#f0f0f0`
- Answer: 16px / weight 400 / `#a1a4a5`, line-height 1.8
- Chevron: `#a1a4a5`, 回転アニメーション toggle

### Table
- Header: transparent bg, `border-bottom: 1px solid rgba(214, 235, 253, 0.19)`, 13px / weight 600 / `#a1a4a5` / uppercase
- Row border: `1px solid rgba(217, 237, 254, 0.145)`
- Row hover: `rgba(255, 255, 255, 0.03)` bg
- Cell: 16px / weight 400 / `#f0f0f0`

### Pricing Table
- Card: transparent bg, `1px solid rgba(214, 235, 253, 0.19)`, radius 16px, padding 32px
- Recommended: `border: 2px solid #ff801f`, badge `#ff801f` bg / `#000000` テキスト / radius 9999px
- Price: 36px / weight 700 / `#ffffff`
- Feature list: 16px / weight 400、チェックマーク `#ff801f`
- CTA: full-width White Solid Pill ボタン

### Testimonial Card
- Background: transparent
- Border: `1px solid rgba(214, 235, 253, 0.19)`, radius 16px
- Shadow: `rgba(176, 199, 217, 0.145) 0px 0px 0px 1px`
- Quote: 15px / weight 400 / `#f0f0f0`, line-height 1.8
- Author: 14px / weight 600 / `#ffffff`
- Avatar: 40px, radius 50%

### Alert / Notice

**Info**
- Background: `rgba(59, 158, 255, 0.10)`
- Border-left: `4px solid #3b9eff`
- Radius: 8px

**Success**
- Background: `rgba(17, 255, 153, 0.10)`
- Border-left: `4px solid #11ff99`
- Radius: 8px

**Warning**
- Background: `rgba(255, 197, 61, 0.10)`
- Border-left: `4px solid #ffc53d`
- Radius: 8px

### Step / Timeline
- Vertical line: `2px solid rgba(214, 235, 253, 0.19)`
- Circle: 32px, `#ff801f` bg, `#000000` テキスト（ステップ番号）
- Step title: 18px / weight 600 / `#f0f0f0`
- Step body: 16px / weight 400 / `#a1a4a5`

### Checklist
- Checkmark icon: `#ff801f`
- Icon circle: 24px, `rgba(255, 128, 31, 0.15)` bg
- Text: 16px / weight 400 / `#f0f0f0`, line-height 2.0

### CTA Banner
- Background: `#ff801f`
- Heading: 24px / weight 700 / `#ffffff`
- Button: `#ffffff` bg, `#ff801f` テキスト, radius 9999px
- Padding: 48px 32px

### Logo Bar
- Grayscale filter, opacity 0.5 → 1.0 hover
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `rgba(214, 235, 253, 0.19)` bg, radius 3px
- Fill: `#ff801f` bg, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#000000` bg, `1px solid rgba(214, 235, 253, 0.19)`, radius 20px（16px + 4px）
- Shadow: `rgb(0, 0, 0) 0px 0px 0px 8px`
- Max-width: 560px, padding 32px

### Floating CTA
- Position: fixed bottom-right（right 24px, bottom 24px）
- Background: `#ff801f`
- Text: `#000000`, 14px / weight 600
- Radius: 9999px
- Shadow: `rgba(0, 0, 0, 0.1) 0px 1px 3px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px`
- Padding: 12px 24px

## 5. Layout Principles

### Spacing Scale
8px — base unit
1px, 2px, 4px, 5px, 6px, 7px, 8px, 10px, 12px, 16px, 20px, 24px, 30px, 32px, 40px

### Grid
- Max width: 1200px
- Section padding: 80px〜120px
- Card padding: 24px〜32px

### Border Radius Scale
- Sharp (4px): ゴーストボタン、入力
- Standard (8px): タブ、コンテンツブロック
- Card (12px): クリップボードボタン、中型コンテナ
- Large (16px): フィーチャーカード、画像
- Section (24px): 大型パネル
- Pill (9999px): CTA、タグ、バッジ

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Flat (Level 0) | none | デフォルト — 黒の虚空上のほとんどの要素 |
| Ring (Level 1) | `rgba(176, 199, 217, 0.145) 0px 0px 0px 1px` | カード、コンテナのシャドウボーダー |
| Frost Border (Level 1b) | `1px solid rgba(214, 235, 253, 0.19)` | ボタン、区切り線、タブ |
| Subtle (Level 2) | `rgba(0, 0, 0, 0.1) 0px 1px 3px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | 軽微なカードエレベーション |
| Focus (Level 3) | `rgb(0, 0, 0) 0px 0px 0px 8px` | フォーカスリング |

### Shadow Philosophy
純黒背景では従来のシャドウは見えない。深度はフロストボーダー（`rgba(214, 235, 253, 0.19)`）で演出 — アイシーブルーの細い線が暗闘の中で光を受ける「宇宙に浮かぶガラスパネル」の美学。

## 7. Do's and Don'ts

### Do
- 純黒（`#000000`）をページ背景に — 虚空がキャンバス
- フロストボーダー `rgba(214, 235, 253, 0.19)` をすべての構造線に
- セリフ体はヒーロー見出し（96px）のみ、ジオメトリックサンセリフはセクション見出し、サンセリフは本文
- ピル型（9999px）をCTA・タグに適用
- マルチカラーアクセント（オレンジ/グリーン/ブルー/イエロー/レッド）を透明度変化で使用
- シャドウはリングレベル（0px 0px 0px 1px）に留める
- ナビリンクに +0.35px レタースペーシング

### Don't
- 背景を `#000000` より明るくしない
- ニュートラルグレーのボーダーを使わない — 必ずフロストブルーティント
- セリフ体を本文に使わない — ディスプレイ専用
- 同じコンポーネント内でアクセントカラーを混ぜない
- エレベーションに box-shadow を使わない — フロストボーダーで代替
- ナビリンクに負のレタースペーシングを使わない

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 600px | 1列、76.8pxヒーロー、タイトパディング |
| Desktop | > 600px | フルレイアウト、96pxヒーロー |

- ヒーロー: 96px → 76.8px（モバイル）
- ナビゲーション: 水平 → ハンバーガー
- コードパネル: 幅維持、必要に応じて横スクロール

## 9. Agent Prompt Guide

```
Background: #000000
Primary text: #f0f0f0
Secondary text: #a1a4a5
Border: rgba(214, 235, 253, 0.19)
Orange accent: #ff801f
Green accent: #11ff99 (18%)
Blue accent: #3b9eff
Ring shadow: rgba(176, 199, 217, 0.145) 0px 0px 0px 1px

Hero font: Playfair Display 400 (EN) + Shippori Mincho 400 (JP)
Section font: DM Sans 400 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)
Code font: Source Code Pro 400

Radius: pills 9999px, cards 16px, inputs 4px
Max width: 1200px
Section gap: 80-120px
```
