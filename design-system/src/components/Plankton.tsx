import type { CSSProperties } from 'react';
import { cx } from '../utils';

/** Fixed presets so server and client render the same specks (no Math.random, no hydration mismatch). */
const SPECKS: Array<{ left: number; size: number; dur: number; delay: number; light?: boolean }> = [
  { left: 8, size: 3, dur: 11, delay: -2 },
  { left: 19, size: 2, dur: 14, delay: -7 },
  { left: 31, size: 4, dur: 17, delay: -4 },
  { left: 47, size: 2, dur: 12, delay: -9, light: true },
  { left: 58, size: 3, dur: 15, delay: -1 },
  { left: 71, size: 2, dur: 10, delay: -5 },
  { left: 83, size: 3, dur: 16, delay: -11, light: true },
  { left: 93, size: 2, dur: 13, delay: -3 },
];

export interface PlanktonProps {
  /** Number of specks, clamped to 4–8. */
  count?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Decorative bioluminescent specks that rise and fade in the accent colour (follows data-mood).
 * Fills its positioned parent; hidden from assistive technology and never takes pointer events.
 * Set `--mz-plankton-rise` on it to tune how far the specks travel (default 520px).
 */
export function Plankton({ count = 8, className, style }: PlanktonProps) {
  const n = Math.min(8, Math.max(4, Math.round(count)));
  // Spread the chosen specks across the width instead of taking the first n.
  const picks = SPECKS.filter((_, i) => n === 8 || Math.floor((i * n) / 8) !== Math.floor(((i + 1) * n) / 8));
  return (
    <div className={cx('mz-plankton', className)} style={style} aria-hidden="true">
      {picks.slice(0, n).map((s) => (
        <span
          key={s.left}
          className={cx('mz-plankton__speck', s.light && 'mz-plankton__speck--light')}
          style={{
            left: `${s.left}%`,
            ['--_s' as string]: `${s.size}px`,
            ['--_d' as string]: `${s.dur}s`,
            ['--_delay' as string]: `${s.delay}s`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
