# Antigravity Selection Popup

Shows a compact **`Add to Chat  Ctrl+L`** popup when you select code with the mouse in VS Code, and triggers Google Antigravity's **Add Selection to Chat** (`antigravity.insertSnippet`) when clicked.

## Features

- **Auto Hover Popup:** Selecting code with the mouse opens a compact hover popup with **`Add to Chat  Ctrl+L`**.
- **One-Click Add to Chat:** Clicking the popup triggers `antigravity.insertSnippet` (`Ctrl+L`).
- **Configurable Modes:** Switch between `hover`, `codelens`, or `both` in VS Code Settings.

## Extension Settings

This extension contributes the following settings:

- `antigravitySelectionPopup.enabled`: Enable or disable the popup on code selection (default: `true`).
- `antigravitySelectionPopup.mode`: Display mode — `hover`, `codelens`, or `both` (default: `hover`).
- `antigravitySelectionPopup.mouseOnly`: Only auto-trigger the hover popup on mouse selection (default: `true`).
- `antigravitySelectionPopup.delayMs`: Delay in milliseconds after selection settles before showing the hover popup (default: `250`).

## Author

**Sazidul Alam** (`sazidul-alam`)
