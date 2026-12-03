import { registerDemoVaultCoverageSuite } from '@mnaoumov/obsidian-dev-toolkit/demo-vault-coverage';
import { getRootFolder } from '@mnaoumov/typescript-dev-toolkit/root';
import process from 'node:process';

// Keeps the in-repo `demo-vault/` honest WITHOUT launching Obsidian. It enforces the authoring convention
// every vault owes its readers: an `# H1` and a prose opener on every note, Markdown links rather than
// wikilinks (which do not render on GitHub), no `[Docs]` line, and every note reachable from `00 Start.md`.
//
// The reflection spec also fails the suite when a setting is documented nowhere in the vault, or when a note
// names one that no longer exists. The plugin's runtime behavior is covered by the other tests.
registerDemoVaultCoverageSuite({
  configInterfaces: [{ interfaceName: 'PluginSettings', sourcePath: 'src/plugin-settings.ts' }],
  rootFolder: getRootFolder() ?? process.cwd()
});
