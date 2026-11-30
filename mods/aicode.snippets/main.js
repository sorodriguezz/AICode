// Snippets: user files (JSON with comments) + a few built-in ones, offered as Monaco completions.
//
// User snippets live in `<mod data dir>/snippets/`:
//   <language>.json        e.g. javascript.json: applies to that language
//   *.code-snippets        global: each snippet has an optional "scope": "javascript,typescript"
// Format = VS Code's: { "Name": { "prefix": "log", "body": ["console.log($1);"], "description": "…" } }

const BUILTIN = {
  "javascript,typescript": {
    "console.log": { prefix: "clg", body: "console.log($1);", description: "console.log" },
    "console.log value": { prefix: "clgv", body: "console.log('$1:', $1);", description: "Log a labeled value" },
    "console.error": { prefix: "cle", body: "console.error($1);", description: "console.error" },
    "console.warn": { prefix: "clw", body: "console.warn($1);", description: "console.warn" },
    "console.table": { prefix: "clt", body: "console.table($1);", description: "console.table" },
    "import": { prefix: "imp", body: "import { $2 } from '$1';", description: "Named import" },
    "import default": { prefix: "impd", body: "import $2 from '$1';", description: "Default import" },
    "export default": { prefix: "expd", body: "export default $1;", description: "Default export" },
    "arrow function": { prefix: "af", body: "const ${1:name} = (${2:args}) => {\n\t$0\n};", description: "Arrow function" },
    "async arrow function": { prefix: "aaf", body: "const ${1:name} = async (${2:args}) => {\n\t$0\n};", description: "Async arrow function" },
    "for": { prefix: "fori", body: "for (let ${1:i} = 0; ${1:i} < ${2:array}.length; ${1:i}++) {\n\t$0\n}", description: "for loop" },
    "for of": { prefix: "forof", body: "for (const ${1:item} of ${2:items}) {\n\t$0\n}", description: "for…of loop" },
    "try catch": { prefix: "tryc", body: "try {\n\t$1\n} catch (${2:error}) {\n\t$0\n}", description: "try / catch" },
    "setTimeout": { prefix: "sto", body: "setTimeout(() => {\n\t$0\n}, ${1:1000});", description: "setTimeout" },
    "describe": { prefix: "desc", body: "describe('$1', () => {\n\t$0\n});", description: "Test suite" },
    "it": { prefix: "it", body: "it('$1', () => {\n\t$0\n});", description: "Test case" },
  },
  "python": {
    "print": { prefix: "pr", body: "print($1)", description: "print" },
    "def": { prefix: "def", body: "def ${1:name}(${2:args}):\n\t${0:pass}", description: "Function" },
    "main": { prefix: "ifmain", body: "if __name__ == \"__main__\":\n\t${0:main()}", description: "Entry point" },
    "for": { prefix: "forin", body: "for ${1:item} in ${2:items}:\n\t$0", description: "for loop" },
  },
  "rust": {
    "println": { prefix: "pl", body: "println!(\"$1\");", description: "println!" },
  },
  "go": {
    "Println": { prefix: "pl", body: "fmt.Println($1)", description: "fmt.Println" },
    "if err": { prefix: "iferr", body: "if err != nil {\n\t${1:return err}\n}", description: "Error check" },
  },
  "java": {
    "sout": { prefix: "sout", body: "System.out.println($1);", description: "System.out.println" },
  },
  "markdown": {
    "code block": { prefix: "code", body: "```${1:lang}\n$0\n```", description: "Fenced code block" },
    "link": { prefix: "link", body: "[${1:text}](${2:url})", description: "Link" },
  },
  "html": {
    "html5": { prefix: "html5", body: "<!doctype html>\n<html lang=\"${1:en}\">\n<head>\n\t<meta charset=\"utf-8\">\n\t<title>${2:Document}</title>\n</head>\n<body>\n\t$0\n</body>\n</html>", description: "HTML5 page" },
  },
};

