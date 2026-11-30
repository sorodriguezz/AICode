// A small Markdown renderer for mod READMEs: headings, paragraphs, lists, fenced code, quotes,
// pipe tables, and inline code, bold, italic and links. Built with DOM nodes (never innerHTML).

import { invoke } from "./ipc";
import { h } from "./ui";

type Inline = (Node | string)[];

function inline(text: string): Inline {
  const out: Inline = [];
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\((https?:[^)\s]+)\)/g;
  let last = 0;
  for (let m: RegExpExecArray | null; (m = re.exec(text)); ) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(h("code", null, m[1]));
    else if (m[2] !== undefined) out.push(h("strong", null, ...inline(m[2])));
    else if (m[3] !== undefined) out.push(h("em", null, ...inline(m[3])));
    else out.push(h("a", { title: m[5], onclick: () => invoke("open_external", { modId: "core", target: m[5] }).catch(() => {}) }, m[4]));
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function renderMarkdown(src: string): HTMLElement {
  const root = h("div", { class: "md" });
  const lines = src.replace(/\r/g, "").split("\n");
  for (let i = 0; i < lines.length; ) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const fence = /^```(\w*)/.exec(line);
    if (fence) {
      const body: string[] = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) body.push(lines[i]);
      i++;
      root.append(h("pre", null, h("code", null, body.join("\n"))));
      continue;
    }
    const head = /^(#{1,4})\s+(.*)$/.exec(line);
    if (head) { root.append(h(`h${head[1].length + 1}` as "h2", null, ...inline(head[2]))); i++; continue; }
    if (/^>\s?/.test(line)) {
      const body: string[] = [];
      for (; i < lines.length && /^>\s?/.test(lines[i]); i++) body.push(lines[i].replace(/^>\s?/, ""));
      root.append(h("blockquote", null, ...inline(body.join(" "))));
      continue;
    }
    if (line.includes("|") && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1] ?? "")) {
      const header = cells(line);
      const rows: string[][] = [];
      for (i += 2; i < lines.length && lines[i].includes("|") && lines[i].trim(); i++) rows.push(cells(lines[i]));
      root.append(h("table", null, h("thead", null, h("tr", null, header.map((c) => h("th", null, ...inline(c))))), h("tbody", null, rows.map((r) => h("tr", null, r.map((c) => h("td", null, ...inline(c))))))));
      continue;
    }
    const list = /^(\s*)([-*]|\d+\.)\s+/.exec(line);
    if (list) {
      const ordered = /\d/.test(list[2]);
      const items: string[] = [];
      for (; i < lines.length; i++) {
        const m = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(lines[i]);
        if (m) items.push(m[3]);
        else if (/^\s{2,}\S/.test(lines[i]) && items.length) items[items.length - 1] += " " + lines[i].trim();
        else break;
      }
      root.append(h(ordered ? "ol" : "ul", null, items.map((t) => h("li", null, ...inline(t)))));
      continue;
    }
    const para: string[] = [];
    for (; i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|\s*([-*]|\d+\.)\s)/.test(lines[i]); i++) para.push(lines[i].trim());
    root.append(h("p", null, ...inline(para.join(" "))));
  }
  return root;
}
