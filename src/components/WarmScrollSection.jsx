import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { BotanicalSprig } from './SafariArtwork';

export default function WarmScrollSection({ t }) {
  return (
    <motion.section
      id="message"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="relative mx-auto mt-8 max-w-3xl sm:mt-10"
    >
      <div className="wood-dowel relative mx-2 h-4 rounded-full sm:mx-3" aria-hidden="true">
        <span className="absolute -top-0.5 -left-1.5 h-5 w-3 rounded-full border border-[#633D19] bg-[#F4C430]" />
        <span className="absolute -top-0.5 -right-1.5 h-5 w-3 rounded-full border border-[#633D19] bg-[#F4C430]" />
      </div>

      <div className="parchment-sheet mx-4 border-x border-[#B68049]/50 px-5 py-7 text-center sm:mx-6 sm:px-12 sm:py-9">
        <div className="mb-3 flex justify-center">
          <BotanicalSprig className="h-7 w-16" />
        </div>

        <blockquote className="mx-auto max-w-xl text-balance font-[family-name:var(--font-display)] text-lg leading-relaxed font-semibold text-[#1E5631] sm:text-2xl">
          “{t.tagline}”
        </blockquote>

        <div className="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#8B5A2B]/45 to-transparent" />

        <p className="text-[11px] font-extrabold tracking-[0.18em] text-[#8B5A2B] uppercase sm:text-xs">
          {t.hostsLabel}
        </p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#143D22] sm:text-2xl">
          {t.hosts}
        </p>

        <div className="mt-4 flex justify-center">
          <a
            href={EVENT_CONFIG.contactPhoneHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#8B5A2B]/35 bg-white/80 px-4 py-1.5 text-sm font-extrabold text-[#1E5631] shadow-2xs transition hover:border-[#4C9A2A] hover:bg-[#EAF6DF]"
          >
            <Phone className="h-4 w-4 text-[#4C9A2A]" />
            <span>
              {t.contactLabel}: {EVENT_CONFIG.contactPhoneDisplay}
            </span>
          </a>
        </div>
      </div>

      <div className="wood-dowel relative mx-2 h-4 rounded-full sm:mx-3" aria-hidden="true">
        <span className="absolute -top-0.5 -left-1.5 h-5 w-3 rounded-full border border-[#633D19] bg-[#F4C430]" />
        <span className="absolute -top-0.5 -right-1.5 h-5 w-3 rounded-full border border-[#633D19] bg-[#F4C430]" />
      </div>
    </motion.section>
  );
}
