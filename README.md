# File Explorer Reload

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/mnaoumov) [![GitHub release](https://img.shields.io/github/v/release/mnaoumov/obsidian-file-explorer-reload)](https://github.com/mnaoumov/obsidian-file-explorer-reload/releases) [![Obsidian downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json&query=%24%5B%27file-explorer-reload%27%5D.downloads&label=Obsidian%20downloads)](https://community.obsidian.md/plugins/file-explorer-reload) [![Minimum Obsidian version](https://img.shields.io/github/manifest-json/minAppVersion/mnaoumov/obsidian-file-explorer-reload?label=Obsidian)](https://github.com/mnaoumov/obsidian-file-explorer-reload/blob/main/manifest.json) [![Coverage: 100%](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/mnaoumov/obsidian-file-explorer-reload)

Brings the File Explorer pane back in line with the files on disk, after a file manager, a script or a sync client changed them while the app was open.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-file-explorer-reload/blob/HEAD/images/films/reload.mp4"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/mnaoumov/obsidian-file-explorer-reload/HEAD/images/films/reload.png"><img src="images/films/reload.gif" alt="A sync client adds three notes to the Inbox folder behind Obsidian's back, the File Explorer pane misses them, and one Reload file explorer command lists them" width="600"></picture></a>

<!-- markdownlint-enable MD033 -->

- Reload the whole pane from the Command Palette or a button in the File Explorer header, instead of `Reload app without saving`.
- Reload one folder, or a folder and everything beneath it, from the folder's right-click menu.
- Adds files that arrived, removes files that are gone, and re-reads files whose content changed on disk.
- Follows symlinked folders and junctions, which Obsidian's own file watcher does not see.
- A notice after every reload says what it changed, or that the pane was already up to date.

## Quick start

1. Install the plugin from [the official Community Plugins repository](https://community.obsidian.md/plugins/file-explorer-reload) and enable it. It runs on desktop only.
2. Change a file in your vault folder from outside Obsidian, for example in your file manager.
3. Click the reload button in the File Explorer header, or run `File Explorer Reload: Reload file explorer` from the Command Palette.

The documentation is an interactive demo vault, with a button that writes a file behind Obsidian's back so you can watch a reload catch it. You can open it by:

1. [Browsing it online](https://mnaoumov.dev/obsidian-file-explorer-reload/), with nothing installed.
2. Running the `File Explorer Reload: Open demo vault` command.
3. Downloading `file-explorer-reload-demo-vault.zip` from the [Releases](https://github.com/mnaoumov/obsidian-file-explorer-reload/releases).

## Feature tour

### Reload the whole pane

Copy, move or delete files outside Obsidian while it is open, and the File Explorer pane can fall behind: it keeps listing files that are gone, misses files that arrived, and keeps showing the old text of a note another program rewrote. The usual remedy, `Reload app without saving`, discards your whole session to refresh one pane and is slow on a large vault. The `Reload file explorer` command and the header button rebuild only the file list, and pick up changed content too.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-file-explorer-reload/blob/HEAD/images/screenshots/screenshot-desktop-1.png"><img src="images/screenshots/screenshot-desktop-1.png" alt="Reload the whole file explorer from the command palette" width="600"></a>

<!-- markdownlint-enable MD033 -->

More: [Reload file explorer](https://mnaoumov.dev/obsidian-file-explorer-reload/guides/reload-file-explorer/)

### Reload one folder

**Reload folder** and **Reload folder with subfolders** in a folder's right-click menu do the same for one part of the tree: the first only that folder, the second all the way down. On a large vault that is quicker than reloading everything.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-file-explorer-reload/blob/HEAD/images/screenshots/screenshot-desktop-2.png"><img src="images/screenshots/screenshot-desktop-2.png" alt="Reload one folder, or a folder and all its subfolders" width="600"></a>

<!-- markdownlint-enable MD033 -->

More: [Reload file explorer](https://mnaoumov.dev/obsidian-file-explorer-reload/guides/reload-file-explorer/)

### With External Rename Handler

The pane falls behind mostly on a burst of outside changes, such as a sync client or a script touching many files at once. [`External Rename Handler`](https://community.obsidian.md/plugins/external-rename-handler) replaces Obsidian's file watcher with one that rescans the folder, so with it installed the pane already keeps up on a local disk. This plugin is then for vaults without it, for paths no watcher sees (symlinked folders, network shares), and for a reload on demand.

More: [Reload file explorer](https://mnaoumov.dev/obsidian-file-explorer-reload/guides/reload-file-explorer/)

### Settings

Turn off **Show reload button** to hide the header button. **Commands and menus** takes the two folder items out of the right-click menu, or out of their submenu, and any command out of the Command Palette.

More: [Settings](https://mnaoumov.dev/obsidian-file-explorer-reload/guides/settings/)

## Documentation

- [Documentation](https://mnaoumov.dev/obsidian-file-explorer-reload/): the demo vault as a website.
- [Reload file explorer](https://mnaoumov.dev/obsidian-file-explorer-reload/guides/reload-file-explorer/): the three commands, what a reload picks up, and a button to try it.
- [Settings](https://mnaoumov.dev/obsidian-file-explorer-reload/guides/settings/): the reload button and the menu items.
- [Debugging](https://mnaoumov.dev/obsidian-lib/guides/debugging/): debug messages for this plugin (id: `file-explorer-reload`) are hidden by default.
- [Changelog](https://github.com/mnaoumov/obsidian-file-explorer-reload/blob/HEAD/CHANGELOG.md)
- [Contributing](https://github.com/mnaoumov/obsidian-file-explorer-reload/blob/HEAD/CONTRIBUTING.md)
- [Beta versions](https://github.com/mnaoumov/obsidian-file-explorer-reload/releases): install the latest beta with [BRAT](https://community.obsidian.md/plugins/obsidian42-brat), by clicking [Install via BRAT](https://intradeus.github.io/http-protocol-redirector?r=obsidian://brat?plugin=https://github.com/mnaoumov/obsidian-file-explorer-reload).

## See also

[My other Obsidian resources](https://mnaoumov.dev/obsidian/)

| Plugin | Features | How `File Explorer Reload` differs |
| --- | --- | --- |
| [`Auto Refresh Explorer`](https://community.obsidian.md/plugins/auto-refresh-explorer) | Polls a configured list of folders every few seconds; adds newly synced files; desktop and mobile | Same goal, other trigger: reloads only on request, but any folder or the whole vault; also removes files gone from disk |
| [`External Rename Handler`](https://community.obsidian.md/plugins/external-rename-handler) (my plugin) | Treats a rename made outside Obsidian as a rename, not a delete and a create; replaces Obsidian's file watcher with one that also catches a burst of outside changes on a local disk | Overlaps it: with it installed, the pane already keeps up on a local disk, so this plugin is for paths no watcher sees (symlinked folders, network shares) and a reload on demand; does not pair changes into renames |
| [`Rebuild Vault Index`](https://community.obsidian.md/plugins/rebuild-vault-index) | Sidebar pane; reveals hidden folders; reindexes the metadata cache; reloads community plugins | Narrower than it: refreshes the file list only; leaves hidden folders hidden |
| [`Reload Current File`](https://community.obsidian.md/plugins/reload-current-file) | Reloads the open note when its file changes on disk; keeps cursor and scroll; automatic or by command | Wider, on request only: re-reads every changed file in the reloaded folders, open or not, and also adds and removes files; does not keep the cursor |
| [`SMB Rescan`](https://github.com/DanielDocekal/obsidian-smb-rescan) | Unlisted; rescans the vault every 60 seconds, on window focus and on demand; adds and removes files; reloads changed open notes | Same goal, other trigger: reloads only on request; one folder, shallow or recursive, or the whole vault |
| [`Symlink Refresh Button`](https://github.com/camfung/obsidian-symlink-refresh-button) | Unlisted; file explorer header button; renames each symlinked folder away and back so Obsidian rereads it | Same goal: reads folders from disk instead of renaming anything; the header button can be hidden |
| [`Symlink Refresher`](https://github.com/chrisdmacrae/symlinks-obsidian) | Archived; renames symlinks on a timer so Obsidian rereads them | Same goal: reads folders from disk on request instead of renaming on a timer |
| [`Vault File Refresh`](https://community.obsidian.md/plugins/vault-file-refresh) | Polls the whole vault every 8 seconds; adds new files; picks up content changes; command for an on-demand scan | Same goal, other trigger: reloads only on request; one folder, shallow or recursive, or the whole vault |
| [`Vault Refresh`](https://github.com/BitNinja01/bn_obsidian_vault_refresh) | Unlisted; ribbon button and command; reconciles the whole vault | Same goal: also reloads one folder, shallow or recursive; no ribbon button |
| [`Vault Refresh`](https://github.com/saltymouse/obsidian-vault-refresh) | Unlisted; ribbon button and command; adds new files; removes renamed or deleted ones | Same goal: also reloads one folder, shallow or recursive; no ribbon button |

Last searched for similar plugins on 2026-11-20.

## Support

<!-- markdownlint-disable MD033 -->

<a href="https://www.buymeacoffee.com/mnaoumov" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217"></a>

<!-- markdownlint-enable MD033 -->

### Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-file-explorer-reload/issues/new/choose), not as blank issues.

To report a bug from inside Obsidian, run the `File Explorer Reload: Report a bug` command. It opens the bug form with the plugin version, the Obsidian version and your operating system already filled in. `File Explorer Reload: Request a feature` opens the feature request form with the plugin version filled in, and `File Explorer Reload: Start a discussion` opens a new question in the repository's Discussions.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-file-explorer-reload/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## License

© [Michael Naumov](https://github.com/mnaoumov/)
