// The Mods side bar view: like VS Code's Extensions list, so mods can be searched, turned on and
// off and opened without leaving the editor for the full Mods page.

import { invoke, ModInfo } from "./ipc";
import { h, icon, toDisposable, type Child } from "./ui";
import type { ModHost } from "./mods";
import type { EditorService } from "./editor";
import type { Workbench } from "./workbench";
import { notify, confirm, contextMenu } from "./widgets";
import { undeclaredPermissions } from "./declarative";
import { openModManager } from "./modManager";
import * as commands from "./commands";
import { Emitter } from "./events";
import { renderMarkdown } from "./miniMarkdown";

export const MODS_VIEW_ID = "core.mods";

const modsChanged = new Emitter<void>();
/** Mods turned on or off since the window loaded, with how each was then: what Discard puts back. */
const pending = new Map<string, boolean>();

async function discardChanges() {
  const back = [...pending];
  // Dependencies first: turn on what was on before, then turn off what was off.
  for (const [id, was] of back.filter(([, w]) => w)) await invoke("profile_set_enabled", { id, enabled: was }).catch(() => {});
  for (const [id, was] of back.filter(([, w]) => !w)) await invoke("profile_set_enabled", { id, enabled: was }).catch(() => {});
  pending.clear();
  modsChanged.fire();
}

function reloadBanner(text: string) {
  return h(
    "div",
    { class: "mods-side-banner" },
    h("span", null, text),
    h("div", { class: "mods-side-banner-actions" }, h("button", { class: "btn secondary", title: "Put the mods back as they were", onclick: () => discardChanges() }, "Discard"), h("button", { class: "btn", onclick: () => location.reload() }, "Reload")),
  );
}

const SOURCE_LABEL: Record<ModInfo["source"], string> = {
  bundled: "Comes with AICode",
  shared: "Installed for every profile",
  profile: "Installed only in this profile",
};

const permsOf = (m: ModInfo) => [...new Set([...m.permissions, ...undeclaredPermissions(m)])];

/** Turns a mod on or off (asking first for what it may do); true when it changed. */
async function setEnabled(mod: ModInfo, permissions: Map<string, string>): Promise<boolean> {
  if (!mod.enabled && permsOf(mod).length) {
    const asks = permsOf(mod).map((p) => `• ${permissions.get(p) ?? p}`).join("\n");
    if (!(await confirm(`Enable ${mod.name}?`, `It will be able to:\n${asks}`, "Enable"))) return false;
  }
  try {
    const changed = await invoke<string[]>("profile_set_enabled", { id: mod.id, enabled: !mod.enabled });
    const others = changed.filter((c) => c !== mod.id);
    if (others.length) notify("info", `${mod.enabled ? "Also turned off" : "Also turned on"}: ${others.join(", ")}`);
    // Everything that changed went to the same state, so it was `mod.enabled` before.
    for (const id of changed) (pending.has(id) ? pending.delete(id) : pending.set(id, mod.enabled));
    modsChanged.fire();
    return true;
  } catch (e) {
    notify("error", String(e));
    return false;
  }
}

