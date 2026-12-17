/**
 * @file
 *
 * Records the README's hero film: notes land on disk behind Obsidian's back, the File Explorer pane does not
 * list them, and one `Reload file explorer` brings the pane back in line with the disk.
 *
 * It writes PNG frames and a manifest into `demo-films/reload/` through `startFilm()`, and
 * `npm run capture:films` then encodes them into `images/films/` with `encode-demo-films`. The frames are
 * ignored by git; the GIF, the MP4 and the poster are committed.
 *
 * **Obsidian's file watcher is stopped for the whole film.** With it running, a file written to the vault
 * folder shows up in the pane within a second, so the stale pane the plugin exists for cannot be staged (the
 * screenshot suite found the same). A watcher that misses changes is exactly the case the plugin is for: a
 * burst a watcher drops, a network share, a symlinked folder. So the film closes its path watchers (keeping the adapter's change handler,
 * which `stopWatch()` would drop along with them), writes the notes straight
 * to disk through the adapter's `fs`, and lets the plugin's own command do the rest.
 *
 * **The film ends on the frame it began with**, so the GIF does not jump when it repeats: the last step
 * deletes the notes from disk, reloads again and clears the notices, so the pane lists what it listed at the
 * start. No note is opened or changed, so no tab history differs between the two frames.
 *
 * Excluded from `npm run test:integration` by its file name, and routed by file to the
 * `capture-films:desktop` project in `scripts/vitest-config.ts`.
 */

import { startFilm } from '@mnaoumov/obsidian-dev-toolkit/demo-films/film-recorder';
import { join } from 'node:path';
import process from 'node:process';
// Renamed on purpose: a module-scope `sleep` would shadow the Obsidian runtime global the closures call.
import { setTimeout as sleepInNode } from 'node:timers/promises';
import {
  applyObsidianTheme,
  captureObsidianScreenshot,
  evalInObsidian,
  pollInObsidian,
  readPngDimensions
} from 'obsidian-integration-testing';
import { getTemporaryVault } from 'obsidian-integration-testing/vitest-global-setup-plugin';
import {
  beforeAll,
  describe,
  expect,
  it
} from 'vitest';

/**
 * A File Explorer row, reduced to the collapse toggle a folder has to be opened with.
 */
interface CollapsibleFileItem {
  readonly collapsed?: boolean;
  readonly setCollapsed?: (this: void, isCollapsed: boolean) => Promise<void>;
}

/**
 * The File Explorer view, reduced to its rows.
 */
interface FileExplorerView {
  readonly fileItems: Record<string, CollapsibleFileItem>;
}

const PLUGIN_ID = 'file-explorer-reload';
const COMMAND_ID = `${PLUGIN_ID}:reload-file-explorer`;

/**
 * The README film shape: 1200x720 CSS pixels, shown at width 600.
 */
const WIDTH_IN_PIXELS = 1200;
const HEIGHT_IN_PIXELS = 720;

const FILMS_DIRECTORY = join(process.cwd(), 'demo-films');
const FILM_NAME = 'reload';

const WAIT_TIMEOUT_IN_MILLISECONDS = 60_000;
const TEST_TIMEOUT_IN_MILLISECONDS = 600_000;

/**
 * A render settle: a poll can say the state behind a frame has arrived, never that its pixels have.
 */
const SETTLE_DELAY_IN_MILLISECONDS = 1500;

const EXPLORER_WIDTH_IN_PIXELS = 300;

const INBOX_FOLDER = 'Inbox';
const NOTE_PATH = 'Reading list.md';

/**
 * The notes a sync client drops into the inbox while Obsidian is not looking.
 */
const SYNCED_NOTE_PATHS = [`${INBOX_FOLDER}/Meeting notes.md`, `${INBOX_FOLDER}/Recipe.md`, `${INBOX_FOLDER}/Trip plan.md`];

const COMMAND_PALETTE_QUERY = 'reload file explorer';

