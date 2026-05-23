# DESIGN.md — Warm Coral Marketplace

コーラルレッドのアクセントとフォトファースト設計のマーケットプレイスデザイン。写真が主役となり、温かみのあるニアブラックと丸みを帯びたコンポーネントで、旅行雑誌のような閲覧体験を提供する。

## 1. Visual Theme & Atmosphere

白いキャンバスにコーラルレッド（`#ff385c`）を唯一のブランドアクセントとして配した、写真中心のマーケットプレイスデザイン。温かみのあるニアブラック（`#222222`）のテキスト、ジェネラスなボーダーラジアス（8px-32px）、3層シャドウシステムが触覚的で招待的なインターフェースを作り出す。

**Key Characteristics:**
- 白いキャンバスにコーラルレッド（`#ff385c`）が唯一のブランドアクセント
- ウォームニアブラック（`#222222`）— 純黒ではない
- 3層カードシャドウ: ボーダーリング + ソフトブラー + ストロングブラー
- ジェネラスなボーダーラジアス: 8px ボタン、14px バッジ、20px カード、32px 大要素
- 写真ファースト — 画像がヒーローコンテンツ
- ウェイト500-700の温かみのあるタイポグラフィ
- 円形ナビゲーションコントロール（50% radius）
- ラベンダー（`#460479`）とマゼンタ（`#92174d`）でプレミアムティア

## 2. Color Palette & Roles

### Primary Brand
- **Coral Red** (`#ff385c`): プライマリCTA、ブランドアクセント、アクティブ状態
- **Deep Coral** (`#e00b41`): ボタン押下・ダークバリアント
- **Error Red** (`#c13515`): エラーテキスト（ライト背景）
- **Error Dark** (`#b32505`): エラーホバー

### Premium Tiers
- **Deep Purple** (`#460479`): プレミアムティアのブランディング
- **Premium Magenta** (`#92174d`): 上位ティアのブランディング

### Text Scale
- **Near Black** (`#222222`): プライマリテキスト — 温かみのある黒
- **Focused Gray** (`#3f3f3f`): フォーカス状態テキスト
- **Secondary Gray** (`#6a6a6a`): 二次テキスト、説明文
- **Disabled** (`rgba(0,0,0,0.24)`): 無効状態

### Interactive
- **Legal Blue** (`#428bff`): 法的リンク、情報表示
- **Border Gray** (`#c1c1c1`): カード・区切りのボーダー
- **Light Surface** (`#f2f2f2`): ナビゲーションボタン、二次面

### Surface & Shadow
- **Pure White** (`#ffffff`): ページ背景、カード面
- **Card Shadow** (`rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px`): 3層カードシャドウ
- **Hover Shadow** (`rgba(0,0,0,0.08) 0px 4px 12px`): ホバー時の浮遊感

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文（英語）**: `"Inter", -apple-system, system-ui, sans-serif`
- **本文（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Section Heading | 28px (1.75rem) | 700 | 1.5 | normal | 0.03em | プライマリ見出し |
| Card Heading | 22px (1.375rem) | 600 | 1.4 | -0.44px | 0.03em | カード・カテゴリタイトル |
| Sub-heading | 21px (1.3125rem) | 700 | 1.5 | normal | 0.03em | サブ見出し |
| Feature Title | 20px (1.25rem) | 600 | 1.4 | -0.18px | 0.03em | フィーチャー見出し |
| UI Medium | 16px (1rem) | 500 | 1.5 | normal | 0.04em | ナビ、強調テキスト |
| UI Semibold | 16px (1rem) | 600 | 1.5 | normal | 0.04em | 強い強調 |
| Button | 16px (1rem) | 500 | 1.0 | normal | 0.04em | ボタンラベル |
| Body | 16px (1rem) | 400 | 1.8 | normal | 0.04em | 標準本文 |
| Body Medium | 16px (1rem) | 500 | 1.7 | normal | 0.04em | ミディアム本文 |
| Caption | 14px (0.875rem) | 600 | 1.7 | normal | 0.02em | ソルトキャプション |
| Small | 13px (0.8125rem) | 400 | 1.5 | normal | 0.02em | 説明 |
| Tag | 12px (0.75rem) | 400-700 | 1.5 | normal | 0.04em | タグ、価格 |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 15px（モバイル）/ 16px（デスクトップ）
- ウェイト500-700が中心 — 見出しに300/400は使わない
- `font-display: swap` を必ず指定
- Google Fonts: `Inter` wght@400;500;600;700 + `Noto Sans JP` wght@400;500;700

