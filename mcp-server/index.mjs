import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "fs";
import path from "path";

// ── Base path ──
const BASE = process.env.DESIGN_PRESETS_PATH || path.join(process.env.HOME, "design-presets");

// ── Helpers ──
function readJSON(file) {
  try {
    const raw = fs.readFileSync(path.join(BASE, file), "utf-8");
    // Extract the array/object from "const XXX = [...];" format
    const match = raw.match(/=\s*([\s\S]*);?\s*$/);
    if (match) return JSON.eval ? JSON.parse(match[1]) : eval(`(${match[1]})`);
    return JSON.parse(raw);
  } catch { return []; }
}

function readPresetMd(folder, filename) {
  try {
    return fs.readFileSync(path.join(BASE, folder, filename), "utf-8");
  } catch { return null; }
}

function getPresetsMeta() {
  // Parse gallery.html for preset metadata
  try {
    const html = fs.readFileSync(path.join(BASE, "gallery.html"), "utf-8");
    const presetsMatch = html.match(/const presets = \[([\s\S]*?)\];/);
    const customMatch = html.match(/const customPresets = \[([\s\S]*?)\];/);
    let presets = [], custom = [];
    if (presetsMatch) presets = eval(`[${presetsMatch[1]}]`);
    if (customMatch) custom = eval(`[${customMatch[1]}]`);
    return { presets, custom };
  } catch { return { presets: [], custom: [] }; }
}

function getSwipes() {
  try {
    const raw = fs.readFileSync(path.join(BASE, "swipes-data.js"), "utf-8");
    const match = raw.match(/const SWIPE_FILE_DATA = (\[[\s\S]*\]);/);
    if (match) return eval(match[1]);
    return [];
  } catch { return []; }
}

function getArchives() {
  try {
    const raw = fs.readFileSync(path.join(BASE, "archives-data.js"), "utf-8");
    const match = raw.match(/const ARCHIVE_DATA = (\[[\s\S]*\]);/);
    if (match) return eval(match[1]);
    return [];
  } catch { return []; }
}

function nextId(prefix, items) {
  const nums = items.map(i => parseInt(i.id.replace(prefix, ""), 10)).filter(n => !isNaN(n));
  const max = nums.length ? Math.max(...nums) : 0;
  return `${prefix}${String(max + 1).padStart(2, "0")}`;
}

// ── Server ──
const server = new McpServer({
  name: "design-presets",
  version: "1.0.0",
});

// ── Tool: list_presets ──
server.tool(
  "list_presets",
  "デザインプリセット一覧を取得（30種）。ID、名前、説明、タグ、フィルター、カラーを返す",
  {},
  async () => {
    const { presets } = getPresetsMeta();
    const list = presets.map(p => ({
      id: p.id, name: p.name, desc: p.desc, tags: p.tags, filters: p.filters, colors: p.colors
    }));
    return { content: [{ type: "text", text: JSON.stringify(list, null, 2) }] };
  }
);

// ── Tool: get_preset ──
server.tool(
  "get_preset",
  "指定IDのデザインプリセット（DESIGN.md）の全文を取得。例: id='01' or id='05'",
  { id: z.string().describe("プリセットID（例: 01, 15, 30）") },
  async ({ id }) => {
    const { presets } = getPresetsMeta();
    const preset = presets.find(p => p.id === id);
    if (!preset) return { content: [{ type: "text", text: `プリセット ${id} が見つかりません` }] };
    const md = readPresetMd("presets", preset.file);
    if (!md) return { content: [{ type: "text", text: `ファイル ${preset.file} が読めません` }] };
    return { content: [{ type: "text", text: md }] };
  }
);

