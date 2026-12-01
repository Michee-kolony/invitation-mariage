import { ChangeDetectionStrategy, Component } from '@angular/core';

interface NavLink { id: string; label: string; icon: string }

/** Barre de navigation flottante (pouce-friendly sur mobile). */
@Component({
  selector: 'app-nav',
  template: `
    <nav aria-label="Sections de l'invitation"
         class="pb-safe fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pt-2 pointer-events-none">
      <ul class="pointer-events-auto flex gap-1 rounded-full border border-gold/25 bg-cream/90 p-1.5 shadow-[0_18px_40px_-18px_rgba(74,59,50,0.55)] backdrop-blur-md">
        @for (l of links; track l.id) {
          <li>
            <button type="button" (click)="go(l.id)"
                    class="flex min-w-[4.3rem] flex-col items-center gap-1 rounded-full px-3 py-2 text-gold-dark transition hover:bg-champagne-light sm:min-w-[5.5rem]">
              <i class="fa-solid {{ l.icon }} text-sm" aria-hidden="true"></i>
              <span class="font-sans text-[0.58rem] uppercase tracking-[0.12em] text-ink-soft">{{ l.label }}</span>
            </button>
          </li>
        }
      </ul>
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavComponent {
  readonly links: NavLink[] = [
    { id: 'celebrations', label: 'Fêtes', icon: 'fa-heart' },
    { id: 'details', label: 'Détails', icon: 'fa-location-dot' },
    { id: 'boissons', label: 'Boisson', icon: 'fa-champagne-glasses' },
    { id: 'rsvp', label: 'Réponse', icon: 'fa-envelope-open-text' },
  ];

  go(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
