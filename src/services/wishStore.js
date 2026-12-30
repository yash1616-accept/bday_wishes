import { EVENT_CONFIG } from '../data/eventConfig';

/**
 * WishStore: Async persistence layer for Birthday Wishes.
 * Priority:
 *  1. Supabase Postgres (via VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY)
 *  2. Google Sheets endpoint (if configured in EVENT_CONFIG.googleSheetEndpoint)
 *  3. localStorage fallback (when neither cloud DB is configured)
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

function getSupabaseConfig() {
  const url = String(import.meta.env?.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const key = String(import.meta.env?.VITE_SUPABASE_ANON_KEY || '').trim();
  if (!url || !key || url.includes('YOUR_PROJECT_ID')) return null;
  return { url, key };
}

function supabaseHeaders(key, extra = {}) {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

function mapSupabaseRow(row) {
  return {
    id: String(row.id),
    name: String(row.name || ''),
    wish: String(row.wish || ''),
    cheers: Number(row.cheers) || 0,
    createdAt: row.created_at || row.createdAt || new Date().toISOString(),
  };
}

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
  isCloudConfigured() {
    return Boolean(getSupabaseConfig() || EVENT_CONFIG.googleSheetEndpoint?.trim());
  },

  async getAll() {
    const sb = getSupabaseConfig();
    if (sb) {
      try {
        const res = await fetch(
          `${sb.url}/rest/v1/wishes?select=id,name,wish,cheers,created_at&order=created_at.desc`,
          {
            method: 'GET',
            headers: supabaseHeaders(sb.key),
          }
        );
        if (res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows)) {
            const mapped = rows.map(mapSupabaseRow);
            safeWrite(mapped);
            return mapped;
          }
        }
      } catch {
        // Fallback smoothly to cached localStorage
      }
    }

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

    const sb = getSupabaseConfig();
    if (sb) {
      const res = await fetch(`${sb.url}/rest/v1/wishes`, {
        method: 'POST',
        headers: supabaseHeaders(sb.key, { Prefer: 'return=representation' }),
        body: JSON.stringify({
          id: entry.id,
          name: entry.name,
          wish: entry.wish,
          cheers: 0,
          created_at: entry.createdAt,
        }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => '');
        throw new Error(errText || 'Failed to save wish to Supabase.');
      }

      const freshList = await this.getAll();
      return { wishes: freshList, entry };
    }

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

    const sb = getSupabaseConfig();
    if (sb) {
      try {
        const res = await fetch(`${sb.url}/rest/v1/rpc/increment_wish_cheer`, {
          method: 'POST',
          headers: supabaseHeaders(sb.key),
          body: JSON.stringify({ wish_id: id }),
        });
        if (res.ok) {
          const newCount = await res.json();
          if (typeof newCount === 'number') {
            const synced = safeRead().map((item) =>
              item.id === id ? { ...item, cheers: newCount } : item
            );
            safeWrite(synced);
            return synced;
          }
        }
      } catch {
        // Keep optimistic local count on transient error
      }
    }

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