// ── Tool: apply_preset ──
server.tool(
  "apply_preset",
  "指定プリセットのDESIGN.mdをターゲットディレクトリにコピー。LP制作時にプロジェクトルートに配置する",
  {
    id: z.string().describe("プリセットID（例: 01, C01）"),
    target_dir: z.string().describe("コピー先ディレクトリ（絶対パス）"),
  },
  async ({ id, target_dir }) => {
    const { presets, custom } = getPresetsMeta();
    const all = [...presets, ...custom];
    const preset = all.find(p => p.id === id);
    if (!preset) return { content: [{ type: "text", text: `プリセット ${id} が見つかりません` }] };
    const folder = preset.folder === "custom" ? "custom" : "presets";
    const md = readPresetMd(folder, preset.file);
    if (!md) return { content: [{ type: "text", text: `ファイル ${preset.file} が読めません` }] };
    const dest = path.join(target_dir, "DESIGN.md");
    fs.writeFileSync(dest, md, "utf-8");
    return { content: [{ type: "text", text: `✅ ${preset.name} を ${dest} に配置しました` }] };
  }
);

// ── Tool: search_presets ──
server.tool(
  "search_presets",
  "タグやキーワードでプリセットを検索。標準30種+カスタムを横断検索",
  { query: z.string().describe("検索キーワード（例: ダーク, SaaS, 明朝体, コーチング）") },
  async ({ query }) => {
    const { presets, custom } = getPresetsMeta();
    const all = [...presets, ...custom];
    const q = query.toLowerCase();
    const results = all.filter(p => {
      const searchable = [p.name, p.desc, ...p.tags, ...(p.filters || [])].join(" ").toLowerCase();
      return searchable.includes(q);
    });
    if (!results.length) return { content: [{ type: "text", text: `「${query}」に一致するプリセットはありません` }] };
    const list = results.map(p => ({ id: p.id, name: p.name, desc: p.desc, tags: p.tags }));
    return { content: [{ type: "text", text: JSON.stringify(list, null, 2) }] };
  }
);

// ── Tool: list_custom_presets ──
server.tool(
  "list_custom_presets",
  "カスタムプリセット一覧を取得",
  {},
  async () => {
    const { custom } = getPresetsMeta();
    const list = custom.map(p => ({
      id: p.id, name: p.name, desc: p.desc, tags: p.tags, filters: p.filters
    }));
    return { content: [{ type: "text", text: JSON.stringify(list, null, 2) }] };
  }
);

// ── Tool: get_custom_preset ──
server.tool(
  "get_custom_preset",
  "指定IDのカスタムプリセット（DESIGN.md）の全文を取得",
  { id: z.string().describe("カスタムプリセットID（例: C01, C02）") },
  async ({ id }) => {
    const { custom } = getPresetsMeta();
    const preset = custom.find(p => p.id === id);
    if (!preset) return { content: [{ type: "text", text: `カスタムプリセット ${id} が見つかりません` }] };
    const md = readPresetMd("custom", preset.file);
    if (!md) return { content: [{ type: "text", text: `ファイル ${preset.file} が読めません` }] };
    return { content: [{ type: "text", text: md }] };
  }
);

// ── Tool: list_swipes ──
server.tool(
  "list_swipes",
  "スワイプファイル一覧を取得（参考LPのスクショ+テキスト）",
  {},
  async () => {
    const swipes = getSwipes();
    const list = swipes.map(s => ({
      id: s.id, name: s.name, url: s.url, tags: s.tags, memo: s.memo, savedAt: s.savedAt
    }));
    return { content: [{ type: "text", text: JSON.stringify(list, null, 2) }] };
  }
);

// ── Tool: get_swipe ──
server.tool(
  "get_swipe",
  "指定IDのスワイプファイルの全文テキストを取得（LP構成・コピーの参考に）",
  { id: z.string().describe("スワイプID（例: S01）") },
  async ({ id }) => {
    const swipes = getSwipes();
    const swipe = swipes.find(s => s.id === id);
    if (!swipe) return { content: [{ type: "text", text: `スワイプ ${id} が見つかりません` }] };
    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          id: swipe.id, name: swipe.name, url: swipe.url,
          tags: swipe.tags, memo: swipe.memo, fulltext: swipe.fulltext
        }, null, 2)
      }]
    };
  }
);

// ── Tool: list_archives ──
server.tool(
  "list_archives",
  "アーカイブ一覧を取得（過去に制作したLP/サイトのHTML保存）",
  {},
  async () => {
    const archives = getArchives();
    return { content: [{ type: "text", text: JSON.stringify(archives, null, 2) }] };
  }
);

