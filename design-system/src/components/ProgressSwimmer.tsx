import type { CSSProperties } from 'react';
import { cx } from '../utils';
import { JellyGlyph } from './Jellyfish';

export interface ProgressSwimmerProps {
  /** Progress from 0 to 1. */
  value: number;
  className?: string;
}

/**
 * A progress line with a jellyfish glyph riding at the current fraction, rotated to swim forward.
 * The fill and glyph glide to a new value (Drift easing). Decorative: keep the step count as text beside it.
 */
export function ProgressSwimmer({ value, className }: ProgressSwimmerProps) {
  const v = Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));
  return (
    <div className={cx('mz-swimmer', className)} style={{ ['--_v' as string]: v } as CSSProperties} aria-hidden="true">
      <span className="mz-swimmer__track" />
      <span className="mz-swimmer__fill" />
      <span className="mz-swimmer__glyph">
        <JellyGlyph size={22} filled glow />
      </span>
    </div>
  );
}
