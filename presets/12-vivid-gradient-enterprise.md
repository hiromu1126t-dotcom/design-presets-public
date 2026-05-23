# DESIGN.md — Vivid Gradient Enterprise

明るい白キャンバスにクールグレーボーダーと22pxの特徴的な角丸を持つ、エンタープライズ向け洗練デザイン。セリフ見出し＋ジオメトリックサンセリフ本文のデュアルタイプシステムと、ディープパープルのヒーロー帯が劇的なコントラストを生む。

## 1. Visual Theme & Atmosphere

明るい白キャンバス上にコンテンツを 22px 角丸の雲のようなカードで整理した、自信に満ちたクリーンなエンタープライズデザイン。CTO やエンタープライズアーキテクト向けの「プロフェッショナルだが冷たくない、洗練されているが威圧的でない」トーン。

セリフ体ディスプレイ見出し（タイトな負トラッキング）で技術マニフェストのような権威を持たせ、ジオメトリック・スイス精度のサンセリフ体で機能テキストを処理する。色は極端に抑制 — ほぼ白黒にクールグレーボーダー。パープルバイオレットはフォトグラフィックヒーロー帯とグラデーションセクションにのみ登場し、インタラクティブブルー（`#1863dc`）がホバー・フォーカスをシグナル。

**Key Characteristics:**
- 明るい白キャンバス＋クールグレーボーダー
- 22px シグネチャー角丸 — 雲のような有機的ソフトネス
- セリフ体見出し（ディスプレイ）＋ジオメトリックサンセリフ体（本文/UI）
- エンタープライズ級の色抑制: 黒、白、クールグレー、最小限パープルブルーアクセント
- ディープパープル/バイオレットのヒーローセクションで劇的コントラスト
- ゴースト/透明ボタンがホバーでブルーにシフト
- 等幅フォントの大文字ラベル

## 2. Color Palette & Roles

### Primary
- **True Black** (`#000000`): 見出しテキスト、最大強調
- **Near Black** (`#212121`): 本文リンク — 純黒よりやや柔らかい
- **Deep Dark** (`#17171c`): ブルーティントのニアブラック（ナビ、ダークセクション）

### Secondary & Accent
- **Interaction Blue** (`#1863dc`): プライマリインタラクティブアクセント — ホバー、フォーカス、アクティブリンク
- **Ring Blue** (`#4c6ee6` at 50%): キーボードフォーカスインジケーター
- **Focus Purple** (`#9b60aa`): インプットフォーカスボーダー

### Surface & Background
- **Pure White** (`#ffffff`): ページ背景、カード面
- **Snow** (`#fafafa`): 微かな浮遊面、ライトセクション背景
- **Lightest Gray** (`#f2f2f2`): カードボーダー、最もソフトな封じ込め線

### Neutrals & Text
- **Muted Slate** (`#93939f`): フッターリンク、三次テキスト（クールなブルーバイオレットティント）
- **Border Cool** (`#d9d9dd`): 標準セクションボーダー（クールなパープルティントグレー）
- **Border Light** (`#e5e7eb`): 軽めボーダーバリアント

