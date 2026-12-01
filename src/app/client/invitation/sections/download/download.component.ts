import { Component, inject } from '@angular/core';
import { GuestService } from '../../../../core/services/guest.service';
import { InvitationPdfService } from '../../../../core/pdf/invitation-pdf.service';

type Status = 'idle' | 'working' | 'done' | 'error';

/** Téléchargement de l'invitation en PDF, personnalisée au nom de l'invité. */
@Component({
  selector: 'app-download',
  templateUrl: './download.component.html',
})
export class DownloadComponent {
  readonly guest = inject(GuestService);
  private readonly pdf = inject(InvitationPdfService);

  submitted = false;
  status: Status = 'idle';

  get nameError(): string {
    return this.guest.name.trim().length < 2 ? 'Merci d’indiquer votre nom pour personnaliser l’invitation.' : '';
  }

  async download(): Promise<void> {
    this.submitted = true;
    if (this.nameError || this.status === 'working') return;
    this.status = 'working';
    try {
      await this.pdf.download(this.guest.name);
      this.status = 'done';
    } catch (e) {
      console.error(e);
      this.status = 'error';
    }
  }
}
