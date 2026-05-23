# DESIGN.md — Playful Dark Analytics

セージグリーンとオリーブの暖色パレットにパーチメント色の背景を配した、反企業的で親しみやすいデザイン。太いウェイトの見出し、ホバー時のオレンジフラッシュ、手描き風イラストが「真面目だけど堅くない」アナリティクスツールの雰囲気を演出する。

## 1. Visual Theme & Atmosphere

背景はクリスプなホワイトでもダークな虚空でもなく、温かくセージがかったクリーム（`#fdfdf8`）。すべての面がハンドメイドの紙のような質感を持つ。色はアーシーなオリーブグリーンとミュートセージに寄り、SaaS界の定番ブルー/パープルを意図的に避ける。

ホバー状態では Hidden Orange（`#F54E00`）がフラッシュ — 静止時には見えないが操作時にサプライズを与えるブランドカラー。ダークニアブラックのボタン（`#1e1f23`）はホバーで opacity を落とし、色シフトではなく透明度でインタラクションを表現する。

**Key Characteristics:**
- 暖色セージ/オリーブパレット — 従来のブルーではない、アーシーで親しみやすい
- 太い見出し（700/800 weight）に寛大な行間（1.50+）
- Hidden Orange（`#F54E00`）がホバー時のみ出現 — インタラクションサプライズ
- セージティントのボーダー（`#bfc1b7`）と背景（`#eeefe9`）で統一された暖色系
- ダークニアブラックCTA（`#1e1f23`）、opacity ベースのホバー
- コンテンツ重視のエディトリアルレイアウト — マガジン風の読み応え
- 小さめの border-radius（4px〜6px）でタイトな機能感

## 2. Color Palette & Roles

### Primary
- **Olive Ink** (`#4d4f46`): プライマリテキスト — オリーブグレーの暖かいトーン
- **Deep Olive** (`#23251d`): リンク、高強調見出し — グリーンアンダートーンのニアブラック
- **Hidden Orange** (`#F54E00`): ホバー専用ブランドアクセント — 操作時のみ出現

### Secondary & Accent
- **Amber Gold** (`#F7A501`): ダークボタンのホバーアクセント
- **Gold Border** (`#b17816`): フィーチャーCTAのボーダー
- **Focus Blue** (`#3b82f6`): フォーカスリング（アクセシビリティ専用）

### Surface & Background
- **Warm Parchment** (`#fdfdf8`): ページ背景 — イエローグリーンアンダートーンの暖色ニアホワイト
- **Sage Cream** (`#eeefe9`): 入力背景、二次面
- **Light Sage** (`#e5e7e0`): ボタン背景、三次面
- **Warm Tan** (`#d4c9b8`): フィーチャーボタン背景
- **Hover White** (`#f4f4f4`): ユニバーサルホバー背景

### Neutrals & Text
- **Olive Ink** (`#4d4f46`): 本文、UIテキスト
- **Muted Olive** (`#65675e`): 二次テキスト、ボタンラベル
- **Sage Placeholder** (`#9ea096`): プレースホルダー、無効状態
- **Sage Border** (`#bfc1b7`): プライマリボーダー — オリーブティントのグレー
- **Light Border** (`#b6b7af`): ツールバーボーダー

### Semantic
- **Hidden Orange** (`#F54E00`): ホバーテキストアクセント
- **Amber Gold** (`#F7A501`): ダークボタンホバー
- **Focus Blue** (`#3b82f6` at 50%): フォーカスリング

## 3. Typography Rules

