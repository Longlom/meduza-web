import { cx } from '../utils';
import { JellyGlyph } from './Jellyfish';

export interface GuestJelliesProps {
  /** Number of guests. */
  count: number;
  /** Glyphs shown before "+N" (default 10). */
  max?: number;
  /** Glyph size in px (default 24). */
  size?: number;
  className?: string;
}

/**
 * One jellyfish glyph per guest, up to `max`, then "+N". A newly added glyph fades and rises in.
 * Decorative: the number itself stays the announced value elsewhere.
 */
export function GuestJellies({ count, max = 10, size = 24, className }: GuestJelliesProps) {
  const n = Math.max(0, Math.floor(count));
  const shown = Math.min(n, max);
  const more = n - shown;
  return (
    <span className={cx('mz-guest-jellies', className)} aria-hidden="true">
      {Array.from({ length: shown }, (_, i) => (
        <JellyGlyph key={i} size={size} filled glow className="mz-guest-jellies__one" />
      ))}
      {more > 0 ? <span className="mz-guest-jellies__more">+{more}</span> : null}
    </span>
  );
}
