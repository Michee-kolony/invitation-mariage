import { ChangeDetectionStrategy, Component, ElementRef, ViewChild } from '@angular/core';
import { WEDDING_CONFIG } from '../../../../config/wedding.config';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styles: `
    .track { scrollbar-width: none; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; }
    .track::-webkit-scrollbar { display: none; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryComponent {
  @ViewChild('track') track?: ElementRef<HTMLElement>;
  readonly photos = WEDDING_CONFIG.photos.gallery;

  scroll(direction: 1 | -1): void {
    const el = this.track?.nativeElement;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' });
  }
}
