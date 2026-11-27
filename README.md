# Antigravity Selection Popup

Brings a sleek **`Add to Chat  Ctrl+L`** popup to VS Code when you select code with the mouse—triggering Google Antigravity's **Add Selection to Chat** (`antigravity.insertSnippet`) in a single click.

## Features

- **Auto Hover Popup:** Automatically displays a compact **`Add to Chat  Ctrl+L`** hover popup right after mouse selection settles.
- **Native-Inspired Styling:** Crisp white **`Add to Chat`** label with a subtle **`Ctrl+L`** shortcut hint.
- **One-Click Action:** Clicking the popup runs `antigravity.insertSnippet` (`Ctrl+L`) in the background.
- **Flexible Modes:** Switch between `hover`, `codelens`, or `both`, and customize `delayMs` or `mouseOnly` in VS Code Settings (`antigravitySelectionPopup.*`).

## Extension Settings

This extension contributes the following settings:

- `antigravitySelectionPopup.enabled`: Enable or disable the popup on code selection (default: `true`).
- `antigravitySelectionPopup.mode`: Display mode — `hover`, `codelens`, or `both` (default: `hover`).
- `antigravitySelectionPopup.mouseOnly`: Only auto-trigger the hover popup on mouse selection (default: `true`).
- `antigravitySelectionPopup.delayMs`: Delay in milliseconds after selection settles before showing the hover popup (default: `250`).

## Installation

### From VSIX (manual)
1. Download `antigravity-selection-popup-1.0.1.vsix` from the [Releases](../../releases) page.
2. In VS Code open the Extensions view (`Ctrl+Shift+X`) → **`...`** menu → **Install from VSIX...**, or run:
   ```bash
   code --install-extension antigravity-selection-popup-1.0.1.vsix
   ```
3. Reload VS Code when prompted (`Developer: Reload Window`).

---

## Bonus: Antigravity-style Quick Open (Optional CSS)

The [`css/custom-antigravity-ui.css`](css/custom-antigravity-ui.css) file in this repo makes VS Code's **Command Palette and Quick Open** (`Ctrl+P` / `Ctrl+Shift+P`) look and feel closer to the **Antigravity IDE**—larger, more readable font sizes, compact row heights, properly aligned icons, and a centered popup.

### How to apply it

**Step 1 — Install the Custom CSS and JS Loader extension**

Install [Custom CSS and JS Loader](https://marketplace.visualstudio.com/items?itemName=be5invis.vscode-custom-css) (`be5invis.vscode-custom-css`) from the VS Code Marketplace.

**Step 2 — Add the CSS import to your `settings.json`**

Open your VS Code `settings.json` (`Ctrl+Shift+P` → *Open User Settings (JSON)*) and add:

```json
"vscode_custom_css.imports": [
    "https://raw.githubusercontent.com/SazidulAlam47/antigravity-selection-popup/refs/heads/master/css/custom-antigravity-ui.css"
]
```

This loads the CSS directly from GitHub, so it stays up to date on any machine where you are signed in with Settings Sync.

**Step 3 — Enable the custom CSS**

1. Press `Ctrl+Shift+P` and run **`Enable Custom CSS and JS`**.
   > If you get a permission error, restart VS Code once as Administrator, run the command, then restart normally—you won't need admin again.
2. Click **Restart** in the notification that appears.

**Step 4 — Center the Quick Open box** *(one-time, per machine)*

Open `Ctrl+P`, grab the **top edge** of the box with your mouse, and drag it to the center of the screen. VS Code remembers the position permanently.

### Updating the CSS later

If the CSS is updated in this repo, reload it in VS Code with:

`Ctrl+Shift+P` → **`Reload Custom CSS and JS`** → **Restart**

### Reverting

To go back to VS Code's default appearance:

`Ctrl+Shift+P` → **`Disable Custom CSS and JS`** → **Restart**

---

## Author

**Sazidul Alam** (`sazidul-alam`)