## 4. Component Stylings

### Buttons

**Primary Dark**
- Background: `#222222`（ニアブラック）
- Text: `#ffffff`
- Padding: 0px 24px
- Radius: 8px
- Hover: ブランドアクセントカラーへ遷移
- Focus: `0 0 0 2px` リング + scale(0.92)

**Circular Nav**
- Background: `#f2f2f2`
- Text: `#222222`
- Radius: 50%
- Hover: `rgba(0,0,0,0.08) 0px 4px 12px` + translateX(50%)
- Active: 4px white border ring
- Focus: scale(0.92)

### Cards
- Background: `#ffffff`
- Radius: 14px（バッジ）、20px（カード）、32px（大型）
- Shadow: `rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px`
- リスティングカード: 上部にフルワイド写真、下部に詳細
- カルーセルコントロール: 50% の円形ボタン

### Input Fields
- Text: `#222222`
- Focus: CTA背景ティント + `0 0 0 2px` リング
- Radius: コンテキストに依存

### Image Treatment
- リスティング写真はカード上部にフルハイトで配置
- 画像カルーセル（ドットインジケータ付き）
- ハート/ウィッシュリストアイコンをオーバーレイ
- 8px-14px radius で画像を包含

### Header / Navigation
- Background: `rgba(255, 255, 255, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Nav links: 14px / weight 500 / `#6a6a6a`, hover `#222222`
- CTA: Primary Dark ボタン（`#222222` bg）右配置
- Mobile: ハンバーガーメニュー（44px タッチターゲット）

### Footer
- Background: `#222222`
- Text: `#ffffff`（見出し）、`#c1c1c1`（リンク）
- Layout: 4列グリッド → 1列（モバイル）
- Bottom bar: `border-top: 1px solid rgba(255, 255, 255, 0.1)`, padding 24px 0

### Tabs

**Underline Variant**
- Inactive: `#6a6a6a` テキスト、border-bottom なし
- Active: `#ff385c` テキスト、`border-bottom: 2px solid #ff385c`
- Font: 16px / weight 500

**Pill Variant**
- Inactive: `#f2f2f2` bg、`#222222` テキスト
- Active: `#ff385c` bg、`#ffffff` テキスト
- Radius: 9999px
- Padding: 6px 16px

### Accordion / FAQ
- Container: `1px solid #c1c1c1`, radius 20px, padding 24px
- Question: 16px / weight 600 / `#222222`
- Answer: 16px / weight 400 / `#6a6a6a`, line-height 1.8
- Chevron: `#6a6a6a`, 回転アニメーション toggle

### Table
- Header: `#f2f2f2` bg, 13px / weight 600 / `#6a6a6a` / uppercase
- Row border: `1px solid rgba(0, 0, 0, 0.06)`
- Row hover: `#f2f2f2` bg
- Cell: 16px / weight 400 / `#222222`

### Pricing Table
- Card: `#ffffff` bg, `1px solid #c1c1c1`, radius 20px, padding 32px
- Recommended: `border: 2px solid #ff385c`, badge `#ff385c` bg / `#ffffff` テキスト / radius 14px
- Price: 36px / weight 700 / `#222222`
- Feature list: 16px / weight 400、チェックマーク `#ff385c`
- CTA: full-width Primary Dark ボタン

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid #c1c1c1`, radius 20px
- Quote: 15px / weight 400 / `#222222`, line-height 1.8
- Author: 14px / weight 600 / `#222222`
- Avatar: 40px, radius 50%

### Alert / Notice

**Info**
- Background: `rgba(66, 139, 255, 0.10)`
- Border-left: `4px solid #428bff`
- Radius: 8px

**Success**
- Background: `rgba(24, 226, 153, 0.10)`
- Border-left: `4px solid #18E299`
- Radius: 8px

**Warning**
- Background: `rgba(255, 56, 92, 0.10)`
- Border-left: `4px solid #ff385c`
- Radius: 8px

### Step / Timeline
- Vertical line: `2px solid #c1c1c1`
- Circle: 32px, `#ff385c` bg, `#ffffff` テキスト（ステップ番号）
- Step title: 18px / weight 600 / `#222222`
- Step body: 16px / weight 400 / `#6a6a6a`

