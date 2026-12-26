# Pin Panel Height

A tiny VS Code extension that keeps the bottom panel as tall as possible without
maximizing it, so the editor tabs stay visible. Whenever a terminal changes size
or an editor tab changes, it shrinks the editor to its minimum height.

## Install

1. Download `pin-panel-height.vsix` from the
   [latest release](https://github.com/j4shu/pin-panel-height/releases/latest), then run:

   ```bash
   code --install-extension pin-panel-height.vsix --force
   ```

2. The extension uses the proposed `terminalDimensions` API, so allow it in
   `~/.vscode/argv.json`:

   ```json
   "enable-proposed-api": ["j4shu.pin-panel-height"]
   ```

3. Quit and reopen VS Code.

To update, repeat step 1 and reload VS Code. To build and install from source instead,
run `npm install`, then `./build.sh`.

To pause the pin, disable the extension.

## Limitations

- The panel is shorter while the Settings tab is active, because VS Code gives that
  tab a larger minimum height. It returns to full height when you leave the tab.
- While Problems, Output or another panel tab is showing, it reacts to editor tab
  changes but not to resizes.
- If the panel reopens with the terminal size unchanged, it stays at that height
  until the next resize or editor tab change.
- Terminals open as editor tabs also trigger it.
- With editors stacked vertically, the active one is squashed first, including on
  every editor tab change.
