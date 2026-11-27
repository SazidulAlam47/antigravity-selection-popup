export type PopupMode = 'hover' | 'codelens' | 'both';

export interface RawPopupConfig {
  enabled?: unknown;
  mode?: unknown;
  autoShowHover?: unknown;
  mouseOnly?: unknown;
  delayMs?: unknown;
}

export interface PopupConfig {
  readonly enabled: boolean;
  readonly mode: PopupMode;
  readonly autoShowHover: boolean;
  readonly mouseOnly: boolean;
  readonly delayMs: number;
}

export interface HoverTriggerInput {
  readonly enabled: boolean;
  readonly mode: PopupMode;
  readonly autoShowHover: boolean;
  readonly mouseOnly: boolean;
  readonly isMouseSelection: boolean;
  readonly hasNonEmptySelection: boolean;
  readonly selectedText: string;
}

export interface PositionLike {
  readonly line: number;
  readonly character: number;
}

export interface SelectionLike {
  readonly start: PositionLike;
  readonly end: PositionLike;
}

const VALID_MODES: ReadonlySet<string> = new Set(['hover', 'codelens', 'both']);

/**
 * Normalizes extension configuration with safe defaults and clamped bounds.
 */
export function normalizeConfig(rawConfig: RawPopupConfig = {}): PopupConfig {
  const enabled = rawConfig.enabled !== false;
  const mode: PopupMode =
    typeof rawConfig.mode === 'string' && VALID_MODES.has(rawConfig.mode)
      ? (rawConfig.mode as PopupMode)
      : 'hover';
  const autoShowHover = rawConfig.autoShowHover === true;
  const mouseOnly = rawConfig.mouseOnly !== false;
  const rawDelay = Number(rawConfig.delayMs);
  const delayMs = Number.isFinite(rawDelay)
    ? Math.min(2000, Math.max(50, rawDelay))
    : 250;

  return { enabled, mode, autoShowHover, mouseOnly, delayMs };
}

/**
 * Checks whether a hover popup should be auto-triggered for a selection change.
 */
export function shouldTriggerHover({
  enabled,
  mode,
  autoShowHover,
  mouseOnly,
  isMouseSelection,
  hasNonEmptySelection,
  selectedText,
}: HoverTriggerInput): boolean {
  if (!enabled || !autoShowHover) return false;
  if (mode !== 'hover' && mode !== 'both') return false;
  if (!hasNonEmptySelection) return false;
  if (!selectedText || selectedText.trim().length === 0) return false;
  if (mouseOnly && !isMouseSelection) return false;
  return true;
}

/**
 * Checks whether a position lies within a selection range (inclusive).
 */
export function isPositionInSelection(
  selection: SelectionLike,
  position: PositionLike
): boolean {
  const { start, end } = selection;

  if (position.line < start.line || position.line > end.line) {
    return false;
  }
  if (position.line === start.line && position.character < start.character) {
    return false;
  }
  if (position.line === end.line && position.character > end.character) {
    return false;
  }
  return true;
}

/**
 * Builds the compact HTML-styled Markdown string for the Hover popup,
 * matching Antigravity's native crisp white + muted shortcut look.
 */
export function buildHoverMarkdown(): string {
  return '<a href="command:antigravitySelectionPopup.addToChat" title="Add Selection to Antigravity Chat (Ctrl+L)"><span style="color:#f3f4f6;"><b>Add to Chat</b></span>&nbsp;&nbsp;<span style="color:#8b949e;">Ctrl+L</span></a>';
}
