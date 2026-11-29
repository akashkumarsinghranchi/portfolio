import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cycleCardDeck,
  resolveFlickDirection,
  classifyCardDrag,
  computeSunnyFaceOffset,
  toggleAccordionIndex,
  validateNewsletterForm,
} from './flowfestLogic';

test('cycleCardDeck moves first item to end without mutating original array', () => {
  const original = ['img1', 'img2', 'img3', 'img4'];
  const next = cycleCardDeck(original);
  assert.deepEqual(next, ['img2', 'img3', 'img4', 'img1']);
  assert.deepEqual(original, ['img1', 'img2', 'img3', 'img4']);
});

test('cycleCardDeck handles empty and single-item arrays safely', () => {
  assert.deepEqual(cycleCardDeck([]), []);
  assert.deepEqual(cycleCardDeck(['only']), ['only']);
});

test('resolveFlickDirection honors drag direction or falls back to tilt sign', () => {
  assert.equal(resolveFlickDirection(45, -3), 'right');
  assert.equal(resolveFlickDirection(-20, 3), 'left');
  assert.equal(resolveFlickDirection(null, 3), 'right');
  assert.equal(resolveFlickDirection(null, -3), 'left');
});

test('classifyCardDrag classifies snap-back, flick, and skip-home ranges accurately', () => {
  assert.equal(classifyCardDrag(30, 400), 'snap-back');
  assert.equal(classifyCardDrag(-40, 400), 'snap-back');
  assert.equal(classifyCardDrag(100, 400), 'flick');
  assert.equal(classifyCardDrag(-460, 400), 'flick');
  assert.equal(classifyCardDrag(500, 400), 'flick-skip-home');
});

test('computeSunnyFaceOffset clamps distant pointer onto a circle of radius 66', () => {
  const rect = { left: 100, top: 100, width: 20, height: 20 }; // center (110, 110)
  const rightFar = computeSunnyFaceOffset({ x: 500, y: 110 }, rect);
  assert.ok(Math.abs(rightFar.x - 66) < 0.001);
  assert.ok(Math.abs(rightFar.y) < 0.001);

  const diagFar = computeSunnyFaceOffset({ x: 510, y: 510 }, rect);
  const mag = Math.hypot(diagFar.x, diagFar.y);
  assert.ok(Math.abs(mag - 66) < 0.001);

  const center = computeSunnyFaceOffset({ x: 110, y: 110 }, rect);
  assert.deepEqual(center, { x: 0, y: 0 });
});

test('toggleAccordionIndex opens clicked item, switches siblings, and closes active item', () => {
  assert.equal(toggleAccordionIndex(null, 0), 0);
  assert.equal(toggleAccordionIndex(0, 2), 2);
  assert.equal(toggleAccordionIndex(2, 2), null);
});

test('validateNewsletterForm rejects missing or invalid fields and accepts valid input', () => {
  assert.equal(validateNewsletterForm('', 'hi@flowfest.co.uk').valid, false);
  assert.equal(validateNewsletterForm('Isabel', '').valid, false);
  assert.equal(validateNewsletterForm('Isabel', 'not-an-email').valid, false);
  assert.deepEqual(validateNewsletterForm('Isabel', 'isabel@designsie.co.uk'), {
    valid: true,
    error: null,
  });
});
