import { forwardRef, useId } from 'react';
import type { ButtonHTMLAttributes, CSSProperties, SVGProps } from 'react';
import { cx } from '../utils';

/**
 * The Meduza jellyfish — one SVG source for the animated figure, the small brand glyph and the
 * page-turn button. Colour comes from `--mz-jelly`, which defaults to the current accent (so it
 * follows `data-mood`) and is overridden by `tone`. All motion lives in components.css and stops
 * under `prefers-reduced-motion: reduce`.
 */
export type JellyTone = 'glow' | 'lantern' | 'pearl';

const toneClass = (tone?: JellyTone) => (tone ? `mz-jelly--${tone}` : undefined);
const speedStyle = (speed?: number, style?: CSSProperties): CSSProperties | undefined =>
  speed && speed !== 1
    ? { ...style, ['--mz-jelly-speed' as string]: String(Math.max(0.1, speed)) }
    : style;

/** useId() gives ':r1:'; keep only characters that are safe inside url(#…). */
const useSvgId = (prefix: string) => `${prefix}${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

const BELL_D =
  'M9 22C9 12.6 15.7 6 24 6s15 6.6 15 16c0 1.6-1.3 2.4-2.8 1.8-1.9-.8-3.2.9-5 .3-1.7-.6-3-.9-4.6-.2-1.6.7-3.4.7-5 0-1.6-.7-2.9-.4-4.6.2-1.8.6-3.1-1.1-5-.3C10.3 24.4 9 23.6 9 22Z';

/** 48-unit body shared by Jellyfish and JellyfishButton. */
function JellyBody({ chevron }: { chevron?: boolean }) {
  const gid = useSvgId('mzjg');
  return (
    <>
      <defs>
        <radialGradient id={gid} cx="50%" cy="30%" r="70%">
          <stop offset="0" style={{ stopColor: 'var(--mz-jelly)', stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: 'var(--mz-jelly)', stopOpacity: 0.06 }} />
        </radialGradient>
      </defs>
      <g className="mz-jelly__tent" strokeWidth={1.3}>
        <path d="M15 26c-1.6 4 1.6 7 0 11s1.2 6 0 8" />
        <path d="M20.5 26.6c-1 4.6 1.6 8 .6 12.6" />
        <path d="M27.5 26.6c1 4.6-1.6 8-.6 12.6" />
        <path d="M33 26c1.6 4-1.6 7 0 11s-1.2 6 0 8" />
        <path d="M23 26.5c-.6 3.4 1.2 5.6 0 9" strokeWidth={2.4} opacity={0.7} />
        <path d="M25 26.5c.6 3.4-1.2 5.6 0 9" strokeWidth={2.4} opacity={0.7} />
      </g>
      <g className="mz-jelly__bell">
        <path d={BELL_D} fill={`url(#${gid})`} strokeWidth={1.5} />
        <path className="mz-jelly__hl" d="M14.5 18.5c1.2-4.6 4.8-7.6 9.5-7.6" strokeWidth={1.2} opacity={0.55} />
        {chevron ? <path className="mz-jelly__hl" d="M19.5 20.5 24 16l4.5 4.5" strokeWidth={2} /> : null}
      </g>
    </>
  );
}

interface JellyBaseProps extends Omit<SVGProps<SVGSVGElement>, 'children' | 'ref'> {
  /** Rendered width and height in px. */
  size?: number;
  /** Override the mood-following accent. */
  tone?: JellyTone;
  /** Animation speed multiplier (1 = the token pulse). Clamped to ≥ 0.1. */
  speed?: number;
  /** Rest in the neutral pose, without motion. */
  paused?: boolean;
  /** Makes the figure meaningful to screen readers; otherwise it is decorative (aria-hidden). */
  title?: string;
}

const a11y = (title?: string) => ({
  role: title ? 'img' : undefined,
  'aria-label': title,
  'aria-hidden': title ? undefined : true,
  focusable: 'false' as const,
});

export type JellyfishProps = JellyBaseProps;

/** The animated jellyfish: the bell pulses and the tentacles sway on one 2.8 s cycle. */
export function Jellyfish({ size = 96, tone, speed, paused, title, className, style, ...rest }: JellyfishProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx('mz-jelly', toneClass(tone), paused && 'mz-jelly--paused', className)}
      style={speedStyle(speed, style)}
      {...a11y(title)}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <JellyBody />
    </svg>
  );
}

export interface JellyGlyphProps extends JellyBaseProps {
  /** Tint the bell with a soft fill of the jellyfish colour. */
  filled?: boolean;
  /** Soft drop glow, as in the logo row. */
  glow?: boolean;
}

/** The 24 px brand glyph for the logo row, tab bar, CTAs and guest counter. Inherits currentColor unless toned. */
export function JellyGlyph({
  size = 24, tone, speed, paused, title, filled, glow, className, style, ...rest
}: JellyGlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx(
        'mz-jelly-glyph', toneClass(tone), filled && 'mz-jelly-glyph--filled', glow && 'mz-jelly-glyph--glow',
        paused && 'mz-jelly--paused', className,
      )}
      style={speedStyle(speed, style)}
      {...a11y(title)}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <g className="mz-jelly__bell">
        <path d="M4.5 11a7.5 7.5 0 0 1 15 0c0 .8-.7 1.2-1.4.9-1-.4-1.6.4-2.5.1-.9-.3-1.5-.4-2.3 0-.8.3-1.7.3-2.5 0-.8-.4-1.4-.3-2.3 0-.9.3-1.5-.5-2.5-.1-.7.3-1.5-.1-1.5-.9Z" />
      </g>
      <g className="mz-jelly__tent">
        <path d="M8 13c-.8 2 .8 3.5 0 5.5M12 13.3v6.5M16 13c.8 2-.8 3.5 0 5.5" />
      </g>
    </svg>
  );
}

export interface JellyfishButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  /** Accessible name, e.g. "Next page" (pass the localized string). */
  label: string;
  /** prev swims left, next swims right — always bell-first. */
  direction: 'prev' | 'next';
  /** md 64 px (phone reader), lg 84 px (desktop reader). */
  size?: 'md' | 'lg';
  tone?: JellyTone;
}

/** Page-turn button for the menu readers: a jellyfish in a halo with a chevron in its bell. */
export const JellyfishButton = forwardRef<HTMLButtonElement, JellyfishButtonProps>(function JellyfishButton(
  { label, direction, size = 'md', tone, className, type, ...rest }, ref,
) {
  return (
    <button
      ref={ref}
      type={type ?? 'button'}
      aria-label={label}
      className={cx('mz-jelly-btn', `mz-jelly-btn--${direction}`, size === 'lg' && 'mz-jelly-btn--lg', toneClass(tone), className)}
      {...rest}
    >
      <span className="mz-jelly-btn__halo" aria-hidden="true" />
      <span className="mz-jelly-btn__rot" aria-hidden="true">
        <span className="mz-jelly-btn__swim">
          <svg viewBox="0 0 48 48" fill="none" strokeLinecap="round" strokeLinejoin="round" focusable="false" className="mz-jelly">
            <JellyBody chevron />
          </svg>
        </span>
      </span>
    </button>
  );
});
