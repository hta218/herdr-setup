# 🐑 herdr-setup

My personal setup for the [Herdr](https://herdr.dev) desktop app. Built on Herdr 0.1.21, macOS.

![Herdr with the files-icons panel](screenshot.jpg)

## What's here

| | |
|---|---|
| `mods/files-icons` | Herdr's Files panel with file and folder icons, and `.md` files rendered |
| `mods/markdown` | Cmd-click a `.md` path in a terminal to read it rendered in a split |
| `layouts/my-main.json` | Herdr's `main` layout, using the two mods above |
| `skills/herdr-rebase` | Agent skill that re-applies these changes after a Herdr update |
| `settings.json`, `AGENTS.local.md` | My settings, and notes on what I changed |

Everything under `herdr-app/` mirrors `~/.config/herdr-app`.

## Install

Copy, don't symlink: Herdr doesn't load a symlinked mod's icons or hot reload it.

```sh
cp -R herdr-app/mods/files-icons herdr-app/mods/markdown ~/.config/herdr-app/mods/
cp herdr-app/layouts/my-main.json ~/.config/herdr-app/layouts/
herdr-app do layout.switch '{"name":"my-main"}'
```

`Cmd+Shift+L` switches back to Herdr's own layout.

For the skill, copy `skills/herdr-rebase` into your agent's skills folder (`~/.claude/skills/` for Claude Code), then
run `/herdr-rebase` after each Herdr update.

## Credits

- My files: MIT, see `LICENSE`.
- `files-icons` and `my-main` are modified from Herdr's `files` mod and `main` layout, Apache-2.0.
- Icon lookup from [LaiqianDS/herdr-mods](https://github.com/LaiqianDS/herdr-mods) (based on
  [cybertron288/herdr-mods](https://github.com/cybertron288/herdr-mods)), icons from Material Icon Theme, both MIT.
