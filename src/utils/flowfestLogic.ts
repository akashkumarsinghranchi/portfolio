/**
 * Pure domain logic for FlowFest 2025 interactive features:
 * - Stacked photo deck cycling / shuffle ordering
 * - Sunny eye-tracking clamped circular vector math
 * - FAQ accordion single-open toggle state
 * - Newsletter form validation
 */

export interface Vector2D {
  x: number;
  y: number;
}

export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Rotates the top card of a stacked deck to the back, preserving the rest of the order.
 */
export function cycleCardDeck<T>(items: readonly T[]): T[] {
  if (items.length <= 1) return [...items];
  return [...items.slice(1), items[0]];
}

/**
 * Determines flick direction based on drag displacement or alternating resting tilt.
 */
export function resolveFlickDirection(
  dragX: number | null,
  activeTiltDeg: number
): 'left' | 'right' {
  if (dragX !== null && dragX !== 0) {
    return dragX > 0 ? 'right' : 'left';
  }
  return activeTiltDeg > 0 ? 'right' : 'left';
}

/**
 * Classifies a horizontal card drag release against the snap-back threshold (10% width)
 * and full flick threshold (115% width).
 */
export function classifyCardDrag(
  dragX: number,
  cardWidth: number
): 'snap-back' | 'flick' | 'flick-skip-home' {
  const absX = Math.abs(dragX);
  const threshold = cardWidth * 0.1;
  const full = cardWidth * 1.15;
  if (absX <= threshold + 1e-6) return 'snap-back';
  if (absX <= full + 1e-6) return 'flick';
  return 'flick-skip-home';
}

/**
 * Computes Sunny's face offset percentage (clamped inside a circle of radius `maxOffsetPct`, default 66%)
 * pointing from the face's bounding center toward the pointer position.
 */
export function computeSunnyFaceOffset(
  pointer: Vector2D,
  faceRect: RectBounds,
  maxOffsetPct = 66
): Vector2D {
  const rx = faceRect.width / 2;
  const ry = faceRect.height / 2;
  if (rx <= 0 || ry <= 0) {
    return { x: 0, y: 0 };
  }
  const cx = faceRect.left + rx;
  const cy = faceRect.top + ry;

  let nx = (pointer.x - cx) / rx;
  let ny = (pointer.y - cy) / ry;

  const mag = Math.hypot(nx, ny);
  if (mag > 1) {
    nx /= mag;
    ny /= mag;
  }

  return {
    x: nx * maxOffsetPct,
    y: ny * maxOffsetPct,
  };
}

/**
 * Toggles an FAQ item index in single-open ("close siblings") accordion mode.
 */
export function toggleAccordionIndex(
  currentOpenIndex: number | null,
  clickedIndex: number,
  closeSiblings = true
): number | null {
  if (currentOpenIndex === clickedIndex) {
    return null;
  }
  return closeSiblings ? clickedIndex : clickedIndex;
}

export interface NewsletterValidationResult {
  valid: boolean;
  error: string | null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates the FlowFest newsletter signup fields without substituting fallback values.
 */
export function validateNewsletterForm(
  firstName: string,
  email: string
): NewsletterValidationResult {
  const trimmedName = firstName.trim();
  const trimmedEmail = email.trim();

  if (!trimmedName) {
    return { valid: false, error: 'Please enter your first name.' };
  }
  if (!trimmedEmail) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true, error: null };
}
