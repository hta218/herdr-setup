---
name: herdr-rebase
description: "Keep the user's Herdr desktop app customizations (personal layouts, cloned mods, community mods) working across Herdr updates: re-apply each change on top of the new version of the Herdr file it was copied from, and check every mod still loads. Use when the user runs /herdr-rebase or says Herdr was updated."
---

# Herdr rebase

Herdr replaces its own layouts and mods (`main`, `files`, `spaces`, ...) on every start and never touches the user's.
A customization is therefore a copy of a Herdr file, and it stays at the version it was copied from. This skill moves each
copy onto the new version and keeps the user's change, like `git rebase`.

Nothing has to be recorded when the user customizes. The originals of every release are public: the
`herdrdev/herdr-app` repo has a tag per version (`v0.1.21`) with Herdr's files under `defaults/layouts/` and
`defaults/mods/`. Fetch one with:

```sh
gh api "repos/herdrdev/herdr-app/contents/defaults/layouts/main.json?ref=v0.1.21" -H 'Accept: application/vnd.github.raw'
```

Read `~/.config/herdr-app/AGENTS.md` first: it is Herdr's own guide for this version. Work in a scratch folder.

## 1. Find what to rebase

`H=~/.config/herdr-app`, `NEW=v$(herdr-app --version | awk '{print $2}')`.

- **Herdr's own files** this version: the paths under `defaults/` at `$NEW`. Everything else in `$H/layouts/` and
  `$H/mods/` belongs to the user.
- **Personal layouts**: the user's `$H/layouts/*.json` with `cloned_from: {name, version}`. That is the base.
- **Cloned mods**: the user's mod folders that are a copy of a Herdr mod, listed under `## Customizations` in
  `AGENTS.local.md` with their version. Otherwise find the base by name (`files-copy`, `my-files`) and the version by
  the closest tag (smallest diff). Files the user added (icons, helpers) are kept as they are.
- **Community mods**: the user's mods listed in `$H/AGENTS.local.md` under `## Community mods` (repo and commit). They are
  not rebased, only checked (step 4). If a mod is neither a clone nor listed, ask the user where it came from and add it.
- `<name>-edited` layouts or mod folders: Herdr made these when someone edited its own file. Treat each like a clone of
  `<name>` and offer to turn it into a proper one.

If there is nothing, say so: updates are safe as they are.

## 2. Tell the user what changed

Read the changelog between the base versions and `$NEW` in `$H/update-notes-cache.md`. In a few lines, say what touches
their customizations. Then go on unless something needs their decision.

## 3. Re-apply each change

Back up every file you will touch into `~/.local/share/herdr-rebase/backup/<date>/` first. Then for each layout or cloned mod:

1. Fetch the base (its old version) and the new version of the same Herdr file. For layouts, normalize all three
   with `jq -S .` so the merge is line by line: Herdr rewrites a clone with its keys in another order.
2. Read the user's change: `diff <base> <user's file>`. Say it in one line ("files block uses file-icons").
3. Three-way merge into the user's file: `git merge-file <user's file> <base> <new>`. For a mod, do each file.
4. Conflicts are normal when Herdr restructured the file (0.1.18 → 0.1.19 rewrote `main`). Resolve each by taking the
   new version and re-applying the user's change from step 2 where it now belongs. If the intent is unclear, ask.
   Before saving, check there are no conflict markers left and that layouts parse (`jq -e .`).
5. Layouts: set `cloned_from.version` to the new version, and keep the file name so the user's sizes and clicks stay.
   Cloned mods: write the new version next to the mod in `AGENTS.local.md`.
6. If base and new are equal, there is nothing to merge: skip it.

## 4. Check

- `herdr-app check $H/mods/<name>` for every user mod, cloned or community.
- The `.error` files next to the layouts (`layout.error`, `keys.error`, `settings.error`, `programs.error`) and
  `herdr-app status`.
- A broken community mod: say so, and check its repo for a newer commit. Read the new code before proposing it. Never
  update it without the user's OK.

## 5. Report

What was rebased, what needed manual work, what is still broken, where the backup is. Keep the backups.

## When the user installs a community mod

Read its code first and ask the user. Then add it to `## Community mods` in `$H/AGENTS.local.md`:

```
- file-icons: github.com/<owner>/<repo>@<commit>. Used by layout my-main
```

Herdr never writes that file, and agents that change Herdr read it.

## Updating Herdr itself

Herdr updates itself by default: a new version installs when the app restarts. Restarting keeps every terminal and agent
running but moves the user's window, so only do it when asked: `herdr-app do app.check_updates`,
`herdr-app do app.download_update`, then `herdr-app do app.update`. Rebase afterwards.

## Never

- edit Herdr's own files in place
- delete the user's layouts, mods or backups
- run `hc server stop` or kill terminals as part of an update
- install or update a community mod without reading its code and asking the user
