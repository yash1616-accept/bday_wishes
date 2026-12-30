import { EVENT_CONFIG } from '../data/eventConfig';

/**
 * WishStore: Async persistence layer for Birthday Wishes.
 * Uses localStorage with optional Google Sheet sync if googleSheetEndpoint is configured.
 */

const STORAGE_KEY = 'shivansh_1st_bday_wishes_v3';

const SEED_WISHES = [
  {
    id: 'seed-patil-family',
    name: 'Patil Family',
    wish: 'Happy 1st Birthday to our little lion Shivansh! May your life always shine with joy, health, and laughter.',
    cheers: 5,
    createdAt: '2026-12-30T10:30:00+05:30',
  },
];

function safeRead() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_WISHES));
      return [...SEED_WISHES];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...SEED_WISHES];
  } catch {
    return [...SEED_WISHES];
  }
}

function safeWrite(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota / private mode errors gracefully
  }
}

export function buildHostWhatsAppWishUrl(entry, t) {
  let rawNumber = String(EVENT_CONFIG.hostWhatsAppNumber || '').replace(/\D/g, '');
  if (!rawNumber) return '';
  if (rawNumber.length === 10) rawNumber = `91${rawNumber}`;

  const lines = [
    t?.waHostWishTitle || "🦁 *Birthday Wish for Shivansh's 1st Birthday*",
    '',
    `*${t?.nameLabel || 'From'}:* ${entry.name}`,
    `*${t?.wishLabel || 'Wish'}:* ${entry.wish}`,
  ];

  return `https://wa.me/${rawNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const WishStore = {
  async getAll() {
    const endpoint = EVENT_CONFIG.googleSheetEndpoint?.trim();
    if (endpoint) {
      try {
        const res = await fetch(endpoint, { method: 'GET' });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.wishes) && data.wishes.length > 0) {
            safeWrite(data.wishes);
            return data.wishes;
          }
        }
      } catch {
        // Fallback smoothly to cached localStorage
      }
    }
    return safeRead();
  },

  async add({ name, wish }) {
    const entry = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      wish: wish.trim(),
      cheers: 0,
      createdAt: new Date().toISOString(),
    };

    const localUpdated = [entry, ...safeRead()];
    safeWrite(localUpdated);

    const endpoint = EVENT_CONFIG.googleSheetEndpoint?.trim();
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'add', entry }),
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.wishes)) {
            safeWrite(data.wishes);
            return { wishes: data.wishes, entry };
          }
        }
      } catch {
        // Keep local optimistic update if network fails
      }
    }

    return { wishes: localUpdated, entry };
  },

  async cheer(id) {
    const localUpdated = safeRead().map((item) =>
      item.id === id ? { ...item, cheers: (item.cheers || 0) + 1 } : item
    );
    safeWrite(localUpdated);

    const endpoint = EVENT_CONFIG.googleSheetEndpoint?.trim();
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'cheer', id }),
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.wishes)) {
            safeWrite(data.wishes);
            return data.wishes;
          }
        }
      } catch {
        // Keep local cheer if offline
      }
    }

    return localUpdated;
  },
};
