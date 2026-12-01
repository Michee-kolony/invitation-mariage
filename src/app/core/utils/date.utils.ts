const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^(\d{1,2}):(\d{2})$/;

/** '2027-01-31' -> Date locale (ou null si vide / invalide). */
export function parseLocalDate(value: string): Date | null {
  const m = DATE_RE.exec(value?.trim() ?? '');
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return isNaN(d.getTime()) ? null : d;
}

/** Combine une date 'AAAA-MM-JJ' et une heure 'HH:mm' (optionnelle). */
export function combineDateTime(date: string, time: string): Date | null {
  const d = parseLocalDate(date);
  if (!d) return null;
  const t = TIME_RE.exec(time?.trim() ?? '');
  if (t) d.setHours(+t[1], +t[2], 0, 0);
  return d;
}

/** Accepte 'AAAA-MM-JJ' ou 'AAAA-MM-JJTHH:mm'. */
export function parseDateTime(value: string): Date | null {
  const [date, time = ''] = (value ?? '').trim().split('T');
  return combineDateTime(date, time.slice(0, 5));
}

const DATE_FORMAT = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/** '2027-01-31' -> 'Dimanche 31 janvier 2027' ; '' si non renseignée. */
export function formatFrenchDate(value: string | Date | null): string {
  const d = value instanceof Date ? value : parseLocalDate(value ?? '');
  if (!d) return '';
  const s = DATE_FORMAT.format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** '14:30' -> '14h30' ; '' si non renseignée. */
export function formatFrenchTime(value: string): string {
  const t = TIME_RE.exec(value?.trim() ?? '');
  return t ? `${t[1].padStart(2, '0')}h${t[2]}` : '';
}
