import { WEDDING_CONFIG } from '../config/wedding.config';
import { RsvpResponse } from './rsvp/rsvp.model';

const { bride, groom } = WEDDING_CONFIG;
const COUPLE = `${bride.firstName} ${bride.lastName} et ${groom.firstName} ${groom.lastName}`;

export function buildDrinkMessage(guestName: string, drink: string): string {
  return [
    `Bonjour ! Je suis ${guestName.trim()}.`,
    `Je suis invité(e) au mariage de ${COUPLE}.`,
    `Ma boisson préférée est : ${drink.trim()}.`,
    'Merci et à bientôt !',
  ].join('\n\n');
}

export function buildRsvpMessage(r: RsvpResponse): string {
  const lines = [`Bonjour ! Je suis ${r.fullName.trim()}.`];
  if (r.attending) {
    const people = r.guests > 1 ? `${r.guests} personnes` : '1 personne';
    lines.push(
      `Je confirme avec joie ma présence au mariage de ${COUPLE}.`,
      `Nombre de personnes présentes : ${people}.`,
      'Merci et à très bientôt !',
    );
  } else {
    lines.push(
      `Je suis désolé(e), je ne pourrai pas être présent(e) au mariage de ${COUPLE}.`,
      'Je vous adresse tous mes vœux de bonheur.',
    );
  }
  return lines.join('\n\n');
}
