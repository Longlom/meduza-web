import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { JellyGlyph, Jellyfish, Plankton, Sheen } from "@meduza/ui";
import { OpenStatus } from "@/components/OpenStatus";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/venue";

const WORDMARK = "MEDUZA";
const i = (n: number) => ({ ["--_i" as string]: n }) as CSSProperties;

/**
 * Tank photo with drifting jellyfish and plankton, the outlined MEDUZA surfacing letter by letter,
 * live status, headline, intro and the one filled "Book a table" button (glyph, breath and sheen).
 * Everything that moves is decorative and stops under reduced motion.
 */
export function HomeHero({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <header className="hm-hero">
      <Image
        className="hm-hero__img"
        src="/photos/tank.jpg"
        alt={t.home.heroAlt}
        width={1050}
        height={1400}
        sizes="100vw"
        quality={70}
        priority
        fetchPriority="high"
      />
      <div className="hm-hero__scrim" aria-hidden="true" />
      <div className="hm-hero__ambience" aria-hidden="true">
        <span className="hm-drift hm-drift--a"><Jellyfish size={120} /></span>
        <span className="hm-drift hm-drift--b"><Jellyfish size={64} speed={0.7} /></span>
        <span className="hm-drift hm-drift--c"><Jellyfish size={56} speed={0.85} /></span>
        <Plankton count={6} className="hm-hero__plankton" />
      </div>
      <div className="hm-wordmark" aria-hidden="true">
        {WORDMARK.split("").map((ch, n) => (
          <span key={n} style={i(n)}>{ch}</span>
        ))}
      </div>
      <Link href={`/${locale}`} className="hm-hero__logo" aria-label={t.brand}>
        <img src="/logo/logo-white-sm.png" width={192} height={135} alt="" />
      </Link>
      <div className="hm-hero__content">
        <div className="hm-hero__status hm-rise" style={i(0)}>
          <OpenStatus locale={locale} className="hm-badge" />
          <span className="hm-hero__place hm-phone-only">{t.home.city}</span>
          <span className="hm-hero__place hm-desktop-only">{t.home.footerTagline}</span>
        </div>
        <h1 className="hm-hero__title">
          {t.home.headlineLead.split(" ").map((w, n) => (
            <Fragment key={n}>
              <span className="hm-rise" style={i(n + 1)}>{w}</span>{" "}
            </Fragment>
          ))}
          <em className="mz-accent-serif hm-rise" style={i(t.home.headlineLead.split(" ").length + 1)}>
            {t.home.headlineAccent}
          </em>
        </h1>
        <p className="hm-hero__intro hm-rise" style={i(4)}>{t.home.intro}</p>
        <div className="hm-hero__ctas hm-rise" style={i(5)}>
          <Link className="mz-btn mz-btn--primary mz-btn--lg mz-btn--glow mz-sheen-host hm-cta" href={`/${locale}/book`}>
            <JellyGlyph size={22} />
            {t.home.book}
            <Sheen />
          </Link>
          <Link className="mz-btn mz-btn--secondary mz-btn--lg hm-desktop-only" href={`/${locale}/menu`}>
            {t.home.openMenu}
          </Link>
        </div>
      </div>
    </header>
  );
}