const COMMENT_HELP = `// Place your snippets here. Each snippet has a name, a prefix (what you type), a body
// and optionally a description. $1, $2 are tab stops, $0 the final cursor position,
// \${1:label} a placeholder, and variables like $TM_FILENAME, $CURRENT_YEAR, $CLIPBOARD work too.
// Example:
// "Print to console": {
//   "prefix": "clg",
//   "body": ["console.log($1);", "$2"],
//   "description": "Log output to console"
// }
`;

/** JSON with comments and trailing commas. */
function parseJsonc(text) {
  let out = "";
  for (let i = 0, str = false; i < text.length; ) {
    const ch = text[i];
    const next = text[i + 1];
    if (str) {
      out += ch;
      if (ch === "\\") { out += next ?? ""; i += 2; continue; }
      if (ch === '"') str = false;
      i++;
    } else if (ch === '"') { str = true; out += ch; i++; }
    else if (ch === "/" && next === "/") { while (i < text.length && text[i] !== "\n") i++; }
    else if (ch === "/" && next === "*") { i += 2; while (i < text.length && !(text[i] === "*" && text[i + 1] === "/")) i++; i += 2; }
    else { out += ch; i++; }
  }
  return JSON.parse(out.replace(/,(\s*[}\]])/g, "$1") || "{}");
}

