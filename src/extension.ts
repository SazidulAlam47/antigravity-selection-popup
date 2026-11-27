import * as vscode from 'vscode';
import {
  PopupConfig,
  normalizeConfig,
  shouldTriggerHover,
  isPositionInSelection,
  buildHoverMarkdown,
} from './selectionLogic';

const TARGET_COMMAND = 'antigravity.insertSnippet';
const POPUP_COMMAND = 'antigravitySelectionPopup.addToChat';
const DOCUMENT_SELECTOR: vscode.DocumentSelector = [
  { scheme: 'file' },
  { scheme: 'untitled' },
];

/**
 * Reads and normalizes current extension settings.
 */
function getConfig(): PopupConfig {
  const cfg = vscode.workspace.getConfiguration('antigravitySelectionPopup');
  return normalizeConfig({
    enabled: cfg.get<boolean>('enabled'),
    mode: cfg.get<string>('mode'),
    autoShowHover: cfg.get<boolean>('autoShowHover'),
    mouseOnly: cfg.get<boolean>('mouseOnly'),
    delayMs: cfg.get<number>('delayMs'),
  });
}

/**
 * Activates the Antigravity Selection Popup extension.
 */
export function activate(context: vscode.ExtensionContext): void {
  let hoverTimer: ReturnType<typeof setTimeout> | undefined;
  const codeLensEmitter = new vscode.EventEmitter<void>();

  const clearTimer = (): void => {
    if (hoverTimer !== undefined) {
      clearTimeout(hoverTimer);
      hoverTimer = undefined;
    }
  };

  const addToChatCmd = vscode.commands.registerCommand(POPUP_COMMAND, async () => {
    try {
      await vscode.commands.executeCommand(TARGET_COMMAND);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      vscode.window.showWarningMessage(
        `Antigravity 'Add to Chat' command failed. Make sure the Google Antigravity extension is active. (${message})`
      );
    }
  });

  const hoverProvider = vscode.languages.registerHoverProvider(DOCUMENT_SELECTOR, {
    provideHover(document: vscode.TextDocument, position: vscode.Position) {
      const config = getConfig();
      if (!config.enabled || (config.mode !== 'hover' && config.mode !== 'both')) {
        return undefined;
      }

      const editor = vscode.window.activeTextEditor;
      if (!editor || editor.document !== document || editor.selection.isEmpty) {
        return undefined;
      }

      const selectedText = document.getText(editor.selection);
      if (!selectedText || selectedText.trim().length === 0) {
        return undefined;
      }

      if (!isPositionInSelection(editor.selection, position)) {
        return undefined;
      }

      const md = new vscode.MarkdownString(buildHoverMarkdown());
      md.isTrusted = true;
      md.supportHtml = true;
      md.supportThemeIcons = true;

      return new vscode.Hover(md, editor.selection);
    },
  });

  const codeLensProvider = vscode.languages.registerCodeLensProvider(DOCUMENT_SELECTOR, {
    onDidChangeCodeLenses: codeLensEmitter.event,
    provideCodeLenses(document: vscode.TextDocument) {
      const config = getConfig();
      if (!config.enabled || (config.mode !== 'codelens' && config.mode !== 'both')) {
        return [];
      }

      const editor = vscode.window.activeTextEditor;
      if (!editor || editor.document !== document || editor.selection.isEmpty) {
        return [];
      }

      const selectedText = document.getText(editor.selection);
      if (!selectedText || selectedText.trim().length === 0) {
        return [];
      }

      const startLine = editor.selection.start.line;
      const range = new vscode.Range(startLine, 0, startLine, 0);
      return [
        new vscode.CodeLens(range, {
          title: '$(comment) Add to Chat',
          tooltip: 'Add Selection to Antigravity Chat (Ctrl+L)',
          command: POPUP_COMMAND,
        }),
      ];
    },
  });

  const selectionListener = vscode.window.onDidChangeTextEditorSelection(
    (event: vscode.TextEditorSelectionChangeEvent) => {
      clearTimer();

      const config = getConfig();
      if (config.mode === 'codelens' || config.mode === 'both') {
        codeLensEmitter.fire();
      }

      const editor = event.textEditor;
      const selection = editor.selection;
      const isMouseSelection =
        event.kind === vscode.TextEditorSelectionChangeKind.Mouse;
      const selectedText = selection.isEmpty
        ? ''
        : editor.document.getText(selection);

      if (
        !shouldTriggerHover({
          enabled: config.enabled,
          mode: config.mode,
          autoShowHover: config.autoShowHover,
          mouseOnly: config.mouseOnly,
          isMouseSelection,
          hasNonEmptySelection: !selection.isEmpty,
          selectedText,
        })
      ) {
        return;
      }

      hoverTimer = setTimeout(() => {
        hoverTimer = undefined;
        const currentEditor = vscode.window.activeTextEditor;
        if (
          currentEditor &&
          currentEditor === editor &&
          !currentEditor.selection.isEmpty
        ) {
          vscode.commands.executeCommand('editor.action.showHover', {
            focus: 'noFocus',
          });
        }
      }, config.delayMs);
    }
  );

  // Cancel pending popup if the user starts typing, deleting, or pasting
  const docChangeListener = vscode.workspace.onDidChangeTextDocument(() => {
    clearTimer();
  });

  context.subscriptions.push(
    addToChatCmd,
    hoverProvider,
    codeLensProvider,
    selectionListener,
    docChangeListener,
    codeLensEmitter,
    { dispose: clearTimer }
  );
}

export function deactivate(): void {}