/** A mod opened in its own tab, the way VS Code opens an extension: what it is, what it adds, what it may do. */
export function openModDetail(host: ModHost, editors: EditorService, id: string, name?: string) {
  // Always a tab (like VS Code's extension page), never the modal the other pages use.
  editors.openCustom({
    title: name ?? id,
    icon: "extensions",
    key: `mod:${id}`,
    render: (root) => {
      const page = h("div", { class: "mod-page selectable" });
      root.append(page);
      let permissions = new Map<string, string>();

      const draw = async () => {
        const [list, perms] = await Promise.all([invoke<ModInfo[]>("mods_list"), invoke<[string, string][]>("mods_permissions")]);
        permissions = new Map(perms);
        const mod = list.find((m) => m.id === id);
        if (!mod) return page.replaceChildren(h("p", { class: "muted" }, `${id} is not installed.`));
        const rt = host.list().find((m) => m.id === id);
        const c = mod.contributes ?? {};
        const section = (title: string, ...body: Child[]) => h("section", { class: "mod-page-section" }, h("h2", null, title), ...body);
        const table = (rows: [string, string, string?][]) =>
          h("table", { class: "mod-page-table" }, h("tbody", null, rows.map(([a, b, k]) => h("tr", null, h("td", null, h("code", null, a)), h("td", null, b), h("td", null, k ? h("kbd", null, ...commands.prettyKey(k)) : "")))));

        const cmds: any[] = c.commands ?? [];
        const views: any[] = c.views ?? [];
        const themes: any[] = c.themes ?? [];
        const snippets: any[] = c.snippets ?? [];
        const settings = Object.entries<any>(c.settings ?? {});
        const state = mod.problems.length ? "Can't load" : !mod.enabled ? "Off" : rt?.state === "active" ? `Running${rt.loadMs != null ? ` · ${rt.loadMs} ms` : ""}` : rt?.state === "failed" ? "Failed" : "On";

        // The mod's own README.md: what it is for and how to use it (the part VS Code shows under "Details").
        const readme = await invoke<{ text: string }>("fs_read_text", { modId: "core", path: `${mod.dir}/README.md` }).then((r) => r.text).catch(() => "");
        const parts: (Node | null)[] = [
          h(
            "header",
            { class: "mod-page-head" },
            h("div", { class: `mod-page-icon${mod.enabled ? " on" : ""}` }, icon(mod.icon ?? "extensions")),
            h(
              "div",
              { class: "mod-page-title" },
              h("h1", null, mod.name),
              h("div", { class: "muted" }, [mod.author, `v${mod.version}`, mod.id, SOURCE_LABEL[mod.source]].filter(Boolean).join(" · ")),
              h("p", null, mod.description),
              h(
                "div",
                { class: "mod-page-actions" },
                h("button", { class: mod.enabled ? "btn secondary" : "btn", disabled: !mod.enabled && mod.problems.length > 0, onclick: async () => { await setEnabled(mod, permissions); } }, mod.enabled ? "Disable" : "Enable"),
                h("button", { class: "btn secondary", onclick: () => openModManager(host, editors, mod.name), title: "All mods, with their resource use" }, icon("extensions"), "Mods Page"),
                h("span", { class: `state-dot ${mod.problems.length ? "failed" : mod.enabled ? "on" : ""}` }, state),
              ),
              pending.size ? reloadBanner("Reload the window to apply the changes.") : null,
              mod.problems.length ? h("div", { class: "mod-details-problem" }, icon("warning"), h("div", null, mod.problems.map((p) => h("div", null, p)))) : null,
            ),
          ),
          readme.trim() ? h("section", { class: "mod-page-section mod-readme" }, renderMarkdown(readme)) : null,
          cmds.length ? section(`Commands (${cmds.length})`, table(cmds.map((x) => [x.id, `${x.category ? x.category + ": " : ""}${x.title ?? x.id}`, x.keybinding]))) : null,
          views.length ? section("Views", table(views.map((x) => [x.id, `${x.title} — ${x.location ?? "sidebar"}`, x.keybinding]))) : null,
          themes.length ? section("Themes", h("ul", null, themes.map((t) => h("li", null, t.label)))) : null,
          snippets.length ? section("Snippets", h("ul", null, snippets.map((x) => h("li", null, x.language)))) : null,
          settings.length
            ? section(
                "Settings",
                h("table", { class: "mod-page-table" }, h("tbody", null, settings.map(([k, v]) => h("tr", null, h("td", null, h("code", null, k)), h("td", null, v.description ?? ""), h("td", { class: "muted" }, v.default === undefined ? "" : `default: ${JSON.stringify(v.default)}`))))),
              )
            : null,
          section(
            "Permissions",
            permsOf(mod).length ? h("ul", null, permsOf(mod).map((p) => h("li", null, h("code", null, p), ` — ${permissions.get(p) ?? ""}`))) : h("p", { class: "muted" }, "Asks for no permissions."),
          ),
          mod.dependencies.length ? section("Needs", h("ul", null, mod.dependencies.map((d) => h("li", null, h("a", { onclick: () => openModDetail(host, editors, d) }, d))))) : null,
          mod.activation?.length ? section("Loads when", h("p", { class: "muted" }, mod.activation.join(" · "))) : null,
          section("Installed", h("div", { class: "mod-path" }, mod.dir)),
        ];
        page.replaceChildren(...(parts.filter(Boolean) as Node[]));
      };

      draw();
      const sub = modsChanged.event(draw);
      return toDisposable(() => sub.dispose());
    },
  });
}


