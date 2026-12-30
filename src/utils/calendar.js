import { EVENT_CONFIG } from '../data/eventConfig';

function toICSUtc(isoString) {
  return new Date(isoString)
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

export function downloadICSInvite() {
  const dtStamp = toICSUtc(new Date().toISOString());
  const dtStart = toICSUtc(EVENT_CONFIG.dateISO);
  const dtEnd = toICSUtc(EVENT_CONFIG.endISO);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shivansh 1st Birthday//Jungle Safari Invite//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:shivansh-1st-birthday-20270106@safari-invite',
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    "SUMMARY:Shivansh's 1st Birthday Celebration",
    `DESCRIPTION:${EVENT_CONFIG.heroTitle}\\n${EVENT_CONFIG.tagline}\\n${EVENT_CONFIG.hostsLabel}: ${EVENT_CONFIG.hosts}`,
    `LOCATION:${EVENT_CONFIG.venueDisplay}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([lines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Shivansh-1st-Birthday.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildGoogleCalendarUrl() {
  const start = toICSUtc(EVENT_CONFIG.dateISO);
  const end = toICSUtc(EVENT_CONFIG.endISO);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: "Shivansh's 1st Birthday Celebration",
    dates: `${start}/${end}`,
    details: `${EVENT_CONFIG.heroTitle}\n\n${EVENT_CONFIG.tagline}\n${EVENT_CONFIG.hostsLabel}: ${EVENT_CONFIG.hosts}`,
    location: EVENT_CONFIG.venueDisplay,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
