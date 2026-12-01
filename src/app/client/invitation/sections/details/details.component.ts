import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WEDDING_CONFIG } from '../../../../config/wedding.config';
import { CeremonyView, toCeremonyView } from '../../../../core/utils/ceremony.utils';

interface DetailCard {
  title: string;
  icon: string;
  view: CeremonyView;
}

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailsComponent {
  readonly cards: DetailCard[] = [
    { title: 'Le mariage civil', icon: 'fa-landmark', view: toCeremonyView(WEDDING_CONFIG.civil) },
    { title: 'La bénédiction nuptiale', icon: 'fa-church', view: toCeremonyView(WEDDING_CONFIG.blessing) },
  ];

  readonly pending = 'Bientôt communiqué';
}
