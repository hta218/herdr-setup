// Cmd-click on a local .md path in a terminal: show it rendered in a split on the right.
// A viewer already open in that tab takes the file instead of opening another split.
import { panes, run, shared, setShared } from "herdr";

export async function handleLink({ link, source }) {
  if (link.kind !== "file" || !link.path || source.machine || !source.tab) return "pass";
  const viewer = panes().find(p => p.mod === "markdown" && p.tab === source.tab);
  const id = shared(`markdown.tab.${source.tab}`);
  if (viewer && id) {
    setShared(`markdown.file.${id}`, link.path);
    return "handled";
  }
  const fresh = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  setShared(`markdown.tab.${source.tab}`, fresh);
  run("pane.split", { pane: source.pane ?? undefined, direction: "right", mod: "markdown", props: { file: link.path, id: fresh } });
  return "handled";
}
