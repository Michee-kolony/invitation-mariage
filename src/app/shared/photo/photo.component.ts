import { ChangeDetectionStrategy, Component, Input, inject } from '@angular/core';
import { GalleryPhoto } from '../../config/wedding.config';
import { NetworkService } from '../../core/services/network.service';

/**
 * Photo optimisée : WebP en 480 px / 800 px selon l'écran (JPEG en secours),
 * chargement différé hors écran, et toujours la version légère en 2G.
 *
 * Les fichiers WebP sont attendus à côté du JPEG :
 *   photo-03.jpg  ->  photo-03-480.webp, photo-03-800.webp
 */
@Component({
  selector: 'app-photo',
  template: `
    <picture class="contents">
      <source type="image/webp" [attr.srcset]="srcset" [attr.sizes]="sizes" />
      <img [src]="photo.src" [alt]="photo.alt" width="800" height="1200" [class]="imgClass"
           [attr.loading]="priority ? 'eager' : 'lazy'" [attr.fetchpriority]="priority ? 'high' : null"
           decoding="async" />
    </picture>
  `,
  host: { class: 'contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhotoComponent {
  @Input({ required: true }) photo!: GalleryPhoto;
  /** Largeur d'affichage, ex. '(min-width: 768px) 300px, 72vw' */
  @Input() sizes = '100vw';
  @Input() imgClass = '';
  /** Photo visible dès l'ouverture : chargée en priorité */
  @Input() priority = false;

  private readonly slow = inject(NetworkService).isSlow;

  get srcset(): string {
    const base = this.photo.src.replace(/\.(jpe?g|png)$/i, '');
    return this.slow ? `${base}-480.webp 480w` : `${base}-480.webp 480w, ${base}-800.webp 800w`;
  }
}
