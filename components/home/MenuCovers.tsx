import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/venue";

const MENUS = [
  { id: "brunch", pages: 7, src: "/photos/cover-brunch.jpg" },
  { id: "cocktails", pages: 12, src: "/photos/cover-cocktails.jpg" },
  { id: "dinner", pages: 14, src: "/photos/cover-dinner.jpg" }
] as const;
const TOTAL_PAGES = MENUS.reduce((sum, m) => sum + m.pages, 0);

/**
 * "Our menus": the three printed covers fanned in a stack (Cocktails in front), each opening that menu
 * in the reader. DOM order stays Brunch, Cocktails, Dinner for reading and tab order.
 */
export function MenuCovers({ locale }: { locale: Locale }) {
  const t = getDict(locale).home;
  return (
    <section aria-labelledby="hm-menus" className="hm-section">
      <div className="hm-menus">
        <div className="hm-menus__intro">
          <span className="mz-eyebrow hm-menus__eyebrow hm-desktop-only">{t.menusEyebrow}</span>
          <div className="hm-menus__head">
            <h2 id="hm-menus" className="hm-h2">
              <span className="hm-phone-only">{t.menusTitle}</span>
              <span className="hm-desktop-only">{t.menusDesktopTitle}</span>
            </h2>
            <span className="hm-menus__note hm-phone-only">{t.pages(TOTAL_PAGES)}</span>
          </div>
          <p className="hm-menus__text hm-desktop-only">{t.menusDesktopText}</p>
          <Link className="mz-btn mz-btn--inverse mz-btn--lg hm-desktop-only" href={`/${locale}/menu`}>
            {t.openMenu}
          </Link>
        </div>
        <div className="hm-covers">
          {MENUS.map((m) => (
            <Link key={m.id} href={`/${locale}/menu/${m.id}`} className={`hm-cover hm-cover--${m.id}`}>
              <Image className="hm-cover__img" src={m.src} alt="" width={910} height={1287} sizes="(min-width: 900px) 230px, 140px" quality={70} />
              {/* Phone shows the name only (the page count stays in the link's name); desktop reads "Brunch · 7 pages". */}
              <span className="hm-cover__name">
                {t.menuNames[m.id]}
                <span className="hm-cover__pages"> · {t.pages(m.pages)}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
