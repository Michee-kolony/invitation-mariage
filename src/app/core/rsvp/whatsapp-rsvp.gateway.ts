import { Injectable, inject } from '@angular/core';
import { WhatsappService } from '../services/whatsapp.service';
import { buildRsvpMessage } from '../messages';
import { RsvpGateway, RsvpOutcome, RsvpResponse } from './rsvp.model';

/** Transmet la réponse via WhatsApp Click to Chat (message prérempli). */
@Injectable()
export class WhatsappRsvpGateway implements RsvpGateway {
  private readonly whatsapp = inject(WhatsappService);

  get isAvailable(): boolean {
    return this.whatsapp.isConfigured;
  }

  async submit(response: RsvpResponse): Promise<RsvpOutcome> {
    return this.whatsapp.open(buildRsvpMessage(response)) ? 'whatsapp-opened' : 'not-configured';
  }
}
