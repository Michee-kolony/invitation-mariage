import { buildDrinkMessage, buildRsvpMessage } from './messages';
import { WhatsappService } from './services/whatsapp.service';
import { formatFrenchDate, formatFrenchTime } from './utils/date.utils';

describe('messages', () => {
  it('builds the drink message', () => {
    expect(buildDrinkMessage('Awa', 'Jus de bissap')).toBe(
      'Bonjour ! Je suis Awa.\n\nJe suis invité(e) au mariage de Sffen Binda et Gally Sapa.\n\n' +
        'Ma boisson préférée est : Jus de bissap.\n\nMerci et à bientôt !',
    );
  });

  it('builds RSVP messages', () => {
    expect(buildRsvpMessage({ fullName: 'Awa', attending: true, guests: 2 })).toContain('2 personnes');
    expect(buildRsvpMessage({ fullName: 'Awa', attending: false, guests: 0 })).toContain('ne pourrai pas');
  });

  it('encodes the WhatsApp link', () => {
    const link = new WhatsappService().buildLink('Ma boisson : Coca & co ?');
    expect(link).toContain('?text=Ma%20boisson%20%3A%20Coca%20%26%20co%20%3F');
    expect(link.startsWith('https://wa.me/')).toBeTrue();
  });

  it('formats dates in French and tolerates empty values', () => {
    expect(formatFrenchDate('')).toBe('');
    expect(formatFrenchTime('')).toBe('');
    expect(formatFrenchTime('9:05')).toBe('09h05');
    expect(formatFrenchDate('2027-01-31')).toBe('Dimanche 31 janvier 2027');
  });
});
