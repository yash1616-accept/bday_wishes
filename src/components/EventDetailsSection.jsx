import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, CalendarPlus, ExternalLink } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { buildGoogleCalendarUrl, downloadICSInvite } from '../utils/calendar';
import { JungleSectionHeader } from './SafariArtwork';

export default function EventDetailsSection({ t, onToast }) {
  const handleDownloadICS = () => {
    downloadICSInvite();
    onToast(t.calendarToast);
  };

  return (
    <motion.section
      id="details"
      aria-labelledby="details-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="mt-11 sm:mt-14"
    >
      <JungleSectionHeader
        id="details-heading"
        title={t.detailsHeading}
        subtitle={t.detailsSub}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {/* Date Card */}
        <article className="editorial-card flex flex-col items-center justify-between rounded-2xl p-6 text-center">
          <div className="flex flex-col items-center">
            <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#F4C430]/70 bg-[#1E5631] text-[#F4C430] shadow-xs">
              <Calendar className="h-5 w-5" />
            </div>
            <h3 className="text-xs font-extrabold tracking-[0.16em] text-[#8B5A2B] uppercase">
              {t.dateLabel}
            </h3>
            <p className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#143D22]">
              {t.dateDisplay}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#5C4B3B]">
              {t.daySubtext}
            </p>
          </div>

          <div className="mt-5 flex w-full flex-col gap-2">
            <button
              type="button"
              onClick={handleDownloadICS}
              className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4C9A2A] px-4 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#3B7C20] active:scale-[0.99]"
            >
              <CalendarPlus className="h-4 w-4 shrink-0" />
              <span>{t.addCalendar}</span>
            </button>
            <a
              href={buildGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#8B5A2B]/25 bg-white/70 px-3 py-2 text-xs font-extrabold text-[#633D19] transition hover:bg-[#F4E6C4]/60"
            >
              <span>{t.googleCalendar}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </article>

        {/* Time Card */}
        <article className="editorial-card flex flex-col items-center justify-between rounded-2xl p-6 text-center">
          <div className="flex flex-col items-center">
            <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#F4C430]/70 bg-[#1E5631] text-[#F4C430] shadow-xs">
              <Clock className="h-5 w-5" />
            </div>
            <h3 className="text-xs font-extrabold tracking-[0.16em] text-[#8B5A2B] uppercase">
              {t.timeLabel}
            </h3>
            <p className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-[#143D22]">
              {t.timeDisplay}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#5C4B3B]">
              {t.timeSubtext}
            </p>
          </div>

          <div className="mt-5 flex min-h-[46px] w-full items-center justify-center rounded-xl border border-[#F4C430]/60 bg-[#FBE48B]/45 px-4 py-2 text-sm font-extrabold text-[#633D19]">
            {t.timeWarmPill}
          </div>
        </article>

        {/* Venue Card */}
        <article className="editorial-card flex flex-col items-center justify-between rounded-2xl p-6 text-center">
          <div className="flex flex-col items-center">
            <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#F4C430]/70 bg-[#1E5631] text-[#F4C430] shadow-xs">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="text-xs font-extrabold tracking-[0.16em] text-[#8B5A2B] uppercase">
              {t.venueLabel}
            </h3>
            <p className="mt-1.5 text-balance font-[family-name:var(--font-display)] text-lg leading-snug font-bold text-[#143D22] sm:text-xl">
              {t.venueDisplay}
            </p>
          </div>

          <a
            href={EVENT_CONFIG.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#8B5A2B] px-4 py-2.5 text-sm font-extrabold text-[#FFF8E7] shadow-xs transition hover:bg-[#633D19] active:scale-[0.99]"
          >
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{t.getDirections}</span>
          </a>
        </article>
      </div>
    </motion.section>
  );
}
