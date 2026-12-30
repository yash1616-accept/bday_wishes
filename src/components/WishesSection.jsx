import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { WishStore, buildHostWhatsAppWishUrl } from '../services/wishStore';
import { JungleSectionHeader } from './SafariArtwork';

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

function triggerSafariConfetti() {
  if (
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  confetti({
    particleCount: 70,
    spread: 68,
    origin: { y: 0.65 },
    colors: ['#F4C430', '#4C9A2A', '#1E5631', '#8B5A2B'],
  });
}

export default function WishesSection({ t, lang }) {
  const [name, setName] = useState('');
  const [wish, setWish] = useState('');
  const [error, setError] = useState('');
  const [thankYou, setThankYou] = useState('');
  const [lastHostWaUrl, setLastHostWaUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [wishes, setWishes] = useState([]);

  useEffect(() => {
    WishStore.getAll().then(setWishes);

    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        WishStore.getAll().then(setWishes);
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError('');

    const trimmedName = name.trim();
    const trimmedWish = wish.trim();

    if (!trimmedName) {
      setError(t.nameError);
      return;
    }

    if (!trimmedWish) {
      setError(t.wishError);
      return;
    }

    setSubmitting(true);
    try {
      const { wishes: updated, entry } = await WishStore.add({
        name: trimmedName,
        wish: trimmedWish,
      });
      setWishes(updated);
      setLastHostWaUrl(buildHostWhatsAppWishUrl(entry, t));
      triggerSafariConfetti();

      setThankYou(t.thankYouWish(trimmedName));
      setName('');
      setWish('');
    } catch {
      setError('Could not save your wish right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheer = async (id) => {
    const updated = await WishStore.cheer(id);
    setWishes(updated);
  };

  const locale = lang === 'hi' ? 'hi-IN' : lang === 'mr' ? 'mr-IN' : 'en-IN';

  return (
    <motion.section
      id="wishes"
      aria-labelledby="wishes-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
      className="mt-11 sm:mt-14"
    >
      <JungleSectionHeader
        id="wishes-heading"
        title={t.wishesHeading}
        subtitle={t.wishesSub}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        {/* Birthday Wish Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="editorial-card rounded-3xl p-5 sm:p-7 lg:col-span-6"
        >
          <div className="mb-4">
            <label
              htmlFor="guest-name"
              className="mb-1.5 block text-sm font-extrabold text-[#1E5631]"
            >
              {t.nameLabel} <span aria-hidden="true">*</span>
            </label>
            <input
              id="guest-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.namePlaceholder}
              autoComplete="name"
              required
              className="min-h-[46px] w-full rounded-xl border border-[#8B5A2B]/35 bg-white px-3.5 py-2.5 text-base font-semibold text-[#2A2118] transition focus:border-[#4C9A2A] focus:ring-3 focus:ring-[#4C9A2A]/20 focus:outline-none"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="guest-wish"
              className="mb-1.5 block text-sm font-extrabold text-[#1E5631]"
            >
              {t.wishLabel} <span aria-hidden="true">*</span>
            </label>
            <textarea
              id="guest-wish"
              rows={3}
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder={t.wishPlaceholder}
              required
              className="w-full rounded-xl border border-[#8B5A2B]/35 bg-white px-3.5 py-2.5 text-base font-semibold text-[#2A2118] transition focus:border-[#4C9A2A] focus:ring-3 focus:ring-[#4C9A2A]/20 focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {t.quickBlessings.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setWish(chip)}
                  className="min-h-[44px] cursor-pointer rounded-full border border-[#8B5A2B]/25 bg-white px-3 py-1.5 text-left text-xs font-bold text-[#633D19] transition hover:border-[#4C9A2A] hover:bg-[#EAF6DF]"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="mb-3 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-bold text-red-800"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4C9A2A] px-5 py-3 text-base font-extrabold text-white shadow-sm transition hover:bg-[#3B7C20] active:scale-[0.99] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{submitting ? t.submittingBtn : t.submitBtn}</span>
          </button>

          {thankYou && (
            <div
              role="status"
              className="mt-4 rounded-2xl border border-[#4C9A2A]/50 bg-[#EAF6DF] p-3.5 text-sm font-bold text-[#143D22]"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4C9A2A]" />
                <div>
                  <p className="font-extrabold">{t.thankYouTitle}</p>
                  <p className="mt-0.5 font-semibold">{thankYou}</p>
                </div>
              </div>

              {lastHostWaUrl && (
                <a
                  href={lastHostWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-extrabold text-[#062E14] shadow-xs transition hover:brightness-95 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>{t.sendWishWhatsAppToHost}</span>
                </a>
              )}
            </div>
          )}
        </form>

        {/* Live Wishes Wall */}
        <div className="editorial-card rounded-3xl p-5 sm:p-7 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="text-xl font-bold text-[#1E5631]">
              {t.wishesWallTitle}
            </h3>
            <span className="rounded-full bg-[#1E5631] px-3.5 py-1 text-xs font-extrabold text-[#F4C430]">
              {t.wishesCountLabel(wishes.length)}
            </span>
          </div>

          <div
            className="wishes-scroll flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-1"
            aria-live="polite"
          >
            {wishes.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#8B5A2B]/20 border-l-4 border-l-[#4C9A2A] bg-white p-4 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1E5631] font-[family-name:var(--font-display)] text-sm font-bold text-[#F4C430]">
                      {getInitials(item.name)}
                    </span>
                    <div>
                      <strong className="block font-[family-name:var(--font-display)] text-base text-[#143D22]">
                        {item.name}
                      </strong>
                      <span className="text-[11px] font-bold text-[#5C4B3B]">
                        {new Date(item.createdAt).toLocaleDateString(locale, {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCheer(item.id)}
                    aria-label="Send blessing"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#8B5A2B]/20 bg-[#FFF8E7] px-3 py-1 text-xs font-extrabold text-[#8B5A2B] transition hover:bg-[#FBE48B]/50"
                  >
                    <Heart className="h-3.5 w-3.5 fill-[#F4C430] text-[#8B5A2B]" />
                    <span className="tabular-nums">{item.cheers || 0}</span>
                  </button>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed font-semibold text-[#2A2118]">
                  “{item.wish}”
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
