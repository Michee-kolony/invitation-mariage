import { Component, inject } from '@angular/core';
import { WEDDING_CONFIG } from '../../../../config/wedding.config';
import { GuestService } from '../../../../core/services/guest.service';
import { RSVP_GATEWAY, RsvpOutcome } from '../../../../core/rsvp/rsvp.model';

@Component({
  selector: 'app-rsvp',
  templateUrl: './rsvp.component.html',
})
export class RsvpComponent {
  readonly guest = inject(GuestService);
  readonly gateway = inject(RSVP_GATEWAY);

  readonly maxGuests = WEDDING_CONFIG.rsvp.maxGuests;

  attending: 'yes' | 'no' | '' = '';
  guests = 1;
  submitted = false;
  sending = false;
  outcome: RsvpOutcome | null = null;

  get nameError(): string {
    return this.guest.name.trim().length < 2 ? 'Merci d’indiquer votre nom complet.' : '';
  }

  get attendingError(): string {
    return this.attending ? '' : 'Merci de nous indiquer votre réponse.';
  }

  changeGuests(delta: number): void {
    this.guests = Math.min(this.maxGuests, Math.max(1, this.guests + delta));
  }

  async confirm(): Promise<void> {
    this.submitted = true;
    if (this.nameError || this.attendingError || this.sending) return;

    this.sending = true;
    try {
      this.outcome = await this.gateway.submit({
        fullName: this.guest.name.trim(),
        attending: this.attending === 'yes',
        guests: this.attending === 'yes' ? this.guests : 0,
      });
    } finally {
      this.sending = false;
    }
  }
}
