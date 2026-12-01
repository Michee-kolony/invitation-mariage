import { Injectable } from '@angular/core';
import { WEDDING_CONFIG } from '../../config/wedding.config';

/**
 * WhatsApp « Click to Chat » officiel : https://wa.me/NUMERO?text=MESSAGE
 * Aucun service tiers, aucune API payante. Le message est seulement
 * PRÉREMPLI : c'est l'invité qui appuie sur « Envoyer » dans WhatsApp.
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private readonly number = (WEDDING_CONFIG.whatsapp.number ?? '').replace(/\D/g, '');

  /** Le numéro de réception est-il renseigné dans la configuration ? */
  get isConfigured(): boolean {
    return this.number.length >= 8;
  }

  buildLink(message: string): string {
    return `https://wa.me/${this.number}?text=${encodeURIComponent(message)}`;
  }

  /** Ouvre WhatsApp avec le message prérempli. Retourne false si non configuré. */
  open(message: string): boolean {
    if (!this.isConfigured) return false;
    window.open(this.buildLink(message), '_blank', 'noopener');
    return true;
  }
}
