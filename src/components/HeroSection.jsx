import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Film } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { CrownBadgeIcon, PawPrintIcon } from './SafariArtwork';

function useCountdown(targetIso) {
  const targetMs = new Date(targetIso).getTime();

  const compute = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
    }
    const totalSec = Math.floor(diff / 1000);
    return {
      days: Math.floor(totalSec / 86400),
      hours: Math.floor((totalSec % 86400) / 3600),
      minutes: Math.floor((totalSec % 3600) / 60),
      seconds: totalSec % 60,
      isLive: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(compute);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(compute()), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  return timeLeft;
}

const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

export default function HeroSection({ t }) {
  const [mediaMode, setMediaMode] = useState('photo');
  const [videoErrored, setVideoErrored] = useState(false);

  const countdown = useCountdown(EVENT_CONFIG.dateISO);

  const units = [
    { label: t.units.days, value: pad(countdown.days) },
    { label: t.units.hours, value: pad(countdown.hours) },
    { label: t.units.minutes, value: pad(countdown.minutes) },
    { label: t.units.seconds, value: pad(countdown.seconds) },
  ];

  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="relative"
    >
      <div className="invite-plaque relative overflow-hidden rounded-[28px] px-4 pt-7 pb-6 text-center sm:rounded-[34px] sm:px-10 sm:pt-10 sm:pb-9">
        {/* Corner Monstera Leaves & Brass Rivets */}
        <svg
          className="pointer-events-none absolute -top-2 -left-2 h-16 w-16 opacity-90 sm:h-24 sm:w-24"
          viewBox="0 0 90 90"
          aria-hidden="true"
        >
          <path d="M4,80 C12,38 38,14 82,8 C66,34 40,60 4,80 Z" fill="#4C9A2A" />
          <path d="M18,86 C34,54 58,36 88,32 C72,56 48,74 18,86 Z" fill="#1E5631" />
        </svg>
        <svg
          className="pointer-events-none absolute -top-2 -right-2 h-16 w-16 opacity-90 sm:h-24 sm:w-24"
          viewBox="0 0 90 90"
          aria-hidden="true"
        >
          <path d="M86,80 C78,38 52,14 8,8 C24,34 50,60 86,80 Z" fill="#4C9A2A" />
          <path d="M72,86 C56,54 32,36 2,32 C18,56 42,74 72,86 Z" fill="#1E5631" />
        </svg>
        <span className="absolute top-3 left-3 h-2.5 w-2.5 rounded-full border border-[#633D19] bg-[#F4C430]" />
        <span className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full border border-[#633D19] bg-[#F4C430]" />
        <span className="absolute bottom-3 left-3 h-2.5 w-2.5 rounded-full border border-[#633D19] bg-[#F4C430]" />
        <span className="absolute bottom-3 right-3 h-2.5 w-2.5 rounded-full border border-[#633D19] bg-[#F4C430]" />

        {/* Ornamental Crest Divider + "1st Birthday" Crown Badge */}
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="hidden h-px w-12 bg-gradient-to-r from-transparent to-[#8B5A2B]/50 sm:block" />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F4C430] bg-[#1E5631] px-4 py-1.5 text-sm font-semibold text-[#FFF8E7] shadow-sm sm:px-5 sm:py-2 sm:text-base">
            <CrownBadgeIcon className="h-5 w-5" />
            <span className="font-[family-name:var(--font-display)] tracking-wide">
              <strong className="text-lg text-[#F4C430]">{t.badgeNumber}</strong>{' '}
              {t.badgeText}
            </span>
          </div>
          <span className="hidden h-px w-12 bg-gradient-to-l from-transparent to-[#8B5A2B]/50 sm:block" />
        </div>

        {/* Exact Invitation Title */}
        <h1 className="mx-auto max-w-2xl text-balance text-[1.06rem] leading-relaxed font-semibold text-[#1E5631] sm:text-[1.35rem]">
          {t.heroTitle}
        </h1>

        {/* Celebrant Name */}
        <div className="mt-2 mb-5 flex items-center justify-center gap-2.5 sm:gap-4">
          <PawPrintIcon className="h-6 w-6 -rotate-12 sm:h-8 sm:w-8" />
          <span
            className="font-[family-name:var(--font-display)] text-[2.9rem] leading-none font-bold tracking-wide text-[#633D19] sm:text-[4.2rem]"
            style={{
              textShadow: '0 2px 0 #FBE48B, 0 8px 18px rgba(99, 61, 25, 0.14)',
            }}
          >
            {t.celebrantName}
          </span>
          <PawPrintIcon className="h-6 w-6 rotate-12 sm:h-8 sm:w-8" />
        </div>

        {/* Framed Portrait Invitation Card / Video Invite */}
        <div className="mx-auto max-w-sm sm:max-w-md">
          <div className="relative overflow-hidden rounded-2xl border-2 border-[#8B5A2B]/40 bg-[#143D22] p-1.5 shadow-xl sm:rounded-3xl sm:p-2">
            <div
              className={`relative w-full overflow-hidden rounded-xl sm:rounded-2xl ${
                mediaMode === 'photo' ? 'aspect-[3/4]' : 'aspect-video'
              }`}
            >
              {mediaMode === 'photo' ? (
                <picture>
                  <source srcSet="/hero-invite.webp" type="image/webp" />
                  <img
                    src={EVENT_CONFIG.heroPhotoSrc}
                    alt="Shivansh 1st Birthday Jungle Safari Invitation"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                </picture>
              ) : (
                <>
                  {!videoErrored ? (
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={EVENT_CONFIG.heroPhotoSrc}
                      onError={() => setVideoErrored(true)}
                      className="h-full w-full object-cover"
                    >
                      <source
                        src={EVENT_CONFIG.heroVideoSrc}
                        type="video/mp4"
                        onError={() => setVideoErrored(true)}
                      />
                    </video>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1E5631] to-[#143D22] p-6 text-center text-[#FFF8E7]">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#F4C430]/50 bg-[#F4C430]/15 text-[#F4C430]">
                        <Film className="h-6 w-6" />
                      </div>
                      <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F4C430]">
                        {t.videoReadyTitle}
                      </p>
                      <p className="mt-1 max-w-xs text-xs font-medium text-[#FFF8E7]/85 sm:text-sm">
                        {t.videoUnavailableNote}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Clean Photo / Video Segmented Toggle */}
          <div className="mt-3 flex justify-center">
            <div
              className="inline-grid grid-cols-2 gap-1 rounded-full border border-[#8B5A2B]/30 bg-[#F4E6C4]/75 p-1"
              role="tablist"
              aria-label="Invitation media mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mediaMode === 'photo'}
                onClick={() => setMediaMode('photo')}
                className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-extrabold transition sm:text-sm ${
                  mediaMode === 'photo'
                    ? 'bg-[#1E5631] text-[#FFF8E7] shadow-xs'
                    : 'text-[#633D19] hover:text-[#1E5631]'
                }`}
              >
                <Camera className="h-3.5 w-3.5" />
                <span>{t.tabPhoto}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mediaMode === 'video'}
                onClick={() => setMediaMode('video')}
                className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-extrabold transition sm:text-sm ${
                  mediaMode === 'video'
                    ? 'bg-[#1E5631] text-[#FFF8E7] shadow-xs'
                    : 'text-[#633D19] hover:text-[#1E5631]'
                }`}
              >
                <Film className="h-3.5 w-3.5" />
                <span>{t.tabVideo}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Architectural Countdown Ribbon */}
        <div className="mx-auto mt-6 max-w-lg" aria-label={t.countdownHeading}>
          <p className="mb-2.5 text-[11px] font-extrabold tracking-[0.18em] text-[#8B5A2B] uppercase sm:text-xs">
            {t.countdownHeading}
          </p>
          <div className="grid grid-cols-4 divide-x divide-[#F4C430]/25 overflow-hidden rounded-2xl border border-[#F4C430]/60 bg-[#1E5631] text-[#FFF8E7] shadow-md">
            {units.map((u) => (
              <div key={u.label} className="px-1 py-3 sm:py-3.5">
                <span className="block font-[family-name:var(--font-display)] text-2xl leading-none font-bold text-[#F4C430] tabular-nums sm:text-4xl">
                  {u.value}
                </span>
                <span className="mt-1.5 block text-[10px] font-bold tracking-wider text-[#FFF8E7]/85 uppercase sm:text-xs">
                  {u.label}
                </span>
              </div>
            ))}
          </div>

          {countdown.isLive && (
            <p className="mt-3 rounded-xl border border-[#F4C430]/60 bg-[#FBE48B]/70 px-4 py-2 text-sm font-extrabold text-[#143D22]">
              {t.countdownLive}
            </p>
          )}
        </div>
      </div>
    </motion.section>
  );
}
