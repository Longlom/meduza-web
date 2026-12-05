import { JellyGlyph, Jellyfish } from "@meduza/ui";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/venue";

const yearInVietnam = () =>
  Number(new Intl.DateTimeFormat("en", { timeZone: "Asia/Ho_Chi_Minh", year: "numeric" }).format(new Date()));

/**
 * Signature footer at the end of Home (and, compact, of Visit): a glowing jellyfish, an outlined MEDUZA (both decorative) and the
 * tagline. Desktop adds the brand row, the VAT notes and the copyright.
 */
export function HomeFooter({ locale, tagline, compact = false }: { locale: Locale; tagline?: string; compact?: boolean }) {
  const d = getDict(locale);
  const t = d.home;
  // Compact (Visit): jellyfish, wordmark and tagline on every width, no brand row.
  const phoneOnly = compact ? "" : " hm-phone-only";
  return (
    <footer className={compact ? "hm-footer hm-footer--compact" : "hm-footer"}>
      <span className={`hm-footer__jelly${phoneOnly}`} aria-hidden="true">
        <Jellyfish size={56} />
      </span>
      <span className="hm-footer__word" aria-hidden="true">MEDUZA</span>
      <span className={`hm-footer__tagline${phoneOnly}`}>{tagline ?? t.footerTagline}</span>
      {compact ? null : (
      <div className="hm-footer__row hm-desktop-only">
        <span className="hm-footer__brand">
          <JellyGlyph size={22} filled glow />
          <span className="hm-footer__name">MEDUZA</span> · {t.footerBrand}
        </span>
        <span>{d.menu.vatFood} {d.menu.vatDrinks}</span>
        <span>{t.copyright(yearInVietnam())}</span>
      </div>
      )}
    </footer>
  );
}
