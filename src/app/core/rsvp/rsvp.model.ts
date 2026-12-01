import { InjectionToken } from '@angular/core';

export interface RsvpResponse {
  fullName: string;
  attending: boolean;
  /** Nombre de personnes présentes (0 si absent) */
  guests: number;
}

export type RsvpOutcome =
  /** WhatsApp a été ouvert avec la réponse préremplie : l'invité doit appuyer sur Envoyer */
  | 'whatsapp-opened'
  /** La réponse a été enregistrée par une API (version future) */
  | 'saved'
  /** Aucun canal de réception n'est encore configuré */
  | 'not-configured';

/**
 * Port d'envoi des confirmations de présence.
 *
 * Version 1 : `WhatsappRsvpGateway` (aucun backend, aucun stockage).
 * Plus tard : créer par ex. un `HttpRsvpGateway` qui fait un POST vers votre
 * API et renvoie 'saved', puis changer UNE ligne dans app.module.ts :
 *   { provide: RSVP_GATEWAY, useClass: HttpRsvpGateway }
 * Le composant RSVP n'aura pas à être modifié.
 */
export interface RsvpGateway {
  /** Le canal d'envoi est-il prêt (numéro / URL d'API configurés) ? */
  readonly isAvailable: boolean;
  submit(response: RsvpResponse): Promise<RsvpOutcome>;
}

export const RSVP_GATEWAY = new InjectionToken<RsvpGateway>('RSVP_GATEWAY');
