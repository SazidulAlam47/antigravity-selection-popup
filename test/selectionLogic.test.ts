import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeConfig,
  shouldTriggerHover,
  isPositionInSelection,
  buildHoverMarkdown,
  type HoverTriggerInput,
  type SelectionLike,
} from '../src/selectionLogic.ts';

test('normalizeConfig applies defaults and clamps delayMs', () => {
  assert.deepEqual(normalizeConfig(), {
    enabled: true,
    mode: 'hover',
    autoShowHover: false,
    mouseOnly: true,
    delayMs: 250,
  });

  assert.deepEqual(
    normalizeConfig({
      enabled: false,
      mode: 'codelens',
      autoShowHover: true,
      mouseOnly: false,
      delayMs: 9999,
    }),
    {
      enabled: false,
      mode: 'codelens',
      autoShowHover: true,
      mouseOnly: false,
      delayMs: 2000,
    }
  );

  assert.deepEqual(normalizeConfig({ mode: 'invalid', delayMs: 10 }), {
    enabled: true,
    mode: 'hover',
    autoShowHover: false,
    mouseOnly: true,
    delayMs: 50,
  });
});

test('shouldTriggerHover respects enabled, autoShowHover, mode, mouseOnly, and non-empty text', () => {
  const base: HoverTriggerInput = {
    enabled: true,
    mode: 'hover',
    autoShowHover: true,
    mouseOnly: true,
    isMouseSelection: true,
    hasNonEmptySelection: true,
    selectedText: 'const x = 1;',
  };

  assert.equal(shouldTriggerHover(base), true);
  assert.equal(shouldTriggerHover({ ...base, autoShowHover: false }), false);
  assert.equal(shouldTriggerHover({ ...base, enabled: false }), false);
  assert.equal(shouldTriggerHover({ ...base, mode: 'codelens' }), false);
  assert.equal(shouldTriggerHover({ ...base, mode: 'both' }), true);
  assert.equal(shouldTriggerHover({ ...base, isMouseSelection: false }), false);
  assert.equal(
    shouldTriggerHover({ ...base, mouseOnly: false, isMouseSelection: false }),
    true
  );
  assert.equal(shouldTriggerHover({ ...base, hasNonEmptySelection: false }), false);
  assert.equal(shouldTriggerHover({ ...base, selectedText: '   \n\t  ' }), false);
});

test('isPositionInSelection checks single-line and multi-line boundaries', () => {
  const multiLine: SelectionLike = {
    start: { line: 2, character: 4 },
    end: { line: 4, character: 10 },
  };

  assert.equal(isPositionInSelection(multiLine, { line: 2, character: 4 }), true);
  assert.equal(isPositionInSelection(multiLine, { line: 3, character: 0 }), true);
  assert.equal(isPositionInSelection(multiLine, { line: 4, character: 10 }), true);
  assert.equal(isPositionInSelection(multiLine, { line: 2, character: 3 }), false);
  assert.equal(isPositionInSelection(multiLine, { line: 4, character: 11 }), false);
  assert.equal(isPositionInSelection(multiLine, { line: 1, character: 5 }), false);
  assert.equal(isPositionInSelection(multiLine, { line: 5, character: 0 }), false);
});

test('buildHoverMarkdown returns styled command link with Add to Chat and Ctrl+L', () => {
  const md = buildHoverMarkdown();
  assert.ok(md.includes('Add to Chat'));
  assert.ok(md.includes('Ctrl+L'));
  assert.ok(md.includes('command:antigravitySelectionPopup.addToChat'));
  assert.ok(md.includes('color:#f3f4f6'));
  assert.ok(md.includes('color:#8b949e'));
});
