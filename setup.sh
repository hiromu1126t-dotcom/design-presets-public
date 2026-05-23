#!/bin/bash
# Design Presets セットアップスクリプト
# このスクリプトはフォルダの場所を自動検出し、各ファイルのパスを書き換えます。

set -e

# フォルダの実際のパスを取得
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo ""
echo "=================================="
echo "  Design Presets セットアップ"
echo "=================================="
echo ""
echo "フォルダの場所を検出しました："
echo "  $SCRIPT_DIR"
echo ""

# 確認
read -p "この場所で設定しますか？ (Y/n): " confirm
if [[ "$confirm" =~ ^[Nn] ]]; then
  echo "セットアップを中止しました。"
  exit 0
fi

# パス内の / をエスケープ（sedで使うため）
ESCAPED_PATH=$(echo "$SCRIPT_DIR" | sed 's/[\/&]/\\&/g')

echo ""
echo "パスを書き換え中..."

# CLAUDE.md のパスを置換
if [ -f "$SCRIPT_DIR/CLAUDE.md" ]; then
  sed -i '' "s|~/design-presets|$SCRIPT_DIR|g" "$SCRIPT_DIR/CLAUDE.md"
  echo "  ✓ CLAUDE.md"
fi

# gallery.html のパスを置換
if [ -f "$SCRIPT_DIR/gallery.html" ]; then
  sed -i '' "s|~/design-presets|$SCRIPT_DIR|g" "$SCRIPT_DIR/gallery.html"
  echo "  ✓ gallery.html"
fi

# README.md のパスを置換
if [ -f "$SCRIPT_DIR/README.md" ]; then
  sed -i '' "s|~/design-presets|$SCRIPT_DIR|g" "$SCRIPT_DIR/README.md"
  echo "  ✓ README.md"
fi

echo ""
echo "=================================="
echo "  セットアップ完了！"
echo "=================================="
echo ""
echo "次のステップ："
echo "  1. gallery.html をブラウザで開く"
echo "  2. 好きなデザインの「プロンプト」ボタンをクリック"
echo "  3. AIチャットに貼り付けて使う"
echo ""
echo "Claude Code をお使いの場合："
echo "  CLAUDE.md が自動的に読み込まれます。"
echo "  「カスタムプリセットを作りたい」と伝えるだけでOK。"
echo ""
