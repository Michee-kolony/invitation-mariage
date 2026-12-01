import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

interface Leaf { x: number; y: number; a: number; s: number; tone: string }
interface Rose { x: number; y: number; r: number }

const SAGE = '#a9b59b';
const SAGE_DARK = '#8c9a7e';
const OLIVE = '#c2c9b2';

/** Feuilles le long de la tige horizontale du coin (miroir pour la tige verticale). */
const TOP_LEAVES: Leaf[] = [
  { x: 52, y: 20, a: -38, s: 1.15, tone: SAGE },
  { x: 66, y: 19, a: 32, s: 1.05, tone: SAGE_DARK },
  { x: 96, y: 16, a: -30, s: 1, tone: OLIVE },
  { x: 118, y: 16, a: 28, s: 0.9, tone: SAGE },
  { x: 142, y: 17, a: -26, s: 0.8, tone: SAGE_DARK },
  { x: 166, y: 19, a: 24, s: 0.7, tone: OLIVE },
  { x: 188, y: 21, a: -20, s: 0.55, tone: SAGE },
];

const mirror = (l: Leaf): Leaf => ({ ...l, x: l.y, y: l.x, a: 90 - l.a });

function wreathLeaves(): Leaf[] {
  const out: Leaf[] = [];
  const tones = [SAGE, SAGE_DARK, OLIVE];
  for (let i = 0; i < 30; i++) {
    const deg = -90 + i * 12;
    if (deg > 60 && deg < 120) continue; // ouverture en bas pour les roses
    const rad = (deg * Math.PI) / 180;
    const side = i % 2 ? 1 : -1;
    out.push({
      x: 100 + Math.cos(rad) * 78,
      y: 100 + Math.sin(rad) * 78,
      a: deg + 90 + side * 40,
      s: 0.75,
      tone: tones[i % 3],
    });
  }
  return out;
}

/**
 * Ornement floral vectoriel (léger, net à toutes les tailles).
 *  - corner  : bouquet d'angle (à pivoter/retourner via CSS)
 *  - divider : séparateur horizontal
 *  - wreath  : couronne circulaire
 */
@Component({
  selector: 'app-floral',
  templateUrl: './floral.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', class: 'block pointer-events-none' },
})
export class FloralComponent {
  @Input() variant: 'corner' | 'divider' | 'wreath' = 'divider';

  readonly petals = [0, 72, 144, 216, 288];

  readonly cornerLeaves = [...TOP_LEAVES, ...TOP_LEAVES.map(mirror)];
  readonly cornerRoses: Rose[] = [
    { x: 34, y: 34, r: 17 },
    { x: 74, y: 26, r: 10 },
    { x: 26, y: 74, r: 10 },
  ];
  readonly cornerBuds: Rose[] = [
    { x: 108, y: 20, r: 4.5 },
    { x: 20, y: 108, r: 4.5 },
    { x: 58, y: 52, r: 3.5 },
  ];

  readonly dividerLeaves: Leaf[] = [
    { x: 106, y: 20, a: 200, s: 0.8, tone: SAGE },
    { x: 102, y: 20, a: 160, s: 0.7, tone: SAGE_DARK },
    { x: 134, y: 20, a: -20, s: 0.8, tone: SAGE },
    { x: 138, y: 20, a: 20, s: 0.7, tone: SAGE_DARK },
  ];

  readonly wreathLeaves = wreathLeaves();
  readonly wreathRoses: Rose[] = [
    { x: 100, y: 178, r: 13 },
    { x: 78, y: 172, r: 8.5 },
    { x: 122, y: 172, r: 8.5 },
  ];

  leafTransform(l: Leaf): string {
    return `translate(${l.x} ${l.y}) rotate(${l.a}) scale(${l.s})`;
  }

  roseTransform(r: Rose): string {
    return `translate(${r.x} ${r.y}) scale(${r.r / 10})`;
  }
}
