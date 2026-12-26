import * as vscode from "vscode";

const SETTLE_MS = 100;
// Each step shrinks the editor by 60px; VS Code stops at the editor's minimum height.
const SHRINK_STEPS = 20;

function pinPanel() {
  for (let i = 0; i < SHRINK_STEPS; i++) {
    void vscode.commands.executeCommand("workbench.action.decreaseViewHeight");
  }
}

export function activate(context: vscode.ExtensionContext) {
  let timer: NodeJS.Timeout | undefined;
  const schedulePin = () => {
    clearTimeout(timer);
    timer = setTimeout(pinPanel, SETTLE_MS);
  };

  context.subscriptions.push(
    vscode.window.onDidChangeTerminalDimensions(schedulePin),
    // Leaving a tab with a taller minimum height, such as Settings, doesn't resize the terminal.
    vscode.window.tabGroups.onDidChangeTabs(schedulePin),
  );

  // Terminals restored before activation may already have sent their size event.
  if (vscode.window.terminals.length > 0) {
    schedulePin();
  }
}
