import { Fragment } from 'react';
import { SparkIcon } from '../icons';
import { cx } from '../utils';

export interface MarqueeProps {
  /** Words to loop; every second word is drawn as a glass gradient. */
  items: string[];
  size?: 'md' | 'lg';
  className?: string;
}

/**
 * The MEDUZA ✦ COCKTAILS ✦ … ticker. Purely decorative: the whole band is `aria-hidden`, so never put
 * information in it. The list is rendered twice and slides by half its width for a seamless loop.
 * Still under reduced motion.
 */
export function Marquee({ items, size = 'md', className }: MarqueeProps) {
  const run = (copy: number) =>
    items.map((word, i) => (
      <Fragment key={`${copy}-${i}`}>
        <span className={cx('mz-marquee__word', i % 2 === 1 && 'mz-marquee__word--outline')}>{word}</span>
        <SparkIcon className="mz-marquee__spark" size={size === 'lg' ? 20 : 14} />
      </Fragment>
    ));
  return (
    <div className={cx('mz-marquee', size === 'lg' && 'mz-marquee--lg', className)} aria-hidden="true">
      <div className="mz-marquee__track">
        {run(0)}
        {run(1)}
      </div>
    </div>
  );
}
