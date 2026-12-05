import "../../../visit.css";
import "../../../signature.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NavigationIcon, Plankton, Sheen } from "@meduza/ui";
import { HomeFooter } from "@/components/home/HomeFooter";
import { VenueAction } from "@/components/VenueAction";
import { VisitContacts } from "@/components/visit/VisitContacts";
import { VisitHours } from "@/components/visit/VisitHours";
import { VisitMap } from "@/components/visit/VisitMap";
import { getDict } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/venue";
import { VENUE } from "@/lib/venue-info";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return pageMetadata(locale, "/visit", `${t.nav.visit} — ${t.brand}`);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <main className="vs">
      <div className="vs-ambience" aria-hidden="true">
        <Plankton count={4} />
      </div>
      <VisitMap locale={locale} />
      <header className="vs-head vs-rise" style={{ ["--_i" as string]: 0 }}>
        <div className="vs-head__text">
          <span className="vs-eyebrow">{t.visit.eyebrow}</span>
          <h1 className="vs-title">
            {t.visit.titleLead} <em className="mz-accent-serif">{t.visit.titleAccent}</em>
          </h1>
          <address className="vs-address">{VENUE.addressFull.value}</address>
        </div>
        <div className="vs-actions vs-rise" style={{ ["--_i" as string]: 1 }}>
          <VenueAction kind="directions" className="mz-btn mz-btn--primary mz-btn--lg mz-btn--glow mz-sheen-host">
            <NavigationIcon size={18} aria-hidden="true" />
            {t.venue.directions}
            <Sheen />
          </VenueAction>
        </div>
      </header>
      <div className="vs-info">
        <VisitHours locale={locale} />
        <VisitContacts locale={locale} />
      </div>
      <div className="vs-sign">
        <HomeFooter locale={locale} tagline={t.visit.signoff} compact />
      </div>
    </main>
  );
}
