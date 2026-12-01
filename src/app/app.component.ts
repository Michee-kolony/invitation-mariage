import { Component, inject } from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  constructor() {
    // Hors ligne, l'invitation s'ouvre depuis le cache. Quand une nouvelle version
    // est publiée (dates, adresses complétées…), on l'affiche tout de suite si
    // l'invité n'a pas encore ouvert l'enveloppe, pour ne jamais perdre une saisie.
    const sw = inject(SwUpdate);
    if (!sw.isEnabled) return;
    sw.versionUpdates
      .pipe(filter((e): e is VersionReadyEvent => e.type === 'VERSION_READY'))
      .subscribe(() => {
        if (document.body.classList.contains('is-locked')) document.location.reload();
      });
  }
}