beforeAll(async () => {
  const vault = getTemporaryVault();

  vault.populate({
    [`${INBOX_FOLDER}/Already here.md`]: '# Already here\n\nThis note was in the inbox before the sync.\n',
    [NOTE_PATH]: '# Reading list\n\n- The Pragmatic Programmer\n- A Philosophy of Software Design\n',
    'Projects/Alpha.md': '# Alpha\n'
  });
  await vault.syncToDevice();

  await applyObsidianTheme({ theme: 'dark', vaultPath: vaultPath() });

  await pollInObsidian({
    input: { explorerWidthInPixels: EXPLORER_WIDTH_IN_PIXELS, notePath: NOTE_PATH },
    poll({ app, notePath }): boolean {
      return Boolean(app.vault.getFileByPath(notePath));
    },
    async start({ app, explorerWidthInPixels, lib: { useVaultConfig } }): Promise<void> {
      // Set through the harness rather than `vault.setConfig`, so a late `vault.reloadConfig` cannot undo it.
      await useVaultConfig({ values: { showInlineTitle: false } });
      app.updateInlineTitleDisplay();

      // The vault switcher would show the harness's generated `temp-vault-XXXXXX` name.
      const style = createEl('style');
      style.textContent = '.workspace-drawer-vault-switcher, .workspace-drawer-header-switcher, .workspace-sidedock-vault-profile { visibility: hidden; }';
      document.head.append(style);

      const { leftSplit, rightSplit } = app.workspace;
      rightSplit.collapse();
      leftSplit.expand();
      if ('setSize' in leftSplit) {
        leftSplit.setSize(explorerWidthInPixels);
      }
      const fileExplorerLeaf = app.workspace.getLeavesOfType('file-explorer')[0];
      if (fileExplorerLeaf) {
        await app.workspace.revealLeaf(fileExplorerLeaf);
      }
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the staged note never reached the vault',
    until: (hasNote: boolean): boolean => hasNote,
    vaultPath: vaultPath()
  });

  await evalInObsidian({
    callback({ app, obsidianModule }) {
      const adapter = app.vault.adapter;
      if (!(adapter instanceof obsidianModule.FileSystemAdapter)) {
        throw new TypeError('The vault adapter is not a file system adapter.');
      }
      // Not `stopWatch()`, which also drops the change handler that the plugin's reconcile calls report to.
      for (const watchedPath of Object.keys(adapter.watchers)) {
        adapter.stopWatchPath(watchedPath);
      }
    },
    vaultPath: vaultPath()
  });

  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS);
}, TEST_TIMEOUT_IN_MILLISECONDS);

describe('desktop demo film', () => {
  it('reload - notes added behind Obsidian\'s back appear after one reload', async () => {
    await openNoteInFreshTab();
    await expandExplorer();
    expect(await countInboxRows()).toBe(1);

    const film = await startFilm({ filmsFolder: FILMS_DIRECTORY, name: FILM_NAME, theme: 'dark' });

    await film.shot(await shoot(), { caption: 'The inbox holds one note', hold: 2 });

    await writeSyncedNotes();
    expect(await countInboxRows()).toBe(1);
    await film.shot(await shoot(), { caption: 'A sync client adds three notes: the pane misses them', hold: 2.5 });

    await openCommandPalette();
    await film.shot(await shoot(), { caption: 'Run File Explorer Reload: Reload file explorer', hold: 2 });

    await runReloadFromPalette();
    await expandExplorer();
    expect(await countInboxRows()).toBe(1 + SYNCED_NOTE_PATHS.length);
    await film.shot(await shoot(), { caption: 'The pane matches the disk again', hold: 3 });

    await deleteSyncedNotes();
    await reloadQuietly();
    expect(await countInboxRows()).toBe(1);
    await film.shot(await shoot(), { caption: 'The inbox holds one note', hold: 0.5 });

    const manifest = await film.finish();
    expect(manifest.frames).toHaveLength(5);
  }, TEST_TIMEOUT_IN_MILLISECONDS);
});

/**
 * Takes the focus out of the editor, so no caret blink differs between two frames of the same note.
 */
async function blurEditor(): Promise<void> {
  await evalInObsidian({
    callback() {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    },
    vaultPath: vaultPath()
  });
  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS);
}

/**
 * Removes every notice on screen, so a frame shows only the state it is about.
 */
async function clearNotices(): Promise<void> {
  await evalInObsidian({
    callback() {
      for (const noticeEl of document.querySelectorAll('.notice-container .notice')) {
        noticeEl.remove();
      }
    },
    vaultPath: vaultPath()
  });
  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS);
}

/**
 * Counts the note rows the File Explorer shows inside the inbox folder.
 *
 * @returns How many rows the pane draws there.
 */
async function countInboxRows(): Promise<number> {
  return await evalInObsidian({
    callback({ inboxFolder }) {
      return document.querySelectorAll(`.nav-file-title[data-path^="${CSS.escape(`${inboxFolder}/`)}"]`).length;
    },
    input: { inboxFolder: INBOX_FOLDER },
    vaultPath: vaultPath()
  });
}

/**
 * Deletes the synced notes from disk, behind Obsidian's back like their arrival.
 */
async function deleteSyncedNotes(): Promise<void> {
  await evalInObsidian({
    async callback({ app, notePaths, obsidianModule }) {
      const adapter = app.vault.adapter;
      if (!(adapter instanceof obsidianModule.FileSystemAdapter)) {
        throw new TypeError('The vault adapter is not a file system adapter.');
      }
      for (const notePath of notePaths) {
        await adapter.fsPromises.rm(adapter.getFullPath(notePath), { force: true });
      }
    },
    input: { notePaths: SYNCED_NOTE_PATHS },
    vaultPath: vaultPath()
  });
}

/**
 * Expands every folder of the File Explorer, so the inbox notes show as rows.
 */
async function expandExplorer(): Promise<void> {
  await evalInObsidian({
    async callback({ app }) {
      const fileExplorerView = app.workspace.getLeavesOfType('file-explorer')[0]?.view as FileExplorerView | undefined;
      for (const item of Object.values(fileExplorerView?.fileItems ?? {})) {
        if (item.collapsed === true) {
          await item.setCollapsed?.(false);
        }
      }
    },
    vaultPath: vaultPath()
  });
  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS);
}

