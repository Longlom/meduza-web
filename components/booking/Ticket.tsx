"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Button,
  CalendarIcon,
  CheckIcon,
  EditIcon,
  GuestJellies,
  Jellyfish,
  LocationIcon,
  MessageIcon,
  Plankton,
  TicketCard
} from "@meduza/ui";
import { takeJustSent } from "@/lib/just-sent";
import { VenueAction } from "@/components/VenueAction";
import { buildIcs, downloadIcs } from "@/lib/calendar";
import { telegramAvailable } from "@/lib/venue-info";
import { formatDayShort, formatVenueTime } from "@/lib/format";
import { getDict } from "@/lib/i18n";
import { timeUntil } from "@/lib/until";
import {
  getBooking,
  hasPassed,
  markCancelled,
  useMyBookings,
  type MyBooking
} from "@/lib/my-bookings";
import type { Locale } from "@/lib/venue";
import type { ErrorCode } from "@/lib/validation";

/** Buttons hidden for now. The change flow (/book?change=…), the inline cancel confirm and /api/booking/cancel still work; set a flag to true to bring its button back. */
const SHOW_CHANGE = false;
const SHOW_CANCEL = false;
const SHOW_ANOTHER = false;

type Step = { key: string; label: string; sub: string; time: string; done: boolean; href?: string };

/** The ticket page body. It reads the record from this device, so it is a client component. */
export function Ticket({ locale, reference }: { locale: Locale; reference: string }) {
  const t = getDict(locale).ticket;
  const bookings = useMyBookings();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  // null on the server and while hydrating: show a quiet placeholder, never "not found" by mistake.
  if (bookings === null) {
    return (
      <main className="tk">
        <h1 className="tk-title">{t.title}</h1>
        <div className="tk-skel" aria-busy="true" aria-label={t.loading} />
      </main>
    );
  }

  const booking = getBooking(bookings, reference);
  if (!booking) return <Unknown locale={locale} />;
  return <TicketBody locale={locale} booking={booking} now={now} />;
}

function Unknown({ locale }: { locale: Locale }) {
  const t = getDict(locale).ticket;
  return (
    <main className="tk tk--unknown">
      <h1 className="tk-title">{t.unknownTitle}</h1>
      <p className="mz-body mz-secondary">{t.unknownText}</p>
      <div className="tk-unknown__actions">
        <Button variant="inverse" size="lg" href={`/${locale}/book`}>
          {t.newBooking}
        </Button>
        {telegramAvailable() ? (
          <VenueAction kind="telegram" className="mz-btn mz-btn--secondary mz-btn--lg">
            {t.messageUs}
          </VenueAction>
        ) : null}
      </div>
    </main>
  );
}

