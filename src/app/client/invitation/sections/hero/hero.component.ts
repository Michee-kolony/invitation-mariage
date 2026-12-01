import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../../../config/wedding.config';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  readonly c = WEDDING_CONFIG;

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
