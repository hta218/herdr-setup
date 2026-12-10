# Notes on this setup

## Customizations

- Layout `my-main`: a clone of `main` (see its `cloned_from`). Changes: the Files block (`id: files`) uses
  `files-icons` instead of `files`; `"link_handlers": ["markdown"]` (Herdr added it when the `markdown` mod appeared).
- Mod `files-icons`: a clone of Herdr's `files` mod (see its `cloned_from`). Changes: file and folder icons in the tree rows and
  next to the open file's name (`image(icon(...))`, plus `import { icon } from "./lookup.js"`); `.md` files show
  rendered with `TextView.markdown`, with a Source/Preview switch in the header (`this.text`, `this.mdSource`, `markdown`).
- Mod `markdown`: my own, not a clone. Cmd-click a `.md` path in a terminal (`link.js`) to read it rendered in a split
  on the right; a viewer already open in that tab takes the file (`shared("markdown.file.<id>")`). No images: Herdr's
  Markdown view draws none.

## Community mods

- Icon set in `files-icons` (`icons/`, `icons.js`, `lookup.js`): from github.com/LaiqianDS/herdr-mods@eae0b91,
  `file-icons/mods/file-icons` (Material Icon Theme 5.40.0, MIT). `lookup.js` changed only in its `DIR` path.

Keep these working across Herdr updates with the `herdr-rebase` skill.
