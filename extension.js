const vscode = require("vscode");

const PREVIEW = "vscode.markdown.preview.editor";

function activeTab() {
  return vscode.window.tabGroups.activeTabGroup.activeTab;
}

function isRendered(tab) {
  return tab?.input instanceof vscode.TabInputCustom && tab.input.viewType === PREVIEW;
}

function isMarkdownFile(uri) {
  return uri?.scheme === "file" && uri.path.toLowerCase().endsWith(".md");
}

async function showRaw() {
  // Built-in command that replaces the editor within its existing tab.
  await vscode.commands.executeCommand("workbench.action.reopenTextEditor");
}

async function showRendered() {
  if (isRendered(activeTab())) return;

  // Cursor's own rich editor doesn't expose its file to extensions, so go through raw text first.
  if (!(activeTab()?.input instanceof vscode.TabInputText)) await showRaw();

  const input = activeTab()?.input;
  if (!(input instanceof vscode.TabInputText) || !isMarkdownFile(input.uri)) return;
  const { uri } = input;
  const { viewColumn } = vscode.window.tabGroups.activeTabGroup;

  // Save first so that closing the raw tab can't prompt or lose edits.
  const doc = vscode.workspace.textDocuments.find((d) => d.uri.toString() === uri.toString());
  if (doc?.isDirty && !(await doc.save())) return;

  await vscode.commands.executeCommand("vscode.openWith", uri, PREVIEW, viewColumn);

  // openWith adds a second tab, so close the raw one it replaces.
  const group = vscode.window.tabGroups.all.find((g) => g.viewColumn === viewColumn);
  if (!isRendered(group?.activeTab)) return;
  const leftovers = group.tabs.filter(
    (t) => t.input instanceof vscode.TabInputText && t.input.uri.toString() === uri.toString() && !t.isDirty
  );
  if (leftovers.length) await vscode.window.tabGroups.close(leftovers, true);
}

function toggle() {
  return isRendered(activeTab()) ? showRaw() : showRendered();
}

exports.activate = (context) => {
  context.subscriptions.push(
    vscode.commands.registerCommand("flipmark.showRaw", showRaw),
    vscode.commands.registerCommand("flipmark.showRendered", showRendered),
    vscode.commands.registerCommand("flipmark.toggle", toggle)
  );
};
