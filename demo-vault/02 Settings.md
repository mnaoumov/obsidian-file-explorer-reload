# Settings

Every setting `File Explorer Reload` stores, listed by the **key it is written under in `data.json`** rather than by its display label — that is what you see when you open the file, hit a sync conflict, or read a support thread.

Find them in Obsidian under **Settings → Community plugins → `File Explorer Reload`**.

## General

- `shouldShowReloadButton`
  - on or off, shown in the settings tab as **Show reload button**. On by default: the header of the **File Explorer** has a button that runs the `File Explorer Reload: Reload file explorer` command. Off: the button is gone, and the command still runs from the Command Palette.

## Commands and menus

The last section of the settings tab governs the **Reload folder** and **Reload folder with subfolders** items of the folder right-click menu, shown in [01 Reload file explorer](<./01 Reload file explorer.md>). It is stored under `__obsidianLib.commandSwitches`:

- `hiddenCommandIds`
  - the commands taken out of the right-click menu. Empty by default. Turn a command's switch off, or click **Hide all**, to take items out; **Reset** brings them back.
- `shouldAddCommandsToSubmenu`
  - on or off. On by default: both items are in a submenu named after the plugin. Off: they are in the menu itself.
