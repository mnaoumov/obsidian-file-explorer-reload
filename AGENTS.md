# AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-file-explorer-reload/issues/new/choose), not as blank issues.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-file-explorer-reload/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## Overview

`File Explorer Reload` is a desktop-only Obsidian plugin that reloads the file explorer pane, reconciling Obsidian's in-memory vault tree with the actual files on disk. It is built on `@mnaoumov/obsidian-lib` and the `@mnaoumov` dev tooling packages.

## Commands

| Task              | Command                       |
|-------------------|-------------------------------|
| TypeScript check  | `npm run build:compile`       |
| Build             | `npm run build`               |
| Dev (watch)       | `npm run dev`                 |
| Lint              | `npm run lint`                |
| Lint (fix)        | `npm run lint:fix`            |
| Format            | `npm run format`              |
| Format (check)    | `npm run format:check`        |
| Spellcheck        | `npm run spellcheck`          |
| Markdown lint     | `npm run lint:md`             |
| Markdown lint fix | `npm run lint:md:fix`         |
| Unit tests        | `npm test`                    |
| Coverage          | `npm run test:coverage`       |
| Integration tests | `npm run test:integration`    |
| Branch gate       | `npm run gate`                |
| Docs site build   | `npm run docs:build`          |
| Screenshots       | `npm run capture:screenshots` |
| Demo film         | `npm run capture:films`       |
| Commit (wizard)   | `npm run commit`              |
| Release (local)   | `npm run release`             |

## Architecture

- **Root config files** are thin re-exports — actual logic lives in `scripts/` (`eslint.config.mts` → `scripts/eslint-config.ts`, `commitlint.config.ts` → `scripts/commitlint-config.ts`).
- **`src/`** — plugin source:
  - `main.ts` — Obsidian entry point (default export of `Plugin`)
  - `plugin.ts` — `Plugin extends PluginBase`; `onloadImpl` adds the settings component and tab (which gets `commandHandlerComponent`, so it ends with `obsidian-lib`'s **Commands and menus** section), constructs the `FileExplorerReloader`, registers the command handlers (`Report a bug`, `Request a feature` and `Start a discussion` come from `PluginBase` through `getGitHubRepo()`), and adds the `FileExplorerReloadButtonComponent`, whose click runs the `reload-file-explorer` command by id
  - `plugin-settings.ts`, `plugin-settings-component.ts`, `plugin-settings-tab.ts` — the one setting, `shouldShowReloadButton` (default on), and its toggle
  - `file-explorer-reload-button-component.ts` — adds a nav button to the header of every File Explorer leaf through Obsidian's `HeaderDom.addNavButton`, at layout ready, on `layout-change` and on every settings load or save; removes them when the setting is off and on unload
  - `file-explorer-reloader.ts` — core reconcile logic; walks the on-disk folder via the data adapter (`getDataAdapterEx`, `FileSystemAdapter` `readdir`) and adds/deletes files to sync Obsidian's `TFolder` children, re-reconciles a file present on both sides whose on-disk `mtime`/`size` differs from its `TFile.stat` (so Obsidian fires `modified`), recursing when requested — into plain subfolders and into folder symlinks and junctions (`Dirent.isDirectory()` is false for a link, so it is `stat`ed), skipping a link whose real path is one of its own ancestors and a linked folder Obsidian does not show
  - `command-handlers/reload-file-explorer-command-handler.ts` — `GlobalCommandHandler`; reloads the whole vault from root recursively
  - `command-handlers/reload-folder-command-handler.ts` — `FolderCommandHandler`; reloads a single folder (non-recursive) from the folder context menu
  - `command-handlers/reload-folder-with-subfolders-command-handler.ts` — `FolderCommandHandler`; reloads a folder and its subfolders recursively
- **`main` field** points to `src/main.ts` (Obsidian plugin source entry; built artifact is `dist/build/main.js`, not published to `npm`).

## Releasing on CI

- **A release is cut by `.github/workflows/release.yml`**, a `workflow_dispatch` caller of `@mnaoumov/obsidian-dev-toolkit`'s `obsidian-plugin-release.yml` in bump mode: `gh workflow run release.yml -f bump=<major|minor|patch|x.y.z>`, with `-f dry-run=true` to stop after the release script's dry run. It runs the gate and the desktop integration suite (on Linux, where the toolkit downloads Obsidian) on the head of `main`, pushes the tag, publishes and attests the release, and only then fast-forwards `main`. The local entry is `npm run release` (the script was `version` until 2026-12-17).
- **The bump answers for every commit since the last tag.** The release script refuses a `patch` when a `feat` is unreleased, so pick the bump from the whole range, not from the change at hand.

## The demo film

- **`src/captures/reload.desktop-capture.integration.test.ts` records the README's hero film** into `demo-films/reload/` (gitignored), and `npm run capture:films` encodes it into `images/films/reload.{gif,mp4,png}`, which are committed. It runs in its own `capture-films:desktop` `Vitest` project, apart from the `capture-screenshots:desktop` store shots, so neither refresh redoes the other.
- **The film closes Obsidian's path watchers with `stopWatchPath`, never `stopWatch()`**: `stopWatch()` also sets the adapter's `handler` to `null`, so the plugin's reconcile calls then reach nothing and the reload reports files added that never appear.

## The documentation site

- **`https://mnaoumov.dev/obsidian-file-explorer-reload/` is the demo vault, built by `npm run docs:build`** (`@mnaoumov/obsidian-dev-toolkit`'s `buildPluginDocsSite`, configured in `scripts/docs-site-config.ts`). `00 Start.md` is the index and every other root note a guide page, so the README's `More:` and Documentation links point at `guides/<slug>/`, the slug being the note name without its number. Rename a note and those links break.
- **`.github/workflows/ci.yml` runs the gate, then `npm run docs:build`, on every push to `main` and every pull request**, so a documentation page that does not build fails there and not after a release. It calls the toolkit's `obsidian-plugin-ci.yml`.
- **`.github/workflows/build-pages.yml` deploys it** on a published release and on a manual dispatch from `main` (`gh workflow run build-pages.yml --ref main`). Pages takes its source from `GitHub Actions`. The build owns `docs/src/content/docs/index.md`, `guides/`, `vault/`, `docs/public/vault-files/` and `docs/public/og/`, all gitignored.
