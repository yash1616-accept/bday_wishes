import React from 'react';
import { Copy } from 'lucide-react';
import { buildWhatsAppShareUrl } from '../data/eventConfig';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.12c-.25.7-1.44 1.34-1.99 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.13.65-.08.18-.21.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.18 1.45z" />
    </svg>
  );
}

export default function ShareBar({ t, lang, onToast }) {
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const waHref = buildWhatsAppShareUrl(currentUrl, t, lang);

  const handleCopy = async () => {
    let urlToCopy = currentUrl;
    try {
      const u = new URL(currentUrl);
      u.searchParams.set('lang', lang);
      urlToCopy = u.toString();
    } catch {
      // keep raw currentUrl
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(urlToCopy);
      } else {
        const input = document.createElement('input');
        input.value = urlToCopy;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      onToast(t.copyToast);
    } catch {
      onToast(t.copyError);
    }
  };

  return (
    <nav
      aria-label="Share invitation"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#8B5A2B]/35 bg-[#FFF8E7]/95 px-3 py-2.5 shadow-[0_-6px_22px_rgba(20,45,28,0.14)] backdrop-blur-md sm:right-auto sm:bottom-4 sm:left-1/2 sm:w-full sm:max-w-lg sm:-translate-x-1/2 sm:rounded-full sm:border sm:px-3 sm:py-2"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <div className="grid grid-cols-[1.45fr_1fr] gap-2">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-extrabold text-[#062E14] shadow-xs transition hover:brightness-95 active:scale-[0.99] sm:text-sm"
        >
          <WhatsAppIcon />
          <span className="truncate">{t.shareWhatsApp}</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8B5A2B] px-4 py-2 text-xs font-extrabold text-[#FFF8E7] shadow-xs transition hover:bg-[#633D19] active:scale-[0.99] sm:text-sm"
        >
          <Copy className="h-4 w-4 shrink-0" />
          <span>{t.copyLink}</span>
        </button>
      </div>
    </nav>
  );
}
