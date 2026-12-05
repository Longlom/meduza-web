import type { CSSProperties } from 'react';
import { cx } from '../utils';

export interface SheenProps {
  /** Seconds between sweeps (default `--mz-motion-sheen-loop`, 4.5 s). */
  interval?: number;
  /** Seconds before the first sweep (default `--mz-motion-sheen-delay`, 2.4 s). */
  delay?: number;
  className?: string;
}

/**
 * A soft light band that sweeps across its parent on a loop — for the one primary CTA on a screen.
 * Put it inside a positioned control that clips (add `mz-sheen-host` to it). Decorative: `aria-hidden`,
 * never takes pointer events, and is not shown under reduced motion.
 */
export function Sheen({ interval, delay, className }: SheenProps) {
  const style = {
    ...(interval ? { ['--_loop' as string]: `${interval}s` } : null),
    ...(delay !== undefined ? { ['--_delay' as string]: `${delay}s` } : null),
  } as CSSProperties;
  return <span className={cx('mz-sheen', className)} style={style} aria-hidden="true" />;
}
