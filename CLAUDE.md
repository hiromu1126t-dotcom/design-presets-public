# Design Presets — Claude Code ワークフロー

## プリセット一覧

`~/design-presets/presets/` に30種のデザインプリセット（DESIGN.md形式）がある。
ギャラリー: `~/design-presets/gallery.html` をブラウザで開いて視覚的に選択可能。

## 使い方

### 既存プリセットでLP/サイト制作

```bash
cp ~/design-presets/presets/[プリセット名].md ./DESIGN.md
```
DESIGN.md がプロジェクトルートにあれば、自動的にそのデザインシステムに従ってUI/HTMLを生成する。

### LP制作の推奨フロー

1. プリセット選択 → DESIGN.md をコピー
2. デザイン指示書を作成（セクション構成・レイアウト）
3. DESIGN.md + 指示書 → 骨格HTML生成（ダミーテキスト）
4. コピー（実テキスト）を流し込む
5. 微調整

---

## カスタムプリセット作成

ユーザーが「カスタムプリセットを作りたい」「自分だけのデザインを作りたい」「プリセットをカスタマイズしたい」と言った場合、以下のフローで対話的に作成する。

### モード1: ゼロから作成

以下の順番で一つずつ質問していく。各ステップでおすすめも提案する。

**Step 1: ジャンル・用途**
「どんなサイト/LPですか？」
- 例: SaaS、コーチング、美容サロン、不動産、飲食店、ECサイト...
- ジャンルに基づいて以降のステップでおすすめを提案する

**Step 2: テーマ（ライト/ダーク）**
「ライトモード、ダークモード、それとも交互ですか？」
- ライト: 白/オフホワイト背景
- ダーク: 黒/ダークグレー背景
- 交互: ダーク/ライトセクションが交互

**Step 3: カラーパレット**
「メインのアクセントカラーを選んでください」
- 参考サイトのURLがあれば提示してもらう → WebFetchで抽出
- なければジャンルに合う3候補を提案（HEXコード + 色名 + どんな印象か）
- 決まったら背景色・テキスト色・ボーダー色を自動で調整して提案

**Step 4: フォント**
「フォントの雰囲気を選んでください」
- ゴシック（モダン・クリーン）→ Inter + Noto Sans JP
- 明朝（上品・格式）→ Cormorant Garamond + Shippori Mincho
- 丸ゴシック（親しみ・温かみ）→ Nunito + Zen Maru Gothic
- テック（精密・エンジニア）→ Inter/DM Sans + Noto Sans JP + JetBrains Mono
- カスタム → ユーザー指定

**Step 5: 角丸（border-radius）**
「角の丸さを選んでください」
- シャープ (0-4px): 格式・クール
- 標準 (8px): バランス
- ラウンド (12-16px): モダン・フレンドリー
- ピル (9999px): ボタンにカジュアル感
- ミックス: ボタンはピル、カードは標準 など

**Step 6: シャドウ**
「影の強さを選んでください」
- なし: フラット、ボーダーで区切り
- 微細: 感じるが見えないレベル
- 標準: 明確な浮遊感
- ブランドカラー影: アクセント色の入った影（プレミアム感）

**Step 7: 確認 & 生成**
選択結果をサマリーで表示 → OK なら DESIGN.md を生成
- 全9セクション + 全コンポーネント定義を含む完全版
- プレビューHTMLも同時生成

**Step 8: 保存先**
「どこに保存しますか？」
- ローカルファイル: `~/design-presets/custom/[名前].md` に保存
- プロジェクトルート: `./DESIGN.md` に直接配置
- Notion: MCP経由でNotionページとして保存
- クリップボード: 内容をコピー
- その他MCP: 利用可能なMCP接続先を表示

**Step 9: ギャラリー登録**
ローカルファイル保存の場合、**必ず** `gallery.html` の `customPresets` 配列にエントリを追加する（「ギャラリー登録」セクション参照）。

### モード2: URLから抽出

ユーザーが「このサイトのデザインを抽出して」「このURLを参考に」と言った場合：

1. WebFetch でURLのHTML/CSSを取得
2. 以下を抽出:
   - カラーパレット（背景、テキスト、アクセント、ボーダー）
   - フォント（font-family、weight、size）
   - 角丸（border-radius）
   - シャドウ（box-shadow）
   - スペーシング