### Gradient System
- **Purple-Violet Hero Band**: ディープパープルグラデーションセクション — 白キャンバスとの劇的コントラスト
- **Dark Footer Gradient**: ディープパープル/チャコールからブラックフッターへの「夕暮れ」エフェクト

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"Cormorant Garamond", "Space Grotesk", Inter, ui-sans-serif, serif`
- **見出し（日本語）**: `"Shippori Mincho", "ヒラギノ明朝 ProN", serif`
- **本文（英語）**: `"Inter", Arial, ui-sans-serif, system-ui, sans-serif`
- **本文（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"JetBrains Mono", Arial, ui-sans-serif, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 72px (4.5rem) | 400 | 1.4 | -1.44px | 0.02em | セリフ体、最大インパクト |
| Display Secondary | 60px (3.75rem) | 400 | 1.4 | -1.2px | 0.02em | 大セクション見出し |
| Section Heading | 48px (3rem) | 400 | 1.4 | -0.48px | 0.02em | サンセリフ体 |
| Sub-heading | 32px (2rem) | 400 | 1.5 | -0.32px | 0.03em | カード見出し |
| Feature Title | 24px (1.5rem) | 400 | 1.5 | normal | 0.03em | 小セクション見出し |
| Body Large | 18px (1.13rem) | 400 | 1.7 | normal | 0.04em | イントロ段落 |
| Body / Button | 16px (1rem) | 400 | 1.7 | normal | 0.04em | 標準本文、ボタン |
| Button Medium | 14px (0.875rem) | 500 | 1.71 | normal | 0.02em | 小ボタン、強調ラベル |
| Caption | 14px (0.875rem) | 400 | 1.5 | normal | 0.02em | メタデータ |
| Uppercase Label | 14px (0.875rem) | 400 | 1.4 | 0.28px | 0.04em | 大文字セクションラベル |
| Small | 12px (0.75rem) | 400 | 1.5 | normal | 0.02em | 最小テキスト、フッター |
| Code Micro | 8px (0.5rem) | 400 | 1.4 | 0.16px | — | 微小大文字コードラベル |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- `font-display: swap` を必ず指定
- Google Fonts: `Cormorant Garamond` wght@400 + `Inter` wght@400;500 + `Shippori Mincho` wght@400 + `Noto Sans JP` wght@400;700 + `JetBrains Mono` wght@400
- セリフ宣言、サンセリフ実用: セリフ体がブランドボイス、サンセリフ体がスイス精度の機能テキスト
- 全本文ほぼ weight 400、小ボタンのみ 500

## 4. Component Stylings

### Buttons

**Ghost / Transparent**
- Background: transparent（`rgba(255, 255, 255, 0)`）
- Text: `#000000`
- ボーダーなし
- Hover: テキストが `#1863dc` にシフト、opacity 0.8
- Focus: solid 2px outline `#1863dc`
- プライマリボタンスタイル — インタラクション時まで不可視

**Dark Solid**
- Background: dark/black
- Text: `#ffffff`
- ライト面の CTA 用
- ピル形状または標準角丸

**Outlined**
- ボーダーベース封じ込め
- 二次アクション用

### Cards & Containers
- Background: `#ffffff`
- Border: `1px solid #f2f2f2`（微細カード）/ `#d9d9dd`（強調）
- Radius: **22px** — シグネチャー角丸。プライマリカード、画像、ダイアログコンテナ
- 他: 4px, 8px, 16px, 20px（小要素用）
- Shadow: 最小限 — 背景色とボーダーに依存
- Special: `0px 0px 22px 22px`（下部のみ丸め）セクションコンテナ

### Input Fields
- Focus border: `#9b60aa`（ミュートバイオレット）+ `1px solid`
- Focus outline: `#1863dc` solid 2px
- Focus shadow: `rgb(179, 0, 0) 0px 0px 0px 2px`（エラー状態）

### Header / Navigation
- Background: `rgba(255, 255, 255, 0.85)`
- Backdrop: `blur(12px)`
- Position: fixed top, z-index 100
- Height: 64px
- Border-bottom: `1px solid #e5e7eb`
- Nav links: 14px / weight 500 / `#93939f`
- Nav hover: `#000000`
- Mobile: hamburger menu icon (`#000000`), slide-in drawer

### Footer
- Background: `#17171c`
- Text: `#ffffff` (heading), `#93939f` (links), `rgba(255,255,255,0.4)` (muted)
- Layout: 4-column grid → 1-column mobile
- Padding: 56px 0
- Bottom bar: `border-top: 1px solid #d9d9dd`, padding 24px 0
- Link hover: `#ffffff`
- Optional: dark footer gradient (deep purple/charcoal → black)

### Tabs

**Underline Variant**
- Container border-bottom: `1px solid #d9d9dd`
- Tab text: 14px / weight 500 / `#93939f`
- Active: `#1863dc`, border-bottom `2px solid #1863dc`
- Hover: `#000000`
- Padding: 10px 16px

**Pill Variant**
- Active: background `#1863dc`, text `#ffffff`, radius 9999px
- Inactive: background `#fafafa`, text `#93939f`, border `1px solid #f2f2f2`, radius 9999px
- Padding: 6px 16px
- Gap: 4px

