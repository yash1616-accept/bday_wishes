import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Footprints, Crown, X } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { JungleSectionHeader } from './SafariArtwork';

const MILESTONE_ICONS = [Sun, Footprints, Crown];

function GalleryCard({ slot, label, index, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const hasPhoto = loaded && !errored;
  const IconComponent = MILESTONE_ICONS[index % MILESTONE_ICONS.length];

  return (
    <button
      type="button"
      onClick={() => hasPhoto && onOpen({ ...slot, caption: label.caption })}
      className={`editorial-card group relative overflow-hidden rounded-2xl p-2.5 text-left transition ${
        hasPhoto
          ? 'cursor-pointer hover:-translate-y-1 hover:shadow-lg'
          : 'cursor-default'
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAF2DD]">
        {!errored && (
          <img
            src={slot.src}
            alt={label.caption}
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        {!hasPhoto && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#FBF3DC] via-[#FFF8E7] to-[#E6F1D5] p-4 text-center">
            <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-[#F4C430]/70 bg-[#1E5631] text-[#F4C430] shadow-xs">
              <IconComponent className="h-5 w-5" />
            </div>
            <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[#1E5631]">
              {label.milestone}
            </span>
          </div>
        )}
      </div>
      <p className="mt-2.5 pb-0.5 text-center font-[family-name:var(--font-display)] text-sm font-semibold text-[#143D22]">
        {label.caption}
      </p>
    </button>
  );
}

export default function PhotoGallerySection({ t }) {
  const [selected, setSelected] = useState(null);

  return (
    <motion.section
      id="memories"
      aria-labelledby="memories-heading"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="mt-11 sm:mt-14"
    >
      <div className="mb-2 text-center">
        <p className="mb-2 text-[11px] font-extrabold tracking-[0.18em] text-[#F4C430] uppercase">
          {t.memoriesBadge}
        </p>
        <JungleSectionHeader
          id="memories-heading"
          title={t.memoriesHeading}
          subtitle={t.memoriesSub}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {EVENT_CONFIG.gallerySlots.map((slot, idx) => (
          <GalleryCard
            key={slot.id}
            slot={slot}
            index={idx}
            label={t.galleryCaptions[idx] || slot}
            onOpen={setSelected}
          />
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={selected.caption}
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border-2 border-[#F4C430] bg-[#FFF8E7] p-2.5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close photo"
                className="absolute top-4 right-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#1E5631] text-white shadow-md"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selected.src}
                alt={selected.caption}
                className="max-h-[75vh] w-full rounded-xl object-contain"
              />
              <p className="mt-2.5 pb-1 text-center font-[family-name:var(--font-display)] text-lg font-semibold text-[#1E5631]">
                {selected.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
