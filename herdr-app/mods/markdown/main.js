// A Markdown file rendered in a pane, opened by a cmd-click on its path (link.js).
// Props: { file, id }. link.js hands a viewer a new file through shared("markdown.file.<id>").
// Reloads when the file changes; Source shows the Markdown itself. Links to other .md files open
// here, web links in the browser.
import { View, div } from "gpui-kit";
import { v_flex, h_flex, Editor, EditorState, TextView } from "gpui-base";
import { exec, props, readTextFile, settings, shared, theme, watchFolder } from "herdr";

const dir = (p) => p.replace(/\/[^/]*$/, "") || "/";
const base = (p) => p.split("/").pop();

export default class Markdown extends View {
  init(_props, cx) {
    this.id = props()?.id; this.file = null; this.asked = null; this.text = null; this.error = null; this.editor = null; this.gen = 0;
    this.source = localStorage.getItem("source") === "1";
    this.asked = this.wanted();
    this.open(this.asked, cx);
    // A cmd-click on another .md file while this viewer is open (link.js sets the shared value).
    cx.timer.every(400, (cx) => { const w = this.wanted(); if (w && w !== this.asked) { this.asked = w; this.open(w, cx); cx.notify(); } });
  }

  wanted() { return (this.id && shared(`markdown.file.${this.id}`)) || props()?.file || null; }

  open(file, cx) {
    if (!file || file === this.file) return;
    this.file = file; this.text = null; this.error = null; this.editor?.release?.(); this.editor = null;
    const gen = ++this.gen;
    this.load(gen, cx);
    cx.spawn(async (cx) => {
      while (gen === this.gen) {
        try { await watchFolder(dir(file)); } catch { return; }
        if (gen === this.gen) this.load(gen, cx);
      }
    });
  }

  load(gen, cx) {
    cx.spawn(async (cx) => {
      const text = await readTextFile(this.file).catch(() => null);
      if (gen !== this.gen || text === this.text) return;
      if (text === null) this.error = "This file isn't there (anymore).";
      else { this.error = null; this.text = text; this.editor = this.source ? this.makeEditor(text) : null; }
      cx.notify();
    });
  }

  makeEditor(value) {
    const t = theme();
    return EditorState.new({ language: "markdown", value, readonly: true, soft_wrap: true, folding: false,
      font_family: settings().font_family, font_size: 13,
      syntax: { heading: t.accent, strong: t.foreground, emphasis: t.foreground, code: t.ansi2, quote: t.dim, list: t.ansi4, link: t.ansi6 } });
  }

  link(url, cx) {
    if (/^(https?|mailto):/i.test(url)) { exec("open", [url]).catch(() => null); return; }
    let path = url.replace(/^file:\/\//, "").split("#")[0];
    try { path = decodeURIComponent(path); } catch {}
    if (!/\.(md|markdown|mdx)$/i.test(path)) return;
    if (!path.startsWith("/")) path = `${dir(this.file)}/${path}`;
    const parts = [];
    for (const part of path.split("/")) part === ".." ? parts.pop() : part && part !== "." && parts.push(part);
    this.open("/" + parts.join("/"), cx);
  }

  render(cx) {
    const t = theme();
    const content = this.error ? div().p(20).text_color(t.blocked).child(this.error)
      : this.text === null ? div().p(20).text_color(t.dim).child("Loading…")
      : this.source
        ? div().flex_1().min_h(0).p(6).when(Boolean(this.editor), (e) => e.child(Editor.new(this.editor).size_full()))
        : div().id("md-scroll").flex_1().min_h(0).overflow_y_scrollbar().child(h_flex().w_full().justify_center()
            .child(v_flex().flex_1().min_w(0).max_w(860).px(28).py(24).text_size(14)
              .child(TextView.markdown(`md-${this.gen}`, this.text || "*This file is empty.*").selectable(true)
                .on_link_click((url, cx) => { this.link(url, cx); cx.notify(); }))));
    return v_flex().id("md-viewer").size_full().min_h(0).bg(t.background).text_color(t.foreground)
      .child(h_flex().h(36).flex_none().px(12).gap(8).items_center().border_b(1).border_color(t.border)
        .child(div().flex_none().text_size(13).font_semibold().child(this.file ? base(this.file) : "Markdown"))
        .child(div().flex_1().min_w(0).truncate().text_size(11).text_color(t.dim).child(this.file ? dir(this.file) : ""))
        .child(div().id("md-mode").px(8).py(3).rounded(6).text_size(12).text_color(t.muted).cursor_pointer()
          .hover((s) => s.bg(t.hover).text_color(t.foreground))
          .on_click((_e, cx) => {
            this.source = !this.source;
            if (this.source && !this.editor && this.text !== null) this.editor = this.makeEditor(this.text);
            try { localStorage.setItem("source", this.source ? "1" : "0"); } catch {}
            cx.notify();
          })
          .child(this.source ? "Preview" : "Source")))
      .child(content);
  }
}