function TicketBody({ locale, booking, now }: { locale: Locale; booking: MyBooking; now: Date | null }) {
  const dict = getDict(locale);
  const t = dict.ticket;
  const [askCancel, setAskCancel] = useState(false);
  // The one-time "Request sent" arrival, right after this tab sent the request.
  const [arrival, setArrival] = useState(false);
  useEffect(() => {
    if (takeJustSent(booking.reference)) setArrival(true);
  }, [booking.reference]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<ErrorCode | "network" | null>(null);
  const [cancelledNote, setCancelledNote] = useState(false);

  const pending = booking.status === "pending";
  // Change and Cancel only before the booked time. Until the clock is known we assume it has not passed.
  const open = pending && !(now && hasPassed(booking, now));

  const label =
    booking.status === "pending" ? t.statusPending : booking.status === "cancelled" ? t.statusCancelled : t.statusChanged;
  // Pending needs no note: the booking is simply shown. Cancelled and changed say what happened.
  const note = booking.status === "cancelled" ? t.cancelledNote : booking.status === "changed" ? t.changedNote : "";

  const steps: Step[] = [
    { key: "sent", label: t.sent, sub: "", time: formatVenueTime(booking.sentAt), done: true }
  ];
  if (booking.status === "pending") {
    steps.push(
      {
        key: "arrive",
        label: t.arrive,
        sub: `${formatDayShort(booking.date, locale)} · ${booking.time}`,
        time: "",
        done: false
      }
    );
  } else if (booking.status === "cancelled") {
    steps.push({
      key: "cancel",
      label: t.cancelRequested,
      sub: t.cancelRequestedSub,
      time: booking.closedAt ? formatVenueTime(booking.closedAt) : "",
      done: true
    });
  } else {
    steps.push({
      key: "change",
      label: t.changeRequested,
      sub: t.changeRequestedSub,
      time: booking.closedAt ? formatVenueTime(booking.closedAt) : "",
      done: true,
      href: booking.replacedBy ? `/${locale}/booking/${booking.replacedBy}` : undefined
    });
  }

  function addToCalendar() {
    downloadIcs(
      `meduza-${booking.reference}.ics`,
      buildIcs({
        reference: booking.reference,
        date: booking.date,
        time: booking.time,
        guests: booking.guests,
        title: dict.book.calendarTitle,
        note: dict.book.calendarNote
      })
    );
  }

  async function confirmCancel() {
    if (sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/booking/cancel", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          reference: booking.reference,
          date: booking.date,
          time: booking.time,
          name: booking.name,
          phone: booking.phone,
          locale,
          website: ""
        })
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: ErrorCode };
      if (res.ok && data.ok) {
        markCancelled(booking.reference);
        setCancelledNote(true);
        setAskCancel(false);
      } else {
        setError(data.error ?? "server");
      }
    } catch {
      setError("network");
    } finally {
      setSending(false);
    }
  }

  const tone = booking.status === "pending" ? "accent" : booking.status === "changed" ? "lantern" : "muted";
  const when = `${formatDayShort(booking.date, locale)} · ${booking.time}`;
  // "tomorrow, in 26 h 30 min" for a pending booking still ahead; shown once the clock is known.
  const until = pending && now ? timeUntil(booking.date, booking.time, now) : null;

  return (
    <main className="tk" data-arrival={arrival || undefined}>
      <div className="tk-ambience" aria-hidden="true">
        <Plankton count={4} />
      </div>

      {arrival ? (
        <header className="tk-arrival">
          <div className="tk-arrival__stage" aria-hidden="true">
            <span className="tk-arrival__ring" />
            <span className="tk-arrival__ring tk-arrival__ring--late" />
            <span className="tk-arrival__surface">
              <span className="tk-arrival__bob">
                <Jellyfish size={110} />
              </span>
            </span>
          </div>
          <span className="tk-eyebrow tk-arrival__up">{t.eyebrow}</span>
          <h1 className="tk-title tk-arrival__up">
            {t.sentLead} <em className="mz-accent-serif">{t.sentAccent}</em>
          </h1>
          <p className="tk-arrival__line tk-arrival__up">{t.sentLine}</p>
        </header>
      ) : (
        <header className="tk-head">
          <span className="tk-eyebrow">{t.eyebrow}</span>
          <h1 className="tk-title">
            {t.titleLead} <em className="mz-accent-serif">{t.titleAccent}</em>
          </h1>
        </header>
      )}

      <div className="tk-layout">
        <TicketCard
          className="tk-ticket"
          data-status={booking.status}
          tone={tone}
          media={
            <div className="tk-ticket__photo">
              <Image
                src="/photos/lounge.jpg"
                alt={t.photoAlt}
                width={1050}
                height={1400}
                sizes="(min-width: 900px) 520px, 100vw"
                quality={70}
                priority
                className="tk-ticket__img"
              />
              <div className="tk-ticket__fade" aria-hidden="true" />
              {booking.status !== "cancelled" ? (
                <span className="tk-ticket__jelly" aria-hidden="true">
                  <Jellyfish size={46} />
                </span>
              ) : null}
              <span className="tk-badge" role="status">
                <span className="tk-badge__dot" aria-hidden="true" />
                {label}
              </span>
            </div>
          }
          top={
            <div className="tk-ticket__when">
              <span className="tk-ticket__date">{when}</span>
              <span className="tk-ticket__guests">
                <GuestJellies count={booking.guests} max={6} size={18} />
                <span>
                  {t.guests(booking.guests)}
                  {until ? ` · ${t.until(until)}` : null}
                </span>
              </span>
            </div>
          }
          bottom={
            <>
              <div className="tk-ticket__ref">
                <span>{t.reference}</span>
                <span className="tk-ticket__refvalue">{booking.reference}</span>
              </div>
              {note ? <p className="tk-ticket__note">{note}</p> : null}
              {cancelledNote ? (
                <p className="tk-ticket__note tk-ticket__note--ok" role="status">
                  {t.cancelSent}
                </p>
              ) : null}
            </>
          }
        />

        <div className="tk-side">
          <ol className="tk-timeline" aria-label={t.timelineLabel}>
            {steps.map((s, i) => (
              <li key={s.key} className="tk-step" data-done={s.done} data-waiting={!s.done && pending ? true : undefined}>
                <span className="tk-step__rail" aria-hidden="true">
                  <span className="tk-step__dot">{s.done ? <CheckIcon size={12} /> : null}</span>
                  {i < steps.length - 1 ? <span className="tk-step__line" /> : null}
                </span>
                <span className="tk-step__text">
                  <span className="tk-step__label">{s.label}</span>
                  {s.href || s.sub ? (
                    <span className="tk-step__sub">{s.href ? <Link href={s.href}>{t.viewNew}</Link> : s.sub}</span>
                  ) : null}
                </span>
                <span className="tk-step__time">{s.time}</span>
              </li>
            ))}
          </ol>

          <div className="tk-actions" role="group" aria-label={t.actionsLabel}>
            {pending ? (
              <>
                <VenueAction kind="directions" className="tk-tile">
                  <LocationIcon size={20} aria-hidden="true" />
                  <span>{t.directions}</span>
                </VenueAction>
                {telegramAvailable() ? (
                  <VenueAction kind="telegram" className="tk-tile">
                    <MessageIcon size={20} aria-hidden="true" />
                    <span>{t.messageUs}</span>
                  </VenueAction>
                ) : null}
                <button type="button" className="tk-tile" onClick={addToCalendar}>
                  <CalendarIcon size={20} aria-hidden="true" />
                  <span>{t.addToCalendar}</span>
                </button>
                {SHOW_CHANGE && open ? (
                  <Link className="tk-tile" href={`/${locale}/book?change=${booking.reference}`}>
                    <EditIcon size={20} aria-hidden="true" />
                    <span>{t.change}</span>
                  </Link>
                ) : null}
              </>
            ) : (
              <>
                <Button variant="inverse" size="lg" href={`/${locale}/book`}>
                  {t.newBooking}
                </Button>
                {telegramAvailable() ? (
                  <VenueAction kind="telegram" className="tk-tile">
                    <MessageIcon size={20} aria-hidden="true" />
                    <span>{t.messageUs}</span>
                  </VenueAction>
                ) : null}
              </>
            )}
          </div>

          {SHOW_CANCEL && open ? (
            askCancel ? (
              <div className="tk-confirm" role="group" aria-label={t.cancelTitle}>
                <p className="tk-confirm__ask">{t.cancelAsk(booking.reference)}</p>
                {error ? (
                  <p className="bk-alert" role="alert">
                    {dict.errors[error]}
                  </p>
                ) : null}
                <div className="tk-confirm__buttons">
                  <button
                    type="button"
                    className="mz-btn mz-btn--secondary tk-confirm__keep"
                    onClick={() => setAskCancel(false)}
                    disabled={sending}
                  >
                    {t.keepIt}
                  </button>
                  <button type="button" className="mz-btn tk-confirm__yes" onClick={confirmCancel} disabled={sending}>
                    {sending ? t.cancelling : error ? t.tryAgain : t.yesCancel}
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" className="tk-cancel" onClick={() => setAskCancel(true)}>
                {t.cancel}
              </button>
            )
          ) : null}
          {SHOW_ANOTHER && pending ? (
            <Link className="tk-another" href={`/${locale}/book`}>
              {t.another}
            </Link>
          ) : null}
        </div>
      </div>
    </main>
  );
}
