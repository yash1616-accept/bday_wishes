import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { EVENT_CONFIG } from './data/eventConfig';
import { TRANSLATIONS } from './data/translations';
import {
  CanopyLights,
  FloatingSafariDecor,
  HangingVineDivider,
  JungleFloorSilhouette,
} from './components/SafariArtwork';
import LanguageSwitcher from './components/LanguageSwitcher';
import HeroSection from './components/HeroSection';
import WarmScrollSection from './components/WarmScrollSection';
import EventDetailsSection from './components/EventDetailsSection';
import PhotoGallerySection from './components/PhotoGallerySection';
import WishesSection from './components/WishesSection';
import ShareBar from './components/ShareBar';

const LANG_STORAGE_KEY = 'shivansh_invite_lang';

function getInitialLang() {
  if (typeof window === 'undefined') return 'en';
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang && TRANSLATIONS[urlLang]) return urlLang;
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) return saved;
  } catch {
    // ignore
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 3200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="safari-backdrop relative min-h-screen pb-28 sm:pb-24">
        <CanopyLights />
        <FloatingSafariDecor />

        <main className="relative z-20 mx-auto max-w-5xl px-3.5 sm:px-6">
          {/* Centered Language Switcher */}
          <div className="mb-3.5 flex items-center justify-center sm:mb-5">
            <LanguageSwitcher lang={lang} onChange={setLang} />
          </div>

          <HeroSection t={t} />
          <HangingVineDivider />
          <WarmScrollSection t={t} />
          <HangingVineDivider />
          <EventDetailsSection t={t} onToast={showToast} />
          <HangingVineDivider />
          <PhotoGallerySection t={t} />
          <HangingVineDivider />
          <WishesSection t={t} lang={lang} />

          <JungleFloorSilhouette />

          {/* Closing Note Footer */}
          <footer className="mt-4 sm:mt-6">
            <div className="rounded-3xl border-2 border-[#F4C430]/80 bg-[#0F2E1A]/90 px-5 py-8 text-center text-[#FFF8E7] shadow-2xl">
              <p className="mx-auto max-w-xl text-balance font-[family-name:var(--font-display)] text-xl font-bold text-[#F4C430] sm:text-2xl">
                {t.closingNote}
              </p>
              <p className="mt-2.5 text-sm font-bold text-[#FFF8E7]/90 sm:text-base">
                {t.hostsLabel}:{' '}
                <strong className="font-extrabold text-white">{t.hosts}</strong>
              </p>
              <div className="mt-3 flex justify-center">
                <a
                  href={EVENT_CONFIG.contactPhoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F4C430]/60 bg-[#1E5631] px-4 py-1.5 text-sm font-extrabold text-[#F4C430] transition hover:bg-[#143D22]"
                >
                  <Phone className="h-4 w-4" />
                  <span>
                    {t.contactLabel}: {EVENT_CONFIG.contactPhoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </footer>
        </main>

        <ShareBar t={t} lang={lang} onToast={showToast} />

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-20 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded-full border border-[#F4C430] bg-[#143D22] px-4 py-2 text-center text-xs font-extrabold text-[#FFF8E7] shadow-xl sm:bottom-22 sm:text-sm"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