### Checklist
- Checkmark icon: `#ff385c`
- Icon circle: 24px, `rgba(255, 56, 92, 0.15)` bg
- Text: 16px / weight 400 / `#222222`, line-height 2.0

### CTA Banner
- Background: `#ff385c`
- Heading: 24px / weight 700 / `#ffffff`
- Button: `#ffffff` bg, `#ff385c` テキスト, radius 8px
- Padding: 48px 32px

### Logo Bar
- Grayscale filter, opacity 0.5 → 1.0 hover
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `#c1c1c1` bg, radius 3px
- Fill: `#ff385c` bg, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#ffffff` bg, radius 24px（20px + 4px）
- Shadow: `rgba(0, 0, 0, 0.02) 0px 0px 0px 1px, rgba(0, 0, 0, 0.04) 0px 2px 6px, rgba(0, 0, 0, 0.1) 0px 4px 8px`
- Max-width: 560px, padding 32px

### Floating CTA
- Position: fixed bottom-right（right 24px, bottom 24px）
- Background: `#ff385c`
- Text: `#ffffff`, 16px / weight 500
- Radius: 9999px
- Shadow: `rgba(0, 0, 0, 0.08) 0px 4px 12px`
- Padding: 12px 24px

## 5. Layout Principles

### Spacing Scale
2px — micro
4px — tight
8px — base unit
12px — compact
16px — standard
24px — component gap
32px — section inner

### Grid
- Max width: 1200px
- ヘッダー: 中央揃え検索バー付きフルワイド
- カテゴリピルバー: 横スクロール
- リスティンググリッド: 3-5列（デスクトップ）
- フッター: リンク列付きフルワイド

### Whitespace
- トラベルマガジン風のゆったりした垂直パディング
- 写真の密度 — 各画像は没入感のある大きさ
- 検索バーが最大の垂直スペースを確保

### Border Radius Scale
- Subtle (4px): 小リンク
- Standard (8px): ボタン、タブ、検索要素
- Badge (14px): ステータスバッジ
- Card (20px): フィーチャーカード
- Large (32px): 大型コンテナ
- Circle (50%): ナビコントロール、アバター

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Flat (Level 0) | none | ページ背景 |
| Card (Level 1) | `rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px` | リスティングカード |
| Hover (Level 2) | `rgba(0,0,0,0.08) 0px 4px 12px` | ホバー |
| Active Focus (Level 3) | `rgb(255,255,255) 0px 0px 0px 4px` + focus ring | アクティブ要素 |

## 7. Do's and Don'ts

### Do
- `#222222`（ウォームニアブラック）をテキストに使う
- Coral Red（`#ff385c`）はプライマリCTAとブランドモーメントのみ
- 3層カードシャドウをすべての浮遊面に適用
- ジェネラスなボーダーラジアス: 8px ボタン、20px カード、50% コントロール
- 写真をプライマリビジュアルコンテンツとして使う
- 見出しに -0.18px〜-0.44px の letter-spacing（英語のみ）
- 50% の円形ボタンでカルーセルナビゲーション

### Don't
- 純黒（`#000000`）をテキストに使わない
- Coral Red を背景や大きな面に使わない — アクセントのみ
- 見出しに細いウェイト（300, 400）を使わない — 最低500
- 0.1 を超える不透明度のシャドウを主層にしない
- カードに鋭い角（0-4px）を使わない — 20px+が基本

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile | < 550px | 1列、コンパクト検索 |
| Tablet | 550-950px | 2-3列リスティング |
| Desktop | 950-1440px | 4列グリッド、フルヘッダー |
| Large Desktop | > 1440px | 5列グリッド |

- リスティンググリッド: 5 → 4 → 3 → 2 → 1列
- カテゴリピル: すべてのサイズで横スクロール
- タッチターゲット最小 44px × 44px

## 9. Agent Prompt Guide

```
Primary CTA accent: #ff385c
Primary Dark button: #222222
Background: #ffffff
Text: #222222
Secondary text: #6a6a6a
Border: rgba(0,0,0,0.02) 0px 0px 0px 1px
Card shadow: 3-layer stack
Button surface: #f2f2f2

Heading font: Inter 600-700 (EN) + Noto Sans JP 700 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)

Radius: 8px (buttons) / 20px (cards) / 50% (controls)
Max width: 1200px
```
