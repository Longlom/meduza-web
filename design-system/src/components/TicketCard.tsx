import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils';

export type TicketTone = 'accent' | 'lantern' | 'muted';

export interface TicketCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Optional image header (an <img> or a framework image), with any overlays. */
  media?: ReactNode;
  /** Border and glow: accent (live), lantern (changed), muted (closed). */
  tone?: TicketTone;
  /** Content above the perforation. */
  top: ReactNode;
  /** Content below the perforation. */
  bottom?: ReactNode;
  /** Element to render (default article). */
  as?: 'article' | 'section' | 'div' | 'aside';
}

/**
 * A ticket: rounded card, optional image header, a dashed perforation with round notches cut into
 * both sides, and slots above and below it. The notches are filled with `--mz-ticket-notch`
 * (default `var(--mz-bg)`); set it when the card sits on another background.
 */
export function TicketCard({ media, tone = 'accent', top, bottom, as: Tag = 'article', className, ...rest }: TicketCardProps) {
  return (
    <Tag className={cx('mz-ticket', `mz-ticket--${tone}`, className)} {...rest}>
      {media ? <div className="mz-ticket__media">{media}</div> : null}
      <div className="mz-ticket__top">{top}</div>
      {bottom ? (
        <>
          <div className="mz-ticket__tear" aria-hidden="true" />
          <div className="mz-ticket__bottom">{bottom}</div>
        </>
      ) : null}
    </Tag>
  );
}
