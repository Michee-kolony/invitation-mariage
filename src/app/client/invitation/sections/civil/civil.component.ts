import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../../../config/wedding.config';
import { toCeremonyView } from '../../../../core/utils/ceremony.utils';

interface Swatch { name: string; hex: string }

@Component({
  selector: 'app-civil',
  templateUrl: './civil.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CivilComponent {
  readonly c = WEDDING_CONFIG;
  readonly info = toCeremonyView(WEDDING_CONFIG.civil);

  /** Exemples de couleurs autorisées (toutes les couleurs le sont, sauf blanc et beige). */
  readonly allowed: Swatch[] = [
    { name: 'Rouge', hex: '#c0392b' },
    { name: 'Orange', hex: '#e67e22' },
    { name: 'Jaune', hex: '#f4c430' },
    { name: 'Vert', hex: '#2e9e5b' },
    { name: 'Émeraude', hex: '#0b6e4f' },
    { name: 'Turquoise', hex: '#17a2a2' },
    { name: 'Bleu', hex: '#2e6fd8' },
    { name: 'Violet', hex: '#7d3c98' },
    { name: 'Fuchsia', hex: '#d63384' },
    { name: 'Rose', hex: '#f4a6bd' },
    { name: 'Bordeaux', hex: '#7b1e3a' },
    { name: 'Noir', hex: '#1f1b1a' },
  ];

  readonly forbidden: Swatch[] = [
    { name: 'Blanc', hex: '#ffffff' },
    { name: 'Beige', hex: '#dcc7a1' },
  ];
}
