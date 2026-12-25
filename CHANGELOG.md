# CHANGELOG

## 1.7.0

This release has 2 new features, 2 fixes and 4 documentation changes. 6 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- **commands:** add `Request a feature` and `Start a discussion`
- **settings:** link the update notice straight to the repository changelog

### Fixed

- **settings:** never save the defaults over settings that could not be read
- **notices:** keep plugin notices until read, close update notice on any button

### Documentation

- rewrite the plugin description
- migrate the README to the landing-page skeleton
- record the hero demo film of a reload
- build the documentation site from the demo vault

## 1.6.0

This release has 1 new feature, 1 fix and 5 documentation changes. 5 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- let the user hide the right-click menu commands, or show them outside their group

### Fixed

- float `@mnaoumov/typescript-dev-toolkit` to `^11.1.2`

### Documentation

- write a core command name as code
- add the missing comma to the Debugging section
- write the remaining command names as code
- write bare command names as code
- write command names as one code span

## 1.5.0

This release has 3 new features, 1 fix and 3 documentation changes. 3 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- add a reload button to the file explorer header
- show a notice that sums up what a reload changed
- refresh files whose content changed on disk (ported from SMB Rescan)

### Fixed

- follow folder symlinks and junctions when reloading with subfolders

### Documentation

- say `External Rename Handler` already keeps the pane up with a burst of outside changes
- refresh the See also comparison with the plugins found on 2026-11-20
- switch the README badge line to the plugin set

## 1.4.1

This release has 1 fix and 3 documentation changes. 2 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- **deps:** override glob to 14 to clear its cancellation advisory

### Documentation

- **changelog:** regroup the published release notes for readers
- make issue attachments optional and strongly encouraged
- link to the Obsidian resources page

## 1.4.0

This release has 1 new feature and 4 documentation changes. 5 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- add a Report a bug command

### Documentation

- **readme:** point bug reports at the Report a bug command
- add issue-filing instructions for AI agents
- **readme:** combine related resources and plugin comparisons
- add a Similar plugins section to the README

## 1.3.19

This release has 4 documentation changes. 5 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Documentation

- name `obsidian-lib` where comments said dev-utils
- shorten the debugging section
- **readme:** lead the Debugging section with `Advanced Debug Mode`
- mark plugin names as code

## 1.3.18

This release has 1 documentation change. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### Documentation

- mark plugin names as code in markdown and comments

## 1.3.17

This release has 5 fixes and 5 documentation changes. 15 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- **test:** merge the headless demo-vault toolkit install
- **deps:** restore the lockfile's missing resolved and integrity fields
- **deps:** float devalue to 5.9.4, clearing GHSA-9rgm-9g3h-6x36
- **deps:** move to `obsidian-integration-testing` 12 and `obsidian-dev-utils` 101
- **build:** wire build:compile to buildCompile and drop the duplicate leaf script

### Documentation

- drop the rule-id citations from the pin table
- **changelog:** name `obsidian-dev-utils` by its package name
- replace the private tracker references with what they pointed at
- say where the debug command is run
- name the unversioned demo-vault asset and the folder it unzips into

## 1.3.16

This release has 2 fixes and 1 documentation change. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### Fixed

- **deps:** move to `obsidian-integration-testing` 11 and `obsidian-dev-utils` 96.5.2
- **deps:** drop the brace-expansion file: override that breaks a clean install

### Documentation

- point plugin-directory links at community.obsidian.md

## 1.3.15

This release has 1 fix and 2 documentation changes. 5 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- override deepmerge-ts to clear GHSA-ggr8-5vv4-36mx

### Documentation

- **demo-vault:** unwrap the notes so Obsidian stops rendering a break per line
- **readme:** render the same in Obsidian's plugin page as on `GitHub`

## 1.3.14

This release has 2 documentation changes. 4 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Documentation

- **demo-vault:** give the demo vault its code buttons
- capture the community-store screenshot set

## 1.3.13

This release has 1 documentation change. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### Documentation

- make the demo vault the documentation, in the standard layout

## 1.3.12

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.3.11

This release has 1 documentation change. 4 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Documentation

- fix the demo vault download instructions

## 1.3.10

This release has maintenance changes only. 2 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

## 1.3.9

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.3.8

This release has 1 fix. 2 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- **demo-vault:** export invoke() from startup script; add Invocables folder

## 1.3.7

This release has 5 documentation changes. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### Documentation

- standardize demo-vault README
- drop per-plugin demo-vault setup notes (bootstrap covered by the `obsidian-dev-utils` harness)
- **demo-vault:** create the `File Explorer Reload` demo vault
- update
- migrate to AGENTS.md

## 1.3.6

This release has maintenance changes only. 8 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

## 1.3.5

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.3.4

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.3.3

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.3.2

This release has 1 fix. 2 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- manifest

## 1.3.1

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.3.0

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.2.39

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.2.38

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.2.37

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.2.36

This release has maintenance changes only. 3 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

## 1.2.35

This release has 1 fix. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### Fixed

- build

## 1.2.34

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.2.33

- Minor changes

## 1.2.32

- Minor changes

## 1.2.31

- Minor changes

## 1.2.30

- Minor changes

## 1.2.29

- Minor changes

## 1.2.28

- Minor changes

## 1.2.27

- Minor changes

## 1.2.26

- Minor changes

## 1.2.25

- Minor changes

## 1.2.24

- Minor changes

## 1.2.23

- Minor changes

## 1.2.22

- Minor changes

## 1.2.21

- Minor changes

## 1.2.20

- Minor changes

## 1.2.19

- Minor changes

## 1.2.18

- Minor changes

## 1.2.17

- Minor changes

## 1.2.16

This release has 1 other change.

### Other changes

- New template

## 1.2.15

- Minor changes

## 1.2.14

This release has 1 other change.

### Other changes

- Update template

## 1.2.13

- Minor changes

## 1.2.12

- Minor changes

## 1.2.11

- Minor changes

## 1.2.10

- Minor changes

## 1.2.9

- Minor changes

## 1.2.8

- Minor changes

## 1.2.7

This release has 1 other change.

### Other changes

- Avoid default exports

## 1.2.6

- Minor changes

## 1.2.5

- Minor changes

## 1.2.4

- Minor changes

## 1.2.3

- Minor changes

## 1.2.2

- Minor changes

## 1.2.1

- Minor changes

## 1.2.0

- Switch to Desktop-only mode as we don't have access to fs module in mobile.
- Fail function if invoked not for the folder.

## 1.1.0

- Add menu items
- Open API

## 1.0.1

- Minor refactoring

## 1.0.0

- Initial release
