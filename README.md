# Flipmark

Flip a Markdown file between raw text and the full-width rendered preview, in the same tab. Made for Cursor; uses only standard VS Code APIs and the built-in Markdown preview.

- **Button:** the book / code icon at the top right of the editor
- **Shortcut:** `Cmd+Shift+V` (`Ctrl+Shift+V` on Windows and Linux)
- **Command Palette:** `Flipmark: Toggle Raw / Rendered`

Works on `.md` files on disk. Unsaved edits are saved when you flip from raw to rendered.

## Install

```sh
git clone https://github.com/tsheaff/flipmark.git
cd flipmark
npx @vscode/vsce package
cursor --install-extension flipmark-0.1.0.vsix
```

For VS Code, use `code` instead of `cursor`. Reload any open windows afterward.

## Recommended settings

Open Markdown rendered by default, and stop double-click from switching to raw:

```json
"workbench.editorAssociations": {
  "*.md": "vscode.markdown.preview.editor"
},
"markdown.preview.doubleClickToSwitchToEditor": false
```

If another extension also claims the shortcut, bind `flipmark.toggle` in your own `keybindings.json`, which takes priority.

## License

MIT