### Accordion / FAQ
- Container: background `#ffffff`, border `1px solid #f2f2f2`, radius 22px
- Question: 16px / weight 600 / `#000000`, padding 16px 24px
- Answer: 16px / weight 400 / `#212121`, padding 0 24px 16px
- Divider: `1px solid #f2f2f2`
- Chevron: `#93939f`, 20px, rotate 180deg on open
- Hover: text shifts to `#1863dc`

### Table
- Header: background `#fafafa`, border-bottom `1px solid #d9d9dd`
- Header text: 13px / weight 600 / uppercase / `#000000`
- Row border-bottom: `1px solid #f2f2f2`
- Cell padding: 12px 16px
- Row hover: background `#fafafa`
- Text: 14px / weight 400 / `#212121`

### Pricing Table
- Card: background `#ffffff`, border `1px solid #f2f2f2`, radius 22px
- Recommended: border `2px solid #1863dc`, badge background `rgba(24, 99, 220, 0.1)` text `#1863dc` radius 9999px
- Plan name: 24px / weight 400 / `#000000`
- Price: 36px / weight 700 / `#000000`
- Feature list: 16px / weight 400 / `#212121`, checkmark `#1863dc`
- CTA: full-width ghost button, text `#000000`, hover text `#1863dc`, padding 12px 0
- Card padding: 36px

### Testimonial Card
- Background: `#ffffff`
- Border: `1px solid #f2f2f2`
- Radius: 22px
- Padding: 32px
- Quote: 15px / weight 400 / `#212121`, line-height 1.7, font-family serif (Cormorant Garamond)
- Author name: 14px / weight 600 / `#000000`
- Author role: 14px / weight 400 / `#93939f`
- Avatar: 40px, border-radius 50%

### Alert / Notice

**Info**
- Background: `rgba(24, 99, 220, 0.1)`
- Border-left: `4px solid #1863dc`
- Radius: 22px
- Padding: 16px 24px
- Text: 14px / weight 500 / `#000000`

**Success**
- Background: `rgba(22, 163, 74, 0.1)`
- Border-left: `4px solid #16a34a`

**Warning**
- Background: `rgba(245, 158, 11, 0.1)`
- Border-left: `4px solid #f59e0b`

### Step / Timeline
- Vertical line: `2px solid #e5e7eb`
- Circle: 32px, background `#1863dc`, text `#ffffff`, border-radius 50%
- Step title: 18px / weight 600 / `#000000`
- Step description: 16px / weight 400 / `#212121`
- Gap between steps: 36px

### Checklist
- Checkmark: `#1863dc`, 24px circle background `rgba(24, 99, 220, 0.15)`
- Text: 16px / weight 400 / `#212121`, line-height 2.0
- Gap between items: 8px

### CTA Banner
- Background: `#1863dc`
- Text: 24px / weight 700 / `#ffffff`
- Sub-text: 16px / weight 400 / `rgba(255, 255, 255, 0.9)`
- Button: background `#ffffff`, text `#1863dc`, radius 9999px, padding 12px 28px
- Padding: 56px
- Radius: 22px

### Logo Bar
- Logos: grayscale, opacity 0.5 → 1.0 on hover
- Logo height: 32px
- Gap: 48px
- Alignment: center, flex-wrap
- Transition: opacity 0.3s ease

### Progress Bar
- Track: 6px height, background `#e5e7eb`, radius 3px
- Fill: background `#1863dc`, radius 3px
- Animation: transition width 0.4s ease

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: background `#ffffff`, radius 26px
- Shadow: minimal — border `1px solid #d9d9dd`
- Max-width: 560px
- Padding: 36px
- Close button: 24px, `#93939f`, hover `#000000`

### Floating CTA
- Position: fixed, bottom 24px, right 24px
- Background: `#1863dc`
- Text: `#ffffff`, 14px / weight 500
- Radius: 9999px
- Padding: 12px 24px
- Shadow: `0 4px 12px rgba(24, 99, 220, 0.3)`
- Hover: background `#1455b8`
- z-index: 90

