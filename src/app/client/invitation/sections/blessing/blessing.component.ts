import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../../../config/wedding.config';
import { toCeremonyView } from '../../../../core/utils/ceremony.utils';

@Component({
  selector: 'app-blessing',
  templateUrl: './blessing.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlessingComponent {
  readonly c = WEDDING_CONFIG;
  readonly info = toCeremonyView(WEDDING_CONFIG.blessing);
}