/**
 * Opens the command palette and types the query that finds the plugin's command.
 */
async function openCommandPalette(): Promise<void> {
  await pollInObsidian({
    input: { query: COMMAND_PALETTE_QUERY },
    poll(): boolean {
      return document.querySelectorAll('.prompt .suggestion-item').length > 0;
    },
    start({ app, query }): void {
      app.commands.executeCommandById('command-palette:open');
      const input = document.querySelector('.prompt .prompt-input');
      if (!(input instanceof HTMLInputElement)) {
        throw new TypeError('The command palette did not open.');
      }
      input.value = query;
      input.dispatchEvent(new Event('input'));
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the command palette never listed the command',
    until: (hasSuggestions: boolean): boolean => hasSuggestions,
    vaultPath: vaultPath()
  });
  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS);
}

/**
 * Opens the note in a fresh tab in Live Preview and closes every other tab, so no tab carries a history whose
 * lit back arrow would differ between the first and the last frame.
 */
async function openNoteInFreshTab(): Promise<void> {
  await pollInObsidian({
    input: { notePath: NOTE_PATH },
    poll({ app, notePath }): boolean {
      return app.workspace.getActiveFile()?.path === notePath && Boolean(document.querySelector('.markdown-source-view .cm-content'));
    },
    async start({ app, notePath }): Promise<void> {
      const file = app.vault.getFileByPath(notePath);
      if (!file) {
        throw new Error(`The note is missing: ${notePath}`);
      }

      const previousLeaves = [...app.workspace.getLeavesOfType('markdown'), ...app.workspace.getLeavesOfType('empty')];
      const leaf = app.workspace.getLeaf('tab');
      await leaf.openFile(file, { active: true, state: { mode: 'source', source: false } });
      for (const previousLeaf of previousLeaves) {
        if (previousLeaf !== leaf) {
          previousLeaf.detach();
        }
      }
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: `the note never opened: ${NOTE_PATH}`,
    until: (isOpen: boolean): boolean => isOpen,
    vaultPath: vaultPath()
  });
  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS);
  await blurEditor();
}

/**
 * Runs the reload with no frame to show, waits for the inbox to list only its first note, and clears the
 * notice the reload raised.
 */
async function reloadQuietly(): Promise<void> {
  await pollInObsidian({
    input: { commandId: COMMAND_ID, notePaths: SYNCED_NOTE_PATHS },
    poll({ app, notePaths }): boolean {
      return notePaths.every((notePath) => !app.vault.getAbstractFileByPath(notePath));
    },
    start({ app, commandId }): void {
      if (!app.commands.executeCommandById(commandId)) {
        throw new Error('The reload command did not run.');
      }
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the reload never removed the deleted notes',
    until: (isRemoved: boolean): boolean => isRemoved,
    vaultPath: vaultPath()
  });
  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS);
  await clearNotices();
  await blurEditor();
}

/**
 * Picks the plugin's command in the open palette with a trusted Enter, and waits for the pane to list the
 * synced notes.
 */
async function runReloadFromPalette(): Promise<void> {
  await pollInObsidian({
    input: { notePaths: SYNCED_NOTE_PATHS },
    poll({ app, notePaths }): boolean {
      return !document.querySelector('.prompt') && notePaths.every((notePath) => Boolean(app.vault.getAbstractFileByPath(notePath)));
    },
    async start({ lib: { pressKey } }): Promise<void> {
      const input = document.querySelector('.prompt .prompt-input');
      if (input instanceof HTMLElement) {
        input.focus();
      }
      await pressKey({ key: 'Enter' });
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the reload never brought the synced notes into the vault',
    until: (isReloaded: boolean): boolean => isReloaded,
    vaultPath: vaultPath()
  });
  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS);
  await blurEditor();
}

async function shoot(): Promise<Uint8Array> {
  const bytes = await captureObsidianScreenshot({
    heightInPixels: HEIGHT_IN_PIXELS,
    vaultPath: vaultPath(),
    widthInPixels: WIDTH_IN_PIXELS
  });

  expect(readPngDimensions(bytes)).toStrictEqual({
    heightInPixels: HEIGHT_IN_PIXELS,
    widthInPixels: WIDTH_IN_PIXELS
  });

  return bytes;
}

function vaultPath(): string {
  return getTemporaryVault().path;
}

/**
 * Writes the synced notes straight to disk while the watcher is stopped, as a sync client the watcher missed
 * would, and waits long enough that a running watcher would have listed them.
 */
async function writeSyncedNotes(): Promise<void> {
  await evalInObsidian({
    async callback({ app, notePaths, obsidianModule }) {
      const adapter = app.vault.adapter;
      if (!(adapter instanceof obsidianModule.FileSystemAdapter)) {
        throw new TypeError('The vault adapter is not a file system adapter.');
      }
      for (const notePath of notePaths) {
        const title = notePath.split('/').pop()?.replace('.md', '') ?? notePath;
        await adapter.fsPromises.writeFile(adapter.getFullPath(notePath), `# ${title}\n`);
      }
    },
    input: { notePaths: SYNCED_NOTE_PATHS },
    vaultPath: vaultPath()
  });
  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS * 2);
}