### Font Family
- **見出し（英語）**: `"IBM Plex Sans", -apple-system, system-ui, sans-serif`
- **見出し（日本語）**: `"Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **本文**: `"IBM Plex Sans", "Noto Sans JP", "ヒラギノ角ゴ ProN", sans-serif`
- **コード**: `"Source Code Pro", Menlo, Consolas, Monaco, monospace`
- font-family 指定順: 英語フォント → 日本語フォント

### Hierarchy

| 役割 | サイズ | Weight | 行間 | 字間（英） | 字間（日） | 備考 |
|------|--------|--------|------|-----------|-----------|------|
| Display Hero | 30px (1.875rem) | 800 | 1.4 | -0.75px | 0.02em | エクストラボールド、最大インパクト |
| Section Heading | 36px (2.25rem) | 700 | 1.5 | 0px | 0.02em | 寛大な行間 |
| Feature Heading | 24px (1.5rem) | 700 | 1.5 | 0px | 0.03em | セクションタイトル |
| Card Heading | 21px (1.3125rem) | 700 | 1.5 | -0.54px | 0.03em | カード見出し |
| Sub-heading | 20px (1.25rem) | 700 | 1.5 | -0.5px | 0.03em | サブセクション |
| Body Emphasis | 19px (1.1875rem) | 600 | 1.6 | -0.48px | 0.04em | セミボールドコールアウト |
| Label Uppercase | 18px (1.125rem) | 700 | 1.5 | 0px | 0.04em | uppercase カテゴリラベル |
| Body Semi | 18px (1.125rem) | 600 | 1.6 | 0px | 0.04em | セミボールド本文 |
| Body | 16px (1rem) | 400 | 1.8 | 0px | 0.04em | 標準本文 |
| Body Medium | 16px (1rem) | 500 | 1.8 | 0px | 0.04em | ミディアム本文 |
| Body Relaxed | 15px (0.9375rem) | 400 | 1.8 | 0px | 0.04em | 長文読書用 |
| Nav / UI | 15px (0.9375rem) | 600 | 1.5 | 0px | 0.04em | ナビ、UIラベル |
| Caption | 14px (0.875rem) | 400-700 | 1.5 | 0px | 0.02em | 小テキスト |
| Small Label | 13px (0.8125rem) | 500-700 | 1.5 | 0px | 0.02em | タグ、バッジ |
| Micro | 12px (0.75rem) | 400-700 | 1.5 | 0px | 0.02em | 最小テキスト |
| Code | 14px (0.875rem) | 500 | 1.5 | 0px | — | コードスニペット |

### Japanese Typography Notes
- 日本語テキストに負の letter-spacing は適用しない
- 日本語の本文最小サイズは 16px
- 見出しは 700〜800 weight で自信と主張を表現
- 本文は 1.50〜1.80 行間で長時間読書に最適化
- `font-display: swap` を必ず指定
- Google Fonts: `IBM Plex Sans` wght@400;500;600;700;800 + `Noto Sans JP` wght@400;500;700 + `Source Code Pro` wght@400;500

## 4. Component Stylings

### Buttons

**Dark Primary**
- Background: `#1e1f23`
- Text: `#ffffff`
- Radius: 6px
- Padding: 10px 12px
- Hover: opacity 0.7、テキスト Amber Gold（`#F7A501`）
- Active: opacity 0.8、微スケール変形

**Sage Light**
- Background: `#e5e7e0`
- Text: `#4d4f46`
- Radius: 4px
- Padding: 4px
- Hover: `#f4f4f4` 背景、テキスト Hidden Orange（`#F54E00`）

**Warm Tan Featured**
- Background: `#d4c9b8`
- Text: `#000000`
- Hover: Orange テキストフラッシュ

**Input-style**
- Background: `#eeefe9`
- Text: `#9ea096`
- Radius: 4px
- Border: `1px solid #b6b7af`

**Near-white Ghost**
- Background: `#fdfdf8`
- Text: `#4d4f46`
- Radius: 4px
- Border: transparent 1px

**Hover pattern**: すべてのボタンが Hidden Orange（`#F54E00`）or Amber Gold（`#F7A501`）テキストにフラッシュ

### Cards
- Background: `#fdfdf8` or white
- Border: `1px solid #bfc1b7`
- Radius: 4px〜6px
- Hover: Orange テキストフラッシュ
- Shadow Card: `0px 25px 50px -12px rgba(0, 0, 0, 0.25)` — フローティング要素専用

### Input Fields
- Background: `#eeefe9`
- Placeholder: `#9ea096`
- Border: `1px solid #b6b7af`
- Radius: 4px
- Padding: 2px 0px 2px 8px
- Focus: `#3b82f6` ring at 50% opacity

### Header / Navigation
- Background: `rgba(253, 253, 248, 0.85)`, `backdrop-filter: blur(12px)`
- Position: fixed top, z-index 100, height 64px
- Border-bottom: `1px solid #bfc1b7`
- Nav links: 14px / weight 500 / `#65675e`, hover `#F54E00`（Hidden Orange フラッシュ）
- CTA: Dark Primary ボタン（`#1e1f23` bg）右配置
- Mobile: ハンバーガーメニュー

