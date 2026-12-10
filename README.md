# herdr-setup

My personal setup for the [Herdr](https://herdr.dev) desktop app: a Files panel with icons, a Markdown viewer, the layout
that uses them, and an agent skill that keeps these customizations working when Herdr updates.

Built against Herdr 0.1.21 on macOS.

## What's here

```
herdr-app/                  mirrors ~/.config/herdr-app
  AGENTS.local.md           notes on what I changed, read by agents that edit Herdr
  settings.json             font, zoom, sounds
  layouts/my-main.json      Herdr's `main` layout, with files-icons and the markdown link handler
  mods/files-icons/         Herdr's Files panel with VS Code's file and folder icons, Markdown rendered
  mods/markdown/            cmd-click a .md path in a terminal to read it rendered beside it
skills/
  herdr-rebase/             agent skill: re-apply these changes after a Herdr update
```

### files-icons

Herdr's own Files panel from 0.1.21, with [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme)
icons in the tree and next to the open file. The change to Herdr's code is about ten lines, so the panel keeps everything
the current Files panel does. It runs the same commands as Herdr's Files panel (`sh` and `git`) and nothing else.
`.md` files show rendered, with a Source switch in the header.

### markdown

Cmd-click (Ctrl-click on Linux) a `.md` path an agent prints, and it opens rendered in a split on the right. A viewer
already open in that tab shows the new file instead. Source/Preview switch, reloads as the file changes, links to other
`.md` files open in place. It uses Herdr's own link handler hook (`link.js`), so there's no helper app and nothing
changes outside Herdr. Images aren't shown: Herdr's Markdown view draws none.

### my-main

A clone of Herdr's `main` layout. The Files block uses `files-icons`, and `link_handlers` lists `markdown`.

### herdr-rebase

Herdr replaces its own layouts and mods on every start and never touches yours, so a customization is a copy that stays
at the version it was made from. The skill moves each copy onto the new Herdr version and keeps your change, like
`git rebase`: it fetches the original files of both versions from
[herdrdev/herdr-app](https://github.com/herdrdev/herdr-app) (tagged per release), does a three-way merge, and checks every
mod with `herdr-app check`. Nothing has to be recorded when you customize.

Works with Claude Code, Codex and other agents that load skills.

## Install

Copy, don't symlink: Herdr doesn't load a mod's icons or hot reload it when its folder is a symlink.

```sh
cp -R herdr-app/mods/files-icons herdr-app/mods/markdown ~/.config/herdr-app/mods/
cp herdr-app/layouts/my-main.json ~/.config/herdr-app/layouts/
herdr-app check ~/.config/herdr-app/mods/files-icons
herdr-app check ~/.config/herdr-app/mods/markdown
herdr-app do layout.switch '{"name":"my-main"}'
```

`Cmd+Shift+L` switches back to Herdr's own layout. `settings.json` and `AGENTS.local.md` are mine: take what you like.

For the skill, copy `skills/herdr-rebase` into your agent's skills folder (for Claude Code, `~/.claude/skills/`), then run
`/herdr-rebase` after Herdr updates.

## Credits and licenses

- My files (README, `AGENTS.local.md`, `settings.json`, `mods/markdown/`, `skills/`): MIT, see `LICENSE`.
- `files-icons/main.js` and `layouts/my-main.json` are modified from Herdr's `files` mod and `main` layout, Apache-2.0
  (`herdr-app/mods/files-icons/LICENSE-herdr.txt`).
- The icon lookup (`lookup.js`, `icons.js`) is from [LaiqianDS/herdr-mods](https://github.com/LaiqianDS/herdr-mods),
  based on [cybertron288/herdr-mods](https://github.com/cybertron288/herdr-mods), MIT (`LICENSE-file-icons.txt`).
- The icons are from Material Icon Theme 5.40.0, MIT (`LICENSE-material-icon-theme.txt`).
