import { Component, inject } from '@angular/core';
import { WEDDING_CONFIG, DrinkCategory, DrinkOption } from '../../../../config/wedding.config';
import { WhatsappService } from '../../../../core/services/whatsapp.service';
import { GuestService } from '../../../../core/services/guest.service';
import { buildDrinkMessage } from '../../../../core/messages';

type Status = 'idle' | 'opened' | 'not-configured';

@Component({
  selector: 'app-drinks',
  templateUrl: './drinks.component.html',
})
export class DrinksComponent {
  readonly drinks = WEDDING_CONFIG.drinks;

  /** Boissons regroupées pour l'affichage (l'ordre de la configuration est conservé). */
  readonly groups: { category: DrinkCategory; title: string; icon: string; items: DrinkOption[] }[] = (
    [
      { category: 'biere', title: 'Bières', icon: 'beer-mug-empty' },
      { category: 'sucre', title: 'Sucrés & sans alcool', icon: 'glass-water' },
    ] as const
  )
    // « Autre » est affiché à la fin du dernier groupe
    .map((g, i, all) => ({
      ...g,
      items: this.drinks.filter(
        (d) => d.category === g.category || (i === all.length - 1 && d.category === 'autre'),
      ),
    }))
    .filter((g) => g.items.length);
  readonly whatsapp = inject(WhatsappService);
  readonly guest = inject(GuestService);

  selectedId = '';
  otherDrink = '';
  submitted = false;
  status: Status = 'idle';

  get selected(): DrinkOption | undefined {
    return this.drinks.find((d) => d.id === this.selectedId);
  }

  /** Libellé final de la boisson (texte libre si « Autre »). */
  get drinkLabel(): string {
    const d = this.selected;
    if (!d) return '';
    return d.isOther ? this.otherDrink.trim() : d.label;
  }

  get nameError(): string {
    return this.guest.name.trim().length < 2 ? 'Merci d’indiquer votre nom.' : '';
  }

  get drinkError(): string {
    if (!this.selected) return 'Merci de choisir une boisson.';
    if (this.selected.isOther && !this.otherDrink.trim()) return 'Merci de préciser votre boisson.';
    return '';
  }

  get isValid(): boolean {
    return !this.nameError && !this.drinkError;
  }

  get preview(): string {
    return buildDrinkMessage(this.guest.name || '[Votre nom]', this.drinkLabel || '[Votre boisson]');
  }

  send(): void {
    this.submitted = true;
    if (!this.isValid) return;
    const ok = this.whatsapp.open(buildDrinkMessage(this.guest.name, this.drinkLabel));
    this.status = ok ? 'opened' : 'not-configured';
  }
}