export function registerModsView(wb: Workbench, host: ModHost, editors: EditorService) {
  wb.registerView({ id: MODS_VIEW_ID, title: "Mods", icon: "extensions", location: "sidebar", order: 2.5, owner: "core" });
  commands.register("mods.showView", () => wb.showView(MODS_VIEW_ID, true), { title: "Show Mods", category: "Mods", owner: "core" });

  let refreshView: (() => void) | null = null;

  wb.provideView(MODS_VIEW_ID, {
    actions: [
      { icon: "refresh", title: "Refresh", run: () => refreshView?.() },
      { icon: "link-external", title: "Open the Mods Page", run: () => openModManager(host, editors) },
      {
        icon: "ellipsis",
        title: "More Actions…",
        run: (e) => {
          const r = (e?.currentTarget as HTMLElement | undefined)?.getBoundingClientRect();
          contextMenu(r?.left ?? 100, (r?.bottom ?? 40) + 2, [
            { label: "Install from File…", icon: "cloud-download", run: async () => { await commands.execute("mods.installFile"); refreshView?.(); } },
            { label: "Install from Folder…", icon: "folder", run: async () => { await commands.execute("mods.installFolder"); refreshView?.(); } },
            { label: "Create Mod…", icon: "add", run: async () => { await commands.execute("mods.create"); refreshView?.(); } },
            { separator: true, label: "" },
            { label: "Open the Mods Page", icon: "extensions", run: () => openModManager(host, editors) },
          ]);
        },
      },
    ],
    onShow: () => refreshView?.(),
    render(container) {
      let installed: ModInfo[] = [];
      let permissions = new Map<string, string>();
      let filter = "";
      const collapsed = new Set<string>();

      const search = h("input", {
        class: "input",
        placeholder: "Search mods",
        oninput: (e: Event) => {
          filter = (e.target as HTMLInputElement).value.trim().toLowerCase();
          paint();
        },
      });
      const banner = h("div", { class: "mods-side-reload" });
      const list = h("div", { class: "mods-side-list" });
      container.classList.add("mods-side");
      container.replaceChildren(h("div", { class: "mods-side-top" }, search), banner, list);

      const toggle = async (mod: ModInfo) => {
        await setEnabled(mod, permissions);
      };

      const stateOf = (mod: ModInfo): string => {
        if (mod.problems.length) return "failed";
        if (!mod.enabled) return "off";
        const rt = host.list().find((m) => m.id === mod.id);
        if (rt?.state === "failed") return "failed";
        return rt?.state === "active" ? "on" : "idle";
      };

      const row = (mod: ModInfo) =>
        h(
          "div",
          {
            class: `mods-side-row${mod.enabled ? " enabled" : ""}`,
            title: `${mod.name} — ${mod.id}`,
            tabindex: "0",
            role: "button",
            onclick: () => openModDetail(host, editors, mod.id, mod.name),
            onkeydown: (e: KeyboardEvent) => e.key === "Enter" && openModDetail(host, editors, mod.id, mod.name),
          },
          h("div", { class: "mod-icon" }, icon(mod.icon ?? "extensions")),
          h(
            "div",
            { class: "mods-side-text" },
            h("div", { class: "mods-side-name" }, h("span", { class: `state-dot ${stateOf(mod)}` }), h("b", null, mod.name), h("span", { class: "muted" }, `v${mod.version}`)),
            h("div", { class: "mods-side-desc muted" }, mod.description),
          ),
          h(
            "button",
            {
              class: `switch${mod.enabled ? " on" : ""}`,
              role: "switch",
              "aria-checked": String(mod.enabled),
              title: mod.problems.length && !mod.enabled ? "Fix its problems to turn it on" : mod.enabled ? `Disable ${mod.name}` : `Enable ${mod.name}`,
              disabled: !mod.enabled && mod.problems.length > 0,
              onclick: (e: MouseEvent) => {
                e.stopPropagation();
                toggle(mod);
              },
            },
            h("span", { class: "switch-knob" }),
          ),
        );

      const section = (id: string, title: string, mods: ModInfo[]) => {
        if (!mods.length) return null;
        const open = !collapsed.has(id) || !!filter;
        return h(
          "div",
          { class: "mods-side-section" },
          h(
            "div",
            {
              class: "mods-side-head",
              onclick: () => {
                open ? collapsed.add(id) : collapsed.delete(id);
                paint();
              },
            },
            icon(open ? "chevron-down" : "chevron-right"),
            h("span", null, title),
            h("span", { class: "mods-side-count" }, String(mods.length)),
          ),
          open ? mods.map(row) : null,
        );
      };

      function paint() {
        banner.replaceChildren(
          ...(pending.size
            ? [reloadBanner("Reload to apply the changes.")]
            : []),
        );
        const q = filter;
        const shown = installed
          .filter((m) => !q || `${m.name} ${m.id} ${m.description}`.toLowerCase().includes(q))
          .sort((a, b) => a.name.localeCompare(b.name));
        list.replaceChildren(
          ...([section("on", "Enabled", shown.filter((m) => m.enabled)), section("off", "Available", shown.filter((m) => !m.enabled))].filter(Boolean) as HTMLElement[]),
          ...(shown.length ? [] : [h("div", { class: "mods-side-empty muted" }, installed.length ? "No mods match." : "No mods installed.")]),
        );
      }

      async function load() {
        const [mods, perms] = await Promise.all([invoke<ModInfo[]>("mods_list"), invoke<[string, string][]>("mods_permissions")]);
        installed = mods;
        permissions = new Map(perms);
        paint();
      }

      refreshView = load;
      load();
      const sub = modsChanged.event(load);
      return toDisposable(() => {
        sub.dispose();
        if (refreshView === load) refreshView = null;
      });
    },
  });
}