### Footer
- Background: `#1e1f23`
- Text: `#fdfdf8`（見出し）、`#9ea096`（リンク）
- Layout: 4列グリッド → 1列（モバイル）
- Bottom bar: `border-top: 1px solid #bfc1b7`, padding 24px 0

### Tabs

**Underline Variant**
- Inactive: `#65675e` テキスト、border-bottom なし
- Active: `#F54E00` テキスト、`border-bottom: 2px solid #F54E00`
- Font: 16px / weight 500

**Pill Variant**
- Inactive: `#eeefe9` bg、`#4d4f46` テキスト
- Active: `#F54E00` bg、`#ffffff` テキスト
- Radius: 9999px
- Padding: 6px 16px

### Accordion / FAQ
- Container: `1px solid #bfc1b7`, radius 6px, padding 24px
- Question: 16px / weight 600 / `#23251d`
- Answer: 16px / weight 400 / `#4d4f46`, line-height 1.8
- Chevron: `#65675e`, 回転アニメーション toggle

### Table
- Header: `#eeefe9` bg, 13px / weight 600 / `#65675e` / uppercase
- Row border: `1px solid #bfc1b7`
- Row hover: `#f4f4f4` bg
- Cell: 16px / weight 400 / `#4d4f46`

### Pricing Table
- Card: `#fdfdf8` bg, `1px solid #bfc1b7`, radius 6px, padding 32px
- Recommended: `border: 2px solid #F54E00`, badge `#F54E00` bg / `#ffffff` テキスト / radius 4px
- Price: 36px / weight 700 / `#23251d`
- Feature list: 16px / weight 400、チェックマーク `#F54E00`
- CTA: full-width Dark Primary ボタン（`#1e1f23` bg）

### Testimonial Card
- Background: `#fdfdf8`
- Border: `1px solid #bfc1b7`, radius 6px
- Quote: 15px / weight 400 / `#4d4f46`, line-height 1.8
- Author: 14px / weight 600 / `#23251d`
- Avatar: 40px, radius 50%

### Alert / Notice

**Info**
- Background: `rgba(59, 130, 246, 0.10)`
- Border-left: `4px solid #3b82f6`
- Radius: 4px

**Success**
- Background: `rgba(24, 226, 153, 0.10)`
- Border-left: `4px solid #18E299`
- Radius: 4px

**Warning**
- Background: `rgba(245, 78, 0, 0.10)`
- Border-left: `4px solid #F54E00`
- Radius: 4px

### Step / Timeline
- Vertical line: `2px solid #bfc1b7`
- Circle: 32px, `#F54E00` bg, `#ffffff` テキスト（ステップ番号）
- Step title: 18px / weight 600 / `#23251d`
- Step body: 16px / weight 400 / `#4d4f46`

### Checklist
- Checkmark icon: `#F54E00`
- Icon circle: 24px, `rgba(245, 78, 0, 0.15)` bg
- Text: 16px / weight 400 / `#4d4f46`, line-height 2.0

### CTA Banner
- Background: `#F54E00`
- Heading: 24px / weight 700 / `#ffffff`
- Button: `#ffffff` bg, `#F54E00` テキスト, radius 6px
- Padding: 48px 32px

### Logo Bar
- Grayscale filter, opacity 0.5 → 1.0 hover
- Logo height: 32px
- Gap: 48px
- Alignment: center

### Progress Bar
- Track: 6px height, `#bfc1b7` bg, radius 3px
- Fill: `#F54E00` bg, radius 3px

### Modal / Dialog
- Overlay: `rgba(0, 0, 0, 0.6)`
- Card: `#fdfdf8` bg, `1px solid #bfc1b7`, radius 10px（6px + 4px）
- Shadow: `0px 25px 50px -12px rgba(0, 0, 0, 0.25)`
- Max-width: 560px, padding 32px

### Floating CTA
- Position: fixed bottom-right（right 24px, bottom 24px）
- Background: `#F54E00`
- Text: `#ffffff`, 15px / weight 600
- Radius: 9999px
- Shadow: `0px 25px 50px -12px rgba(0, 0, 0, 0.25)`
- Padding: 12px 24px

## 5. Layout Principles

### Spacing Scale
8px — base unit
2px, 4px, 6px, 8px, 10px, 12px, 16px, 18px, 24px, 32px, 34px

