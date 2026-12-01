import { ChangeDetectionStrategy, ChangeDetectorRef, Component, NgZone, OnDestroy, OnInit, inject } from '@angular/core';
import { WEDDING_CONFIG } from '../../../../config/wedding.config';
import { combineDateTime, formatFrenchDate, parseDateTime } from '../../../../core/utils/date.utils';

interface TimeUnit { label: string; value: string }

/**
 * Compte à rebours jusqu'au mariage.
 * Cible : `countdownTarget` de la configuration, sinon date + heure du mariage civil.
 * Tant qu'aucune date n'est renseignée, un message d'attente est affiché.
 */
@Component({
  selector: 'app-countdown',
  templateUrl: './countdown.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountdownComponent implements OnInit, OnDestroy {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly zone = inject(NgZone);
  private timer?: ReturnType<typeof setInterval>;

  readonly target: Date | null =
    parseDateTime(WEDDING_CONFIG.countdownTarget) ??
    combineDateTime(WEDDING_CONFIG.civil.date, WEDDING_CONFIG.civil.time);

  readonly targetLabel = formatFrenchDate(this.target);

  units: TimeUnit[] = this.compute();
  isPast = false;

  ngOnInit(): void {
    if (!this.target) return;
    // Hors de la zone Angular : on ne rafraîchit que ce composant chaque seconde.
    this.zone.runOutsideAngular(() => {
      this.timer = setInterval(() => {
        this.units = this.compute();
        this.cdr.detectChanges();
        if (this.isPast) clearInterval(this.timer);
      }, 1000);
    });
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

  private compute(): TimeUnit[] {
    const pad = (n: number) => String(n).padStart(2, '0');
    let diff = this.target ? Math.max(0, this.target.getTime() - Date.now()) : 0;
    this.isPast = !!this.target && diff === 0;

    const days = Math.floor(diff / 86_400_000);
    diff -= days * 86_400_000;
    const hours = Math.floor(diff / 3_600_000);
    diff -= hours * 3_600_000;
    const minutes = Math.floor(diff / 60_000);
    const seconds = Math.floor((diff - minutes * 60_000) / 1000);

    const blank = '--';
    return [
      { label: days > 1 ? 'Jours' : 'Jour', value: this.target ? pad(days) : blank },
      { label: hours > 1 ? 'Heures' : 'Heure', value: this.target ? pad(hours) : blank },
      { label: 'Minutes', value: this.target ? pad(minutes) : blank },
      { label: 'Secondes', value: this.target ? pad(seconds) : blank },
    ];
  }
}
