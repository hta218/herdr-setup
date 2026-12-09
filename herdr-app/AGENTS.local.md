# Notes on this setup

## Customizations

- Layout `my-main`: a clone of `main` (see its `cloned_from`). Only change: the Files block (`id: files`) uses
  `files-icons` instead of `files`.
- Mod `files-icons`: a clone of Herdr's `files` mod at 0.1.21. Only change: file and folder icons in the tree rows and
  next to the open file's name (`image(icon(...))`, plus `import { icon } from "./lookup.js"`).

## Community mods

- Icon set in `files-icons` (`icons/`, `icons.js`, `lookup.js`): from github.com/LaiqianDS/herdr-mods@eae0b91,
  `file-icons/mods/file-icons` (Material Icon Theme 5.40.0, MIT). `lookup.js` changed only in its `DIR` path.

Keep these working across Herdr updates with the `herdr-rebase` skill.