### Grid
- Max width: 1280px
- Section padding: 32px〜48px（コンテンツ重視サイト向けにコンパクト）
- Card padding: 4px〜12px（コンパクト）
- Component gaps: 4px〜8px

### Whitespace
- コンテンツ密度は意図的に高い — 余白は計算的、贅沢ではない
- エディトリアルペーシング — 多様なレイアウトで目を動かし続ける
- イラストが呼吸空間の役割を果たす

### Border Radius Scale
- 2px: 小インライン要素、タグ
- 4px: プライマリUI（ボタン、入力、ドロップダウン）
- 6px: 二次コンテナ（大ボタン、カード変形）
- 9999px: ピル型（バッジ、ステータスインジケーター）

## 6. Depth & Elevation

| Level | Shadow | 用途 |
|-------|--------|------|
| Level 0 (Flat) | none | Warm Parchment 背景、ほとんどの面 |
| Level 1 (Border) | `1px solid #bfc1b7` | カード、入力、区切り |
| Level 2 (Compound) | 複数面の 1px ボーダー | 入力グルーピング |
| Level 3 (Deep) | `0px 25px 50px -12px rgba(0, 0, 0, 0.25)` | モーダル、フローティング要素専用 |

### Shadow Philosophy
シャドウ定義は1つのみ。深度は以下で表現:
- ボーダーコンテインメント: セージティントボーダー（`#bfc1b7`）
- サーフェスカラーシフト: `#fdfdf8` → `#eeefe9` → `#e5e7e0`
- グラデーション・グローなし — フラットで暖かい面システム

## 7. Do's and Don'ts

### Do
- オリーブ/セージカラーファミリー（`#4d4f46`, `#23251d`, `#bfc1b7`）でテキスト・ボーダー
- ホバー状態で Hidden Orange（`#F54E00`）をフラッシュ — 隠れたブランドシグネチャー
- 見出しは太いウェイト（700/800）で自信を表現
- 本文は寛大な行間（1.50〜1.80）
- Warm Parchment 背景（`#fdfdf8`）を維持 — 純白でもなく、決して寒色でもない
- 4px border-radius をほとんどのUIに — タイトで機能的
- opacity ベースのホバー（0.7 opacity）をダークボタンに

### Don't
- ブルー、パープル、典型的テックSaaSカラーを使わない
- 重いシャドウを加えない — フローティング要素の1つのシャドウのみ
- 「洗練された」「プレミアムな」デザインにしない — 反逆的でスクラッピーなエネルギーが魅力
- 本文にタイトな行間を使わない — 1.50+ が必須
- カードに 12px+ の border-radius を使わない — 4px〜6px に留める
- オレンジホバーフラッシュを省かない — コアインタラクションパターン
- 純白（`#ffffff`）を背景にしない — `#fdfdf8` のセージクリームが基盤

## 8. Responsive Behavior

| Breakpoint | 幅 | 変更点 |
|------------|-----|--------|
| Mobile Small | < 425px | 1列、コンパクトパディング |
| Mobile | 425-640px | レイアウト調整、タッチターゲット拡大 |
| Tablet | 640-768px | 2列グリッド開始 |
| Tablet Large | 768-1024px | マルチカラム |
| Desktop | 1024-1280px | フルレイアウト、3列 |
| Large Desktop | > 1280px | max-width 中央配置 |

- タッチターゲット: 4px〜12px パディング
- ナビ: フルメガメニュー → ハンバーガー
- イラストはコンテナ内スケール、モバイルでは一部非表示

## 9. Agent Prompt Guide

```
Primary Text: #4d4f46 (Olive Ink)
Dark Text: #23251d (Deep Olive)
Hover Accent: #F54E00 (Hidden Orange)
Dark CTA: #1e1f23
Button Surface: #e5e7e0
Page BG: #fdfdf8 (Warm Parchment)
Border: #bfc1b7 (Sage)
Placeholder: #9ea096

Heading font: IBM Plex Sans 700-800 (EN) + Noto Sans JP 700 (JP)
Body font: IBM Plex Sans 400 (EN) + Noto Sans JP 400 (JP)
Code font: Source Code Pro 500

Radius: 4-6px (UI), 9999px (badges)
Max width: 1280px
Section gap: 32-48px
```
