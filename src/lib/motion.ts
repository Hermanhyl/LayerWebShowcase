/**
 * Shared easing tuples typed as 4-number bezier so Framer Motion's
 * Easing type narrows cleanly under `tsc -b` (production build).
 *
 * Without the explicit tuple type, inline `[0.22, 0.61, 0.36, 1]`
 * widens to `number[]`, which is not assignable to Easing.
 */
export type Bezier = [number, number, number, number]

export const easeQuiet: Bezier = [0.22, 0.61, 0.36, 1]
export const easeRestrain: Bezier = [0.4, 0, 0.2, 1]
