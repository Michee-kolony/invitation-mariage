import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../../../config/wedding.config';

@Component({
  selector: 'app-closing',
  templateUrl: './closing.component.html',
  styleUrl: './closing.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClosingComponent {
  readonly c = WEDDING_CONFIG;
  /** Pétales qui tombent doucement (position horizontale, délai, durée, taille). */
  readonly petals = [
    { left: 8, delay: 0, duration: 14, size: 12 },
    { left: 22, delay: 5, duration: 17, size: 9 },
    { left: 41, delay: 2, duration: 15, size: 11 },
    { left: 63, delay: 7, duration: 18, size: 8 },
    { left: 78, delay: 1, duration: 16, size: 12 },
    { left: 92, delay: 9, duration: 19, size: 9 },
  ];
}
