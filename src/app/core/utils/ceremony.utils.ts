import { CeremonyInfo } from '../../config/wedding.config';
import { formatFrenchDate, formatFrenchTime } from './date.utils';

/** Données d'une célébration prêtes à afficher ('' = pas encore communiqué). */
export interface CeremonyView {
  date: string;
  time: string;
  venueName: string;
  address: string;
  mapsUrl: string;
  /** Résumé court : « Samedi 12 juin 2027 · 14h00 » ou '' */
  summary: string;
}

export function toCeremonyView(info: CeremonyInfo): CeremonyView {
  const date = formatFrenchDate(info.date);
  const time = formatFrenchTime(info.time);
  return {
    date,
    time,
    venueName: info.venueName.trim(),
    address: info.address.trim(),
    mapsUrl: /^https?:\/\//.test(info.mapsUrl.trim()) ? info.mapsUrl.trim() : '',
    summary: [date, time].filter(Boolean).join(' · '),
  };
}