3. 抽出結果を表示して確認
4. DESIGN.md 形式に変換
5. 日本語タイポグラフィ補足を自動追加
6. 企業名/ブランド名があれば除去し、テイスト名を提案
7. 保存先を選択
8. **gallery.html の customPresets 配列にエントリを追加**（「ギャラリー登録」セクション参照）

### モード3: スクリーンショットから抽出

ユーザーがスクリーンショットを送った場合：

1. 画像を解析してデザイン要素を読み取る
2. カラー、フォントスタイル、角丸、シャドウ、レイアウトを推定
3. 「このデザインの特徴はこうです」と説明
4. DESIGN.md 形式に変換
5. 保存先を選択
6. **gallery.html の customPresets 配列にエントリを追加**（「ギャラリー登録」セクション参照）

### モード4: 既存プリセットをベースにカスタマイズ

ユーザーが「01のプリセットをベースにカラーだけ変えたい」等と言った場合：

1. 指定プリセットの DESIGN.md を読み込む
2. 変更したい箇所を確認
3. 変更を適用した新しい DESIGN.md を生成
4. 保存先を選択
5. **gallery.html の customPresets 配列にエントリを追加**（「ギャラリー登録」セクション参照）

### モード5: セクション単位でミックス

ユーザーが「ヒーローは01、料金表は07、FAQは06のスタイルで」等と言った場合：

1. 各プリセットから指定セクションのコンポーネント定義を抽出
2. カラーパレットは1つに統一（ベースを選んでもらう）
3. 統合した DESIGN.md を生成
4. 保存先を選択
5. **gallery.html の customPresets 配列にエントリを追加**（「ギャラリー登録」セクション参照）

---

## DESIGN.md のフォーマット

生成する DESIGN.md は必ず以下の9セクション + 全コンポーネントを含める：

### 必須セクション
1. Visual Theme & Atmosphere（デザイン哲学）
2. Color Palette & Roles（カラー + 役割）
3. Typography Rules（フォント + 階層テーブル + JP対応）
4. Component Stylings（全コンポーネント定義）
5. Layout Principles（スペーシング + グリッド）
6. Depth & Elevation（シャドウシステム）
7. Do's and Don'ts（ルール）
8. Responsive Behavior（ブレークポイント）
9. Agent Prompt Guide（クイックリファレンス）

### 必須コンポーネント（セクション4に含める）
- Buttons（Primary / Secondary / Ghost）
- Cards
- Input Fields
- Badge / Pill
- Header / Navigation
- Footer
- Tabs（Underline + Pill）
- Accordion / FAQ
- Table
- Pricing Table
- Testimonial Card
- Alert / Notice（Info / Success / Warning）
- Step / Timeline
- Checklist
- CTA Banner
- Logo Bar
- Progress Bar
- Modal / Dialog
- Floating CTA

### 日本語タイポグラフィルール（必ず含める）
- 見出しフォント: JP用（Noto Sans JP / Shippori Mincho / Zen Maru Gothic）
- 本文行間: 1.75以上
- 本文字間: 0.03-0.06em（負の値は日本語に使わない）
- 本文最小サイズ: 16px
- font-display: swap 指定
- 英語フォントを font-family の先頭に配置

---

## 保存先の処理

### ローカルファイル保存
```
保存先: ~/design-presets/custom/[名前].md
プレビュー: ~/design-presets/custom/[名前]-preview.html
```

### ギャラリー登録（必須）
カスタムプリセットを保存したら、**必ず** `~/design-presets/gallery.html` の `customPresets` 配列にもエントリを追加すること。
追加しないとギャラリーに表示されない。

```javascript
// gallery.html 内の const customPresets = [ ... ]; にエントリを追加
// 既存エントリの末尾にカンマを付けて、以下の形式で追加:
{ id:'C02', name:'プリセット名', file:'ファイル名.md', previewFile:'ファイル名-preview.html', desc:'短い説明', tags:['タグ1','タグ2'], filters:['light'], colors:['#bg','#accent','#text','#card','#border'], folder:'custom' }
```

**id の採番**: 既存の最後のIDの次の番号を使う（C01の次はC02、C02の次はC03...）
**filters**: light / dark / serif / ec / corporate から該当するものを配列で指定
**colors**: [背景色, アクセント色, テキスト色, カード背景色, ボーダー/サブ色] の5色

### custom-data.js の再生成（必須）
カスタムプリセットを保存したら、`~/design-presets/custom-data.js` も再生成すること。
プロンプトコピー機能に必要。