## 5. Layout Principles

### Spacing Scale
8px — base unit
2px, 6px, 8px, 10px, 12px — tight
16px, 20px, 22px, 24px — standard
28px, 32px, 36px, 40px — component gap
56px, 60px — section gap

### Grid
- Max width: 2560px（非常にワイド）、レスポンシブスケーリング
- Hero: centered with dramatic typography
- Feature sections: 多列カードグリッド
- フルワイドパープル帯
- 非常に細かいレスポンシブシステム

### Whitespace
- エンタープライズの明快さ: 各セクションが1つの明確な提案を呼吸スペースと共に提示
- フォトグラフィーがヒーロー: 大きな写真セクションが装飾デザイン要素なしに視覚的関心を提供
- カードグルーピング: 関連コンテンツを 22px 角丸カードにグループ化

### Border Radius Scale
- Sharp (4px): ナビ要素、小タグ
- Comfortable (8px): ダイアログ、二次コンテナ
- Generous (16px): 特集コンテナ
- Large (20px): 大フィーチャーカード
- Signature (22px): プライマリカード、ヒーロー画像、メインコンテナ — THE シグネチャー
- Pill (9999px): ボタン、タグ、ステータスインジケーター

## 6. Depth & Elevation

| Level | Treatment | 用途 |
|-------|-----------|------|
| Flat (Level 0) | なし | ページ背景、テキストブロック |
| Bordered (Level 1) | `1px solid #f2f2f2` or `#d9d9dd` | 標準カード、リスト区切り |
| Purple Band (Level 2) | フルワイドディープパープル背景 | ヒーローセクション、フィーチャーショーケース |

シャドウほぼ不使用。奥行きは**背景色コントラスト**（パープル帯上の白カード、スノー上の白面）、**ボーダー封じ込め**、**ライト→ダーク交互配置**で表現。

## 7. Do's and Don'ts

### Do
- 全プライマリカード・コンテナに 22px 角丸 — ビジュアルシグネチャー
- セリフ体ディスプレイ見出し（72px、60px）に負レタースペーシング
- 全本文・UI テキストにサンセリフ weight 400
- パレットを白黒＋クールグレーボーダーに維持
- Interaction Blue（`#1863dc`）はホバー/フォーカスインタラクティブ状態のみ
- ディープパープルセクションで劇的ビジュアルブレイク
- 等幅体大文字＋レタースペーシングでセクションラベル
- エンタープライズ適切な多様性のあるフォトグラフィー

### Don't
- プライマリカードに 22px 以外の角丸を使わない
- 温かい色を導入しない — パレットは厳密にクールトーン
- 重いシャドウを使わない — 奥行きは色コントラストとボーダー
- 本文に bold（700+）を使わない — 400-500 の範囲
- セリフ/サンセリフ階層をスキップしない
- パープルをカード背景に使わない — フルワイドセクション専用
- セクション間隔を 40px 以下にしない
- デフォルトでボタンにデコレーションを加えない — ゴースト/透明が基本

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Small Mobile | <425px | コンパクト、最小スペーシング |
| Mobile | 425-640px | 1列、スタックカード |
| Large Mobile | 640-768px | 微調整 |
| Tablet | 768-1024px | 2列グリッド開始 |
| Desktop | 1024-1440px | フル多列レイアウト |
| Large Desktop | 1440-2560px | 最大コンテナ幅 |

- Hero: 72px → 48px → 32px
- パープルセクション: フルワイド維持、コンテンツスタック
- カードグリッド: 3 → 2 → 1 列
- タッチターゲット最小 44x44px

## 9. Agent Prompt Guide

```
Primary Text: #000000
Page Background: #ffffff
Secondary Text: #212121
Hover Accent: #1863dc (Interaction Blue)
Muted Text: #93939f
Card Borders: #f2f2f2
Section Borders: #d9d9dd

Heading font: Cormorant Garamond 400 (EN) + Shippori Mincho 400 (JP)
Body font: Inter 400 (EN) + Noto Sans JP 400 (JP)
Code font: JetBrains Mono 400

Signature radius: 22px
Pill radius: 9999px
Section gap: 56-60px
```
