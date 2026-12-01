import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Output, ViewChild, inject } from '@angular/core';
import { WEDDING_CONFIG } from '../../../../config/wedding.config';

type CoverState = 'closed' | 'opening';

/** Couverture plein écran : l'enveloppe s'ouvre et révèle l'invitation. */
@Component({
  selector: 'app-cover',
  templateUrl: './cover.component.html',
  styleUrl: './cover.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CoverComponent implements AfterViewInit {
  @Output() opened = new EventEmitter<void>();
  @ViewChild('openBtn') openBtn?: ElementRef<HTMLButtonElement>;

  readonly c = WEDDING_CONFIG;
  state: CoverState = 'closed';

  private readonly cdr = inject(ChangeDetectorRef);

  ngAfterViewInit(): void {
    this.openBtn?.nativeElement.focus({ preventScroll: true });
  }

  open(): void {
    if (this.state !== 'closed') return;
    this.state = 'opening';
    this.cdr.markForCheck();

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => this.opened.emit(), reduce ? 50 : 2300);
  }
}
