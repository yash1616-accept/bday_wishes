export const EVENT_CONFIG = {
  celebrantName: 'Shivansh',
  badgeText: '1st Birthday',
  heroTitle:
    'You are cordially invited to join us in celebrating 1st Birthday of our little champ Shivansh',
  tagline:
    "A year of smiles, a lifetime of love... Let's celebrate this special day together!",
  closingNote: 'Your presence will make our celebration even more special!',
  hostsLabel: 'With Best Wishes From',
  hosts: 'Rahul Patil & Mohini Patil',
  dateDisplay: '6 January 2027',
  daySubtext: 'Wednesday Evening',
  timeDisplay: '6:00 PM IST',
  timeSubtext: 'Cake Cutting & Dinner Celebration',
  venueDisplay: 'Shivai Hall, Poonam Nagar, Andheri East, Mumbai',
  dateISO: '2027-01-06T18:00:00+05:30',
  endISO: '2027-01-06T21:00:00+05:30',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shivai+Hall+Poonam+Nagar+Andheri+East+Mumbai',
  // Add 10-digit Indian mobile with 91 prefix (e.g. '919820012345') to let guests
  // send their birthday wish directly to your WhatsApp in one tap after posting.
  hostWhatsAppNumber: '919920605091',
  contactPhoneDisplay: '+91 99206 05091',
  contactPhoneHref: 'tel:+919920605091',
  // Optional Google Apps Script Web App URL to sync Birthday Wishes to a Google Sheet.
  googleSheetEndpoint: '',
  heroPhotoSrc: '/hero-invite.jpg',
  heroVideoSrc: '/invite-video.mp4',
  gallerySlots: [
    {
      id: 'mem-1',
      src: '/photo-1.jpg',
      caption: 'Our Little Sunshine',
      milestone: 'Sweet Smiles',
    },
    {
      id: 'mem-2',
      src: '/photo-2.jpg',
      caption: 'Playful Safari Explorer',
      milestone: 'Tiny Steps',
    },
    {
      id: 'mem-3',
      src: '/photo-3.jpg',
      caption: 'Turning One!',
      milestone: 'Big Roar',
    },
  ],
  quickBlessings: [
    'Happy 1st Birthday little champ Shivansh! 🦁👑',
    'Wishing our little prince a lifetime of joy & smiles! 🎉',
    'Lots of love and blessings on your 1st Birthday! 🌿💛',
  ],
};

export function buildWhatsAppShareUrl(pageUrl, t, lang) {
  const urlObj = (() => {
    try {
      const u = new URL(pageUrl);
      if (lang) u.searchParams.set('lang', lang);
      return u.toString();
    } catch {
      return pageUrl;
    }
  })();

  const text = [
    t.waMessageTitle,
    '',
    t.heroTitle,
    '',
    `${t.waDatePrefix} ${t.dateDisplay}`,
    `${t.waTimePrefix} ${t.timeDisplay}`,
    `${t.waVenuePrefix} ${t.venueDisplay}`,
    '',
    `_${t.tagline}_`,
    `💛 *${t.hostsLabel}:* ${t.hosts}`,
    `📞 *${t.contactLabel}:* ${EVENT_CONFIG.contactPhoneDisplay}`,
    '',
    `${t.waTapPrompt} ${urlObj}`,
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