export async function activate(ctx) {
  const monaco = ctx.monaco;
  const s = (key, fallback) => ctx.settings.getNow(key, fallback);
  const root = await ctx.storage.dir();
  const dir = `${root}/snippets`;
  try {
    if (!(await ctx.fs.stat(dir)).exists) await ctx.fs.create(dir, true);
  } catch {}

  /** @type {{ name: string, prefix: string, body: string, description: string, langs: Set<string> | null, user: boolean }[]} */
  let all = [];

  const compile = (data, langs, user) => {
    const out = [];
    for (const [name, def] of Object.entries(data ?? {})) {
      if (!def || typeof def !== "object" || def.body == null || def.prefix == null) continue;
      const scope = def.scope ? new Set(String(def.scope).split(",").map((x) => x.trim()).filter(Boolean)) : null;
      const where = langs ?? scope;
      const body = Array.isArray(def.body) ? def.body.join("\n") : String(def.body);
      for (const prefix of Array.isArray(def.prefix) ? def.prefix : [def.prefix]) {
        out.push({ name, prefix: String(prefix), body, description: def.description ?? name, langs: where && where.size ? where : null, user });
      }
    }
    return out;
  };

  async function reload() {
    const list = [];
    if (s("builtins", true)) {
      for (const [langs, data] of Object.entries(BUILTIN)) list.push(...compile(data, new Set(langs.split(",")), false));
    }
    let files = [];
    try {
      files = await ctx.fs.readDir(dir);
    } catch {}
    for (const f of files) {
      if (f.is_dir) continue;
      const isGlobal = f.name.endsWith(".code-snippets");
      if (!isGlobal && !f.name.endsWith(".json")) continue;
      try {
        const data = parseJsonc((await ctx.fs.readText(f.path)).text);
        list.push(...compile(data, isGlobal ? null : new Set([f.name.replace(/\.json$/, "")]), true));
      } catch (e) {
        console.warn(`snippets: ${f.name}`, e);
      }
    }
    // A snippet of yours replaces a built-in one with the same prefix in the same language.
    const mine = list.filter((x) => x.user);
    all = [
      ...mine,
      ...list.filter((x) => !x.user && !mine.some((m) => m.prefix === x.prefix && (!m.langs || !x.langs || [...x.langs].some((l) => m.langs.has(l))))),
    ];
  }

  const applies = (sn, lang) => !sn.langs || sn.langs.has(lang);

  ctx.subscriptions.push(
    monaco.languages.registerCompletionItemProvider("*", {
      provideCompletionItems: (model, position) => {
        if (!s("enabled", true)) return { suggestions: [] };
        const lang = model.getLanguageId();
        const word = model.getWordUntilPosition(position);
        const range = new monaco.Range(position.lineNumber, word.startColumn, position.lineNumber, word.endColumn);
        return {
          suggestions: all
            .filter((sn) => applies(sn, lang))
            .map((sn) => ({
              label: sn.prefix,
              kind: monaco.languages.CompletionItemKind.Snippet,
              detail: sn.description,
              documentation: { value: "```\n" + sn.body.replace(/\$\{\d+:([^}]*)\}/g, "$1").replace(/\$\d+/g, "") + "\n```" },
              insertText: sn.body,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              filterText: sn.prefix,
              sortText: (sn.user ? "0" : "1") + sn.prefix,
              range,
            })),
        };
      },
    }),
  );

  // Tab after a prefix expands it, the way VS Code does with the suggestion list open.
  const applyTab = () => {
    try {
      ctx.editor.monacoEditor()?.updateOptions({ tabCompletion: s("enabled", true) && s("tabExpand", true) ? "onlySnippets" : "off" });
    } catch {}
  };

  await reload();
  applyTab();
  ctx.subscriptions.push(ctx.fs.watch(dir, reload));
  ctx.subscriptions.push(ctx.editor.onDidSave((info) => { if (info?.path?.startsWith?.(dir)) reload(); }));
  ctx.settings.onDidChange(async () => { await reload(); applyTab(); });
  ctx.subscriptions.push({ dispose: () => { try { ctx.editor.monacoEditor()?.updateOptions({ tabCompletion: "off" }); } catch {} } });

  // ---------- commands ----------

  const open = async (path, template) => {
    if (!(await ctx.fs.stat(path)).exists) await ctx.fs.writeText(path, template);
    await ctx.editor.open(path);
  };

  ctx.commands.register("snippets.configure", async () => {
    const files = await ctx.fs.readDir(dir).catch(() => []);
    const have = new Set(files.map((f) => f.name));
    const langs = monaco.languages
      .getLanguages()
      .map((l) => ({ id: l.id, label: l.aliases?.[0] ?? l.id }))
      .sort((a, b) => a.label.localeCompare(b.label));
    const items = [
      { label: "New Global Snippets File…", description: "applies to every language, or the ones in each snippet's scope", kind: "global" },
      ...files.filter((f) => !f.is_dir && (f.name.endsWith(".json") || f.name.endsWith(".code-snippets"))).map((f) => ({ label: f.name, description: "existing file", kind: "file", path: f.path })),
      ...langs.map((l) => ({ label: l.label, description: have.has(`${l.id}.json`) ? `${l.id}.json (existing)` : `${l.id}.json`, kind: "lang", id: l.id })),
    ];
    const choice = await ctx.window.showQuickPick(items, { placeholder: "Select a snippets file or create a new one" });
    if (!choice) return;
    if (choice.kind === "file") return ctx.editor.open(choice.path);
    if (choice.kind === "lang") return open(`${dir}/${choice.id}.json`, `{\n${COMMENT_HELP.replace(/^/gm, "\t")}}\n`);
    const name = await ctx.window.showInputBox({ prompt: "Name of the snippets file", placeHolder: "my-snippets" });
    if (!name) return;
    const file = name.replace(/\.code-snippets$/, "").replace(/[^\w.-]+/g, "-");
    return open(`${dir}/${file}.code-snippets`, `{\n${COMMENT_HELP.replace(/^/gm, "\t")}\t// Add "scope": "javascript,typescript" to limit a snippet to those languages.\n}\n`);
  });

  ctx.commands.register("snippets.insert", async () => {
    const editor = ctx.editor.monacoEditor();
    const model = editor?.getModel();
    if (!editor || !model) return;
    const lang = model.getLanguageId();
    const choice = await ctx.window.showQuickPick(
      all.filter((sn) => applies(sn, lang)).map((sn) => ({ label: sn.prefix, description: sn.description, sn })),
      { placeholder: "Select a snippet to insert", matchDescription: true },
    );
    if (!choice) return;
    editor.focus();
    editor.getContribution("snippetController2")?.insert(choice.sn.body);
  });

  ctx.commands.register("snippets.toggle", async () => {
    const on = !s("enabled", true);
    await ctx.settings.set("enabled", on);
    ctx.window.showInfo(on ? "Snippets are on." : "Snippets are off.");
  });

  ctx.commands.register("snippets.reveal", () => ctx.fs.reveal(dir));
}