```python
import json, glob, os
data = {}
for f in sorted(glob.glob('custom/*.md')):
    name = os.path.basename(f).replace('.md','')
    with open(f,'r') as fh:
        data[name] = fh.read()
js = 'const CUSTOM_MD_DATA = ' + json.dumps(data, ensure_ascii=False) + ';'
with open('custom-data.js','w') as out:
    out.write(js)
```

### Notion保存
MCP `mcp__claude_ai_Notion__notion-create-pages` を使用。
ページタイトル: 「DESIGN.md — [プリセット名]」
内容: DESIGN.md の全文をページ本文として保存。

### プロジェクトルート保存
```
保存先: ./DESIGN.md
```

---

## スワイプファイル

ユーザーが「このURLをスワイプに保存して」「このLPをスワイプファイルに」等と言った場合、**モードを聞かずに即スワイプ保存を実行する**。

### Step 1: スワイプ保存（即実行）

1. WebFetch でURLのページ内容を取得
2. サイト名・タグを自動提案して確認

### Step 2: スクショ + テキスト保存

1. Playwright でフルページスクリーンショットを取得
   ```bash
   # ゆっくりスクロールしてアニメーション・lazy loadを発火させる
   node -e "
   const { chromium } = require('playwright');
   (async () => {
     const browser = await chromium.launch();
     const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
     await page.goto('URL', { waitUntil: 'load', timeout: 60000 });
     await page.waitForTimeout(3000);
     const totalHeight = await page.evaluate(() => document.body.scrollHeight);
     for (let y = 0; y < totalHeight; y += 400) {
       await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
       await page.waitForTimeout(300);
     }
     await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
     await page.waitForTimeout(3000);
     await page.evaluate(() => window.scrollTo(0, 0));
     await page.waitForTimeout(1500);
     await page.screenshot({ path: 'swipes/ファイル名.png', fullPage: true });
     await browser.close();
   })();
   "
   ```
2. WebFetch でテキスト全文を抽出（見出し・本文・CTA・FAQ・推薦文すべて）
3. `~/design-presets/swipes/[名前].png` にスクリーンショット保存
4. `~/design-presets/swipes-data.js` を再生成（以下の形式）：
   ```javascript
   const SWIPE_FILE_DATA = [
     {
       id: 'S01',
       name: 'サイト名',
       url: '元URL',
       tags: ['タグ1', 'タグ2'],
       memo: '簡潔な説明',
       savedAt: '2026-04-07T00:00:00.000Z',
       image: 'swipes/ファイル名.png',
       fulltext: 'LP全文テキスト...'
     },
     // 既存のエントリも維持する
   ];
   ```
5. 既存の swipes-data.js がある場合は、既存エントリを維持して新しいエントリを追加する
6. IDは S01, S02, S03... と連番

### Step 3: 完了後にプリセット生成を提案

スワイプ保存が完了したら、以下を聞く：
「デザインプリセット（DESIGN.md）も生成しますか？このサイトのデザインでLPを作りたい場合に便利です。」
- **はい** → Step 4 を実行
- **いいえ** → 終了

### Step 4: デザインプリセット生成（オプション）

「モード2: URLから抽出」のフロー（上記セクション参照）に従って実行：
1. WebFetch でカラー・フォント・角丸・シャドウ・スペーシングを抽出
2. DESIGN.md 形式に変換（全9セクション + 全19コンポーネント + 日本語タイポグラフィ対応）
3. 企業名・ブランド名を除去し、テイスト名を提案
4. `~/design-presets/custom/[名前].md` + preview HTML に保存
5. gallery.html の customPresets 配列にエントリを追加（「ギャラリー登録」セクション参照）

### 実行フロー

| ステップ | 内容 | 自動実行 |
|----------|------|:---:|
| Step 1 | WebFetch + サイト名・タグ確認 | ○ |
| Step 2 | スクショ保存 + テキスト抽出 + swipes-data.js更新 | ○ |
| Step 3 | 「DESIGN.mdも生成しますか？」と提案 | ○ |
| Step 4 | DESIGN.md生成 + カスタムプリセット登録 | ユーザーが「はい」の場合のみ |

### 注意事項
- スワイプファイルは個人の参考資料用。テキストやデザインをそのまま流用して公開しない
- 構成・レイアウトパターンの参考として活用する
- デザインプリセット生成時は企業名・ブランド名を必ず除去する