// ── Tool: get_archive ──
server.tool(
  "get_archive",
  "指定IDのアーカイブHTMLの全文を取得",
  { id: z.string().describe("アーカイブID（例: A01）") },
  async ({ id }) => {
    const archives = getArchives();
    const archive = archives.find(a => a.id === id);
    if (!archive) return { content: [{ type: "text", text: `アーカイブ ${id} が見つかりません` }] };
    try {
      const html = fs.readFileSync(path.join(BASE, "archives", archive.file), "utf-8");
      return { content: [{ type: "text", text: html }] };
    } catch {
      return { content: [{ type: "text", text: `ファイル ${archive.file} が読めません` }] };
    }
  }
);

// ── Tool: save_archive ──
server.tool(
  "save_archive",
  "HTMLをアーカイブとして保存。archives-data.jsも自動更新",
  {
    name: z.string().describe("アーカイブ名（日本語OK）"),
    filename: z.string().describe("ファイル名（英語ケバブケース、例: gasshuku-lp-8th）"),
    html: z.string().describe("保存するHTML文字列"),
    desc: z.string().describe("簡潔な説明"),
    tags: z.array(z.string()).describe("タグの配列"),
  },
  async ({ name, filename, html, desc, tags }) => {
    const htmlFile = filename.endsWith(".html") ? filename : `${filename}.html`;
    // Save HTML
    fs.mkdirSync(path.join(BASE, "archives"), { recursive: true });
    fs.writeFileSync(path.join(BASE, "archives", htmlFile), html, "utf-8");
    // Update archives-data.js
    const archives = getArchives();
    const newId = nextId("A", archives);
    const today = new Date().toISOString().slice(0, 10);
    archives.push({ id: newId, name, file: htmlFile, desc, tags, date: today });
    const js = `const ARCHIVE_DATA = ${JSON.stringify(archives, null, 2)};\n`;
    fs.writeFileSync(path.join(BASE, "archives-data.js"), js, "utf-8");
    return { content: [{ type: "text", text: `✅ アーカイブ ${newId} (${name}) を保存しました: archives/${htmlFile}` }] };
  }
);

// ── Tool: save_swipe ──
server.tool(
  "save_swipe",
  "スワイプファイルを保存。URL、テキスト、メモを登録。swipes-data.jsを自動更新",
  {
    name: z.string().describe("サイト名"),
    url: z.string().describe("元URL"),
    tags: z.array(z.string()).describe("タグの配列"),
    memo: z.string().describe("簡潔な説明"),
    fulltext: z.string().describe("LP全文テキスト"),
    image_filename: z.string().optional().describe("スクショファイル名（swipes/内、省略可）"),
  },
  async ({ name, url, tags, memo, fulltext, image_filename }) => {
    const swipes = getSwipes();
    const newId = nextId("S", swipes);
    const entry = {
      id: newId, name, url, tags, memo,
      savedAt: new Date().toISOString(),
      image: image_filename ? `swipes/${image_filename}` : "",
      fulltext
    };
    swipes.push(entry);
    // Write with template literal support for fulltext
    const jsEntries = swipes.map(s => {
      return `  {\n    id: '${s.id}',\n    name: '${s.name.replace(/'/g, "\\'")}',\n    url: '${s.url}',\n    tags: [${s.tags.map(t => `'${t.replace(/'/g, "\\'")}'`).join(', ')}],\n    memo: '${s.memo.replace(/'/g, "\\'")}',\n    savedAt: '${s.savedAt}',\n    image: '${s.image}',\n    fulltext: ${JSON.stringify(s.fulltext)}\n  }`;
    }).join(",\n");
    const js = `const SWIPE_FILE_DATA = [\n${jsEntries}\n];\n`;
    fs.writeFileSync(path.join(BASE, "swipes-data.js"), js, "utf-8");
    return { content: [{ type: "text", text: `✅ スワイプ ${newId} (${name}) を保存しました` }] };
  }
);

// ── Start ──
const transport = new StdioServerTransport();
await server.connect(transport);
