import type {
  App as AppType,
  Command,
  PluginManifest,
  SettingDefinitionItem
} from 'obsidian';

import { PluginSettingsTabComponent } from '@mnaoumov/obsidian-lib/components/plugin-settings-tab-component';
import { castTo } from '@mnaoumov/typescript-lib/object-utils';
import { App } from 'obsidian-test-mocks/obsidian';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi
} from 'vitest';

import { FileExplorerReloadButtonComponent } from './file-explorer-reload-button-component.ts';
import { PluginSettingsTab } from './plugin-settings-tab.ts';
import { Plugin } from './plugin.ts';

const STRICT_PROXY_TARGET_SYMBOL = Symbol.for('strictProxyTarget');

// Registered by PluginBase itself, not by this plugin, so it is excluded from the assertion below.
const PLUGIN_BASE_OWNED_COMMAND_ID = 'unlock-active-note';

interface AppGlobal {
  // eslint-disable-next-line typescript-dev-toolkit/readonly-interface-members -- Test setup replaces the global app and teardown restores it.
  app: AppType;
}

interface LoadedFlagHolder {
  // eslint-disable-next-line typescript-dev-toolkit/readonly-interface-members -- The test sets the loaded flag before exercising plugin unload.
  loaded__: boolean;
}

interface OnClickHolder {
  readonly onClick: () => void;
}

const manifest = castTo<PluginManifest>({
  id: 'file-explorer-reload',
  name: 'File Explorer Reload',
  version: '1.0.0'
});

let app: AppType;
let appMock: App;
let savedGlobalApp: AppType;

describe('Plugin', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    appMock = App.createConfigured__();
    app = appMock.asOriginalType__();

    seedOnRawTarget(app.workspace, 'onLayoutReady', () => {
      // The command handlers are registered from onloadImpl, before layout-ready.
    });

    savedGlobalApp = castTo<AppGlobal>(window).app;
    castTo<AppGlobal>(window).app = app;
  });

  afterEach(() => {
    castTo<AppGlobal>(window).app = savedGlobalApp;
  });

  it('should register the community commands and the reload commands', async () => {
    const plugin = new Plugin(app, manifest);
    const addCommandSpy = vi.spyOn(plugin, 'addCommand');

    // PluginBase.onload is async; awaiting it runs onloadImpl and surfaces any rejection.
    await plugin.onload();

    const registeredCommandIds = addCommandSpy.mock.calls
      .map((call) => castTo<Command>(call[0]).id)
      .filter((id) => id !== PLUGIN_BASE_OWNED_COMMAND_ID);

    expect(registeredCommandIds).toStrictEqual([
      'report-bug',
      'request-feature',
      'start-discussion',
      'reload-file-explorer',
      'reload-folder',
      'reload-folder-with-subfolders',
      'open-demo-vault'
    ]);

    castTo<LoadedFlagHolder>(plugin).loaded__ = true;
    plugin.unload();
  });

  it('should run the Reload file explorer command when the header button is clicked', async () => {
    const executeCommandByIdMock = vi.fn<(commandId: string) => void>();
    seedOnRawTarget(app, 'commands', { executeCommandById: executeCommandByIdMock });
    const plugin = new Plugin(app, manifest);
    const addChildSpy = vi.spyOn(plugin, 'addChild');

    await plugin.onload();

    const buttonComponent = addChildSpy.mock.results
      .map((result) => castTo<unknown>(result.value))
      .find((child) => child instanceof FileExplorerReloadButtonComponent);
    castTo<OnClickHolder>(buttonComponent).onClick();

    expect(executeCommandByIdMock).toHaveBeenCalledWith('file-explorer-reload:reload-file-explorer');

    castTo<LoadedFlagHolder>(plugin).loaded__ = true;
    plugin.unload();
  });

  it('should add the command switches of the context-menu commands to the settings tab', async () => {
    const plugin = new Plugin(app, manifest);
    const addChildSpy = vi.spyOn(plugin, 'addChild');
    const addSettingTabSpy = vi.spyOn(plugin, 'addSettingTab');

    await plugin.onload();

    const settingsTabComponent = addChildSpy.mock.results
      .map((result) => castTo<unknown>(result.value))
      .find((child) => child instanceof PluginSettingsTabComponent);
    castTo<PluginSettingsTabComponent>(settingsTabComponent).load();
    const settingsTab = addSettingTabSpy.mock.calls
      .map((call) => call[0])
      .find((tab) => tab instanceof PluginSettingsTab);

    const names = collectSettingNames(castTo<PluginSettingsTab>(settingsTab).getSettingDefinitions());
    expect(names).toContain('Reload folder');
    expect(names).toContain('Reload folder with subfolders');

    castTo<LoadedFlagHolder>(plugin).loaded__ = true;
    plugin.unload();
  });
});

function collectSettingNames(items: readonly SettingDefinitionItem[]): string[] {
  return items.flatMap((item) => [
    ...('name' in item ? [item.name] : []),
    ...('items' in item ? collectSettingNames(castTo<SettingDefinitionItem[]>(item.items)) : [])
  ]);
}

function seedOnRawTarget(strictProxiedObject: object, key: string, value: unknown): void {
  const rawTarget = castTo<object | undefined>(Reflect.get(strictProxiedObject, STRICT_PROXY_TARGET_SYMBOL)) ?? strictProxiedObject;
  Reflect.set(rawTarget, key, value);
}
