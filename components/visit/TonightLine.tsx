"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { JellyGlyph } from "@meduza/ui";
import { getDict } from "@/lib/i18n";
import { tonightProgress, type TonightProgress } from "@/lib/tonight";
import { OPEN_FROM, OPEN_TO, type Locale } from "@/lib/venue";

const MIDNIGHT = "00:00";

/**
 * Tonight's opening day as a line from 12:00 to 02:00 (Vietnam time), filled up to now with a jellyfish
 * glyph riding at the current time. The labels are spaced evenly, as in the design (not to scale). The clock is only read after mount, so server and first browser
 * render match; until then the line is empty.
 */
export function TonightLine({ locale }: { locale: Locale }) {
  const t = getDict(locale).visit;
  const [p, setP] = useState<TonightProgress | null>(null);

  useEffect(() => {
    setP(tonightProgress(new Date()));
    const id = setInterval(() => setP(tonightProgress(new Date())), 60_000);
    return () => clearInterval(id);
  }, []);

  const f = p?.fraction ?? 0;
  const now = p?.open ? p.clock : null;
  const style = { ["--_f" as string]: f } as CSSProperties;

  return (
    <div className="vs-tonight" role="img" aria-label={t.tonightAria(OPEN_FROM, OPEN_TO, now)} style={style}>
      <div className="vs-tonight__track">
        <span className="vs-tonight__fill" data-on={p ? "true" : undefined} />
        <span className="vs-tonight__glyph">
          <JellyGlyph size={22} filled glow />
        </span>
      </div>
      <div className="vs-tonight__labels" aria-hidden="true">
        <span>{OPEN_FROM}</span>
        {now ? <span className="vs-tonight__now">{now}</span> : null}
        <span>{MIDNIGHT}</span>
        <span>{OPEN_TO}</span>
      </div>
    </div>
  );
}
