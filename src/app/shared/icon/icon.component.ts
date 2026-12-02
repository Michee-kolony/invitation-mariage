import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { IconDefinition } from '@fortawesome/fontawesome-common-types';
import {
  faArrowLeft, faArrowRight, faBan, faBeerMugEmpty, faChampagneGlasses, faChevronDown, faChurch,
  faCircleCheck, faDove, faEnvelopeOpenText, faFeatherPointed, faFileArrowDown, faGlassWater, faHeart,
  faLandmark, faLocationDot, faMapLocationDot, faMinus, faPhone, faPlus, faQuoteLeft, faSpinner,
} from '@fortawesome/free-solid-svg-icons';
import { faCalendar, faClock, faEnvelopeOpen, faFaceSadTear } from '@fortawesome/free-regular-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

/**
 * Icônes Font Awesome Free (licence CC BY 4.0) intégrées en SVG.
 * Seules les icônes listées ici sont incluses : pas de police d'icônes ni de CDN
 * à télécharger, ce qui économise ~250 Ko sur les connexions lentes.
 */
const ICONS: Record<string, IconDefinition> = {
  'arrow-left': faArrowLeft,
  'arrow-right': faArrowRight,
  ban: faBan,
  'beer-mug-empty': faBeerMugEmpty,
  calendar: faCalendar,
  'champagne-glasses': faChampagneGlasses,
  'chevron-down': faChevronDown,
  church: faChurch,
  'circle-check': faCircleCheck,
  clock: faClock,
  dove: faDove,
  'envelope-open': faEnvelopeOpen,
  'envelope-open-text': faEnvelopeOpenText,
  'face-sad-tear': faFaceSadTear,
  'feather-pointed': faFeatherPointed,
  'file-arrow-down': faFileArrowDown,
  'glass-water': faGlassWater,
  heart: faHeart,
  landmark: faLandmark,
  'location-dot': faLocationDot,
  'map-location-dot': faMapLocationDot,
  minus: faMinus,
  phone: faPhone,
  plus: faPlus,
  'quote-left': faQuoteLeft,
  spinner: faSpinner,
  whatsapp: faWhatsapp,
};

export type IconName = keyof typeof ICONS;

/** Usage : <app-icon name="heart" class="text-xl" /> — hérite de la couleur et de la taille du texte. */
@Component({
  selector: 'app-icon',
  template: `<svg [attr.viewBox]="viewBox" class="h-[1em] w-auto overflow-visible" [class.animate-spin]="spin"
                  fill="currentColor" aria-hidden="true" focusable="false"><path [attr.d]="path" /></svg>`,
  host: { class: 'inline-flex items-center justify-center align-[-0.125em] leading-none', 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  @Input({ required: true }) name!: string;
  @Input() spin = false;

  private get def(): IconDefinition | undefined {
    return ICONS[this.name];
  }

  get viewBox(): string {
    const d = this.def;
    return d ? `0 0 ${d.icon[0]} ${d.icon[1]}` : '0 0 0 0';
  }

  get path(): string {
    const p = this.def?.icon[4];
    return Array.isArray(p) ? p.join(' ') : (p ?? '');
  }
}
