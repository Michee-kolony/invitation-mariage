import { Injectable } from '@angular/core';
import { WEDDING_CONFIG } from '../../config/wedding.config';
import { toCeremonyView, CeremonyView } from '../utils/ceremony.utils';

/** Format A5 portrait (148 × 210 mm), dessiné à ~210 dpi. */
const W = 1240;
const H = 1754;

const C = {
  ink: '#4a3b32',
  inkSoft: '#6f5d50',
  gold: '#b8955a',
  goldDark: '#8a6a3c',
  blush: '#c98f87',
  ivory: '#fbf7f0',
};

const SERIF = '"Cormorant Garamond", Georgia, serif';
const SCRIPT = '"Great Vibes", Georgia, serif';
const SANS = 'Jost, system-ui, sans-serif';

/**
 * Génère l'invitation personnalisée (nom de l'invité) en PDF, entièrement
 * dans le navigateur : rien n'est envoyé à un serveur.
 */
@Injectable({ providedIn: 'root' })
export class InvitationPdfService {
  async download(guestName: string): Promise<void> {
    const name = guestName.trim();
    const canvas = await this.render(name);
    const { jsPDF } = await import('jspdf'); // chargé uniquement au clic

    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a5', compress: true });
    pdf.setProperties({
      title: `Invitation au mariage de Sffen & Gally — ${name}`,
      subject: 'Invitation de mariage',
    });
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 148, 210);
    pdf.save(`Invitation-Sffen-Gally-${this.slug(name)}.pdf`);
  }

  // ---------------------------------------------------------------------------

  private async render(guest: string): Promise<HTMLCanvasElement> {
    const c = WEDDING_CONFIG;
    await this.loadFonts();
    const [photo, corner, wreath, divider] = await Promise.all([
      this.loadImage(c.photos.hero.src),
      this.svgImage('corner'),
      this.svgImage('wreath'),
      this.svgImage('divider'),
    ]);

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Fond papier ivoire
    const bg = ctx.createRadialGradient(W / 2, H * 0.35, 80, W / 2, H * 0.45, H * 0.8);
    bg.addColorStop(0, '#fffdf9');
    bg.addColorStop(0.55, '#f9f1e4');
    bg.addColorStop(1, '#efdfc6');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Double filet doré
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 2;
    this.roundRect(ctx, 44, 44, W - 88, H - 88, 28);
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1.2;
    this.roundRect(ctx, 60, 60, W - 120, H - 120, 20);
    ctx.globalAlpha = 1;

    // Bouquets d'angle
    if (corner) {
      const s = 300;
      this.drawFlipped(ctx, corner, 20, 20, s, 1, 1);
      this.drawFlipped(ctx, corner, W - 20, 20, s, -1, 1);
      this.drawFlipped(ctx, corner, 20, H - 20, s, 1, -1);
      this.drawFlipped(ctx, corner, W - 20, H - 20, s, -1, -1);
    }

    // En-tête personnalisé
    this.text(ctx, 'INVITATION PERSONNELLE', W / 2, 190, `500 22px ${SANS}`, C.goldDark, 9);
    this.text(ctx, 'Préparée avec amour pour', W / 2, 252, `italic 400 38px ${SERIF}`, C.inkSoft);
    const nameSize = this.fitSize(ctx, guest, SCRIPT, 112, 900);
    this.text(ctx, guest, W / 2, 360, `400 ${nameSize}px ${SCRIPT}`, this.gilded(ctx, 360, nameSize));
    if (divider) ctx.drawImage(divider, W / 2 - 170, 392, 340, 57);

    // Photo dans sa couronne
    const cy = 620;
    const r = 140;
    if (wreath) ctx.drawImage(wreath, W / 2 - r * 1.36, cy - r * 1.36, r * 2.72, r * 2.72);
    if (photo) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(W / 2, cy, r, 0, Math.PI * 2);
      ctx.clip();
      const scale = (r * 2) / photo.width;
      const ph = photo.height * scale;
      ctx.drawImage(photo, W / 2 - r, cy - ph * 0.42, r * 2, ph);
      ctx.restore();
    }

    // Couple
    const coupleY = 930;
    this.text(ctx, `${c.bride.firstName} & ${c.groom.firstName}`, W / 2, coupleY, `400 104px ${SCRIPT}`, this.gilded(ctx, coupleY, 104));
    this.text(
      ctx,
      `${c.bride.firstName} ${c.bride.lastName}  ·  ${c.groom.firstName} ${c.groom.lastName}`.toUpperCase(),
      W / 2, coupleY + 58, `400 21px ${SANS}`, C.inkSoft, 7,
    );
    this.paragraph(
      ctx,
      'ont la joie de vous convier à la célébration de leur union : le mariage civil et la bénédiction nuptiale.',
      W / 2, coupleY + 125, 820, 46, `italic 400 36px ${SERIF}`, C.ink,
    );

    // Deux célébrations
    const top = 1185;
    ctx.strokeStyle = C.gold;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(W / 2, top - 10);
    ctx.lineTo(W / 2, top + 215);
    ctx.stroke();
    ctx.globalAlpha = 1;
    this.ceremony(ctx, 'Le mariage civil', toCeremonyView(c.civil), W / 2 - 250, top);
    this.ceremony(ctx, 'La bénédiction nuptiale', toCeremonyView(c.blessing), W / 2 + 250, top);

    // Dress code
    const dcY = 1430;
    ctx.fillStyle = 'rgba(255,253,249,0.75)';
    ctx.strokeStyle = 'rgba(184,149,90,0.45)';
    ctx.lineWidth = 1.5;
    this.roundRect(ctx, W / 2 - 390, dcY, 780, 118, 59, true);
    this.text(ctx, 'DRESS CODE DU MARIAGE CIVIL', W / 2, dcY + 38, `500 18px ${SANS}`, C.goldDark, 6);
    const rainbow = ctx.createLinearGradient(W / 2 - 150, 0, W / 2 + 150, 0);
    ['#c0392b', '#e67e22', '#e0b020', '#2e9e5b', '#17a2a2', '#2e6fd8', '#7d3c98', '#d63384'].forEach((col, i, a) =>
      rainbow.addColorStop(i / (a.length - 1), col),
    );
    this.text(ctx, 'MULTICOLORE', W / 2, dcY + 80, `600 38px ${SERIF}`, rainbow, 6);
    this.text(ctx, 'Blanc et beige strictement interdits', W / 2, dcY + 107, `italic 400 24px ${SERIF}`, '#8c2f26');

    // Restriction : enfants
    this.text(ctx, 'Les enfants de moins de 14 ans ne sont pas admis', W / 2, dcY + 150, `italic 400 26px ${SERIF}`, '#8c2f26');
    this.text(ctx, 'Perdus ? Appelez le +243 827 813 511', W / 2, dcY + 180, `500 20px ${SANS}`, C.goldDark, 2);

    // Signature
    this.text(ctx, `« ${c.tagline} »`, W / 2, 1645, `italic 400 26px ${SERIF}`, C.inkSoft);
    this.text(ctx, 'Avec amour, Sffen & Gally', W / 2, 1678, `400 36px ${SCRIPT}`, C.goldDark);

    return canvas;
  }

  private ceremony(ctx: CanvasRenderingContext2D, title: string, v: CeremonyView, x: number, y: number): void {
    const pending = 'Bientôt communiqué';
    this.text(ctx, title, x, y + 20, `500 38px ${SERIF}`, C.ink);
    const rows: [string, string][] = [
      ['DATE', v.date || pending],
      ['HEURE', v.time || pending],
      ['LIEU', [v.venueName, v.address].filter(Boolean).join(', ') || pending],
    ];
    let yy = y + 72;
    for (const [label, value] of rows) {
      this.text(ctx, label, x, yy, `500 16px ${SANS}`, C.goldDark, 5);
      const isPending = value === pending;
      const used = this.paragraph(ctx, value, x, yy + 32, 430, 30,
        `${isPending ? 'italic ' : ''}400 27px ${SERIF}`, isPending ? 'rgba(111,93,80,0.75)' : C.ink, 2);
      yy += 32 + used + 34;
    }
  }

  // ----------------------------- Outils de dessin -----------------------------

  private text(
    ctx: CanvasRenderingContext2D, value: string, x: number, y: number, font: string,
    fill: string | CanvasGradient, letterSpacing = 0,
  ): void {
    ctx.font = font;
    ctx.fillStyle = fill;
    if (!letterSpacing) {
      ctx.fillText(value, x, y);
      return;
    }
    // Espacement des lettres, compatible avec tous les navigateurs
    const chars = [...value];
    const total = chars.reduce((w, ch) => w + ctx.measureText(ch).width, 0) + letterSpacing * (chars.length - 1);
    let cx = x - total / 2;
    ctx.textAlign = 'left';
    for (const ch of chars) {
      ctx.fillText(ch, cx, y);
      cx += ctx.measureText(ch).width + letterSpacing;
    }
    ctx.textAlign = 'center';
  }

  /** Texte centré sur plusieurs lignes ; renvoie la hauteur utilisée. */
  private paragraph(
    ctx: CanvasRenderingContext2D, value: string, x: number, y: number, maxWidth: number,
    lineHeight: number, font: string, fill: string, maxLines = 4,
  ): number {
    ctx.font = font;
    ctx.fillStyle = fill;
    const lines: string[] = [];
    let line = '';
    for (const word of value.split(/\s+/)) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    const shown = lines.slice(0, maxLines);
    if (lines.length > maxLines) shown[maxLines - 1] += '…';
    shown.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
    return (shown.length - 1) * lineHeight;
  }

  private fitSize(ctx: CanvasRenderingContext2D, value: string, family: string, start: number, maxWidth: number): number {
    let size = start;
    do {
      ctx.font = `400 ${size}px ${family}`;
      if (ctx.measureText(value).width <= maxWidth) break;
      size -= 4;
    } while (size > 40);
    return size;
  }

  private gilded(ctx: CanvasRenderingContext2D, baseline: number, size: number): CanvasGradient {
    const g = ctx.createLinearGradient(W / 2 - 400, baseline - size, W / 2 + 400, baseline);
    g.addColorStop(0, '#8a6a3c');
    g.addColorStop(0.35, '#b8955a');
    g.addColorStop(0.5, '#d4b47a');
    g.addColorStop(0.65, '#b8955a');
    g.addColorStop(1, '#8a6a3c');
    return g;
  }

  private roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill = false): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) ctx.fill();
    ctx.stroke();
  }

  private drawFlipped(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, size: number, sx: 1 | -1, sy: 1 | -1): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.drawImage(img, 0, 0, size, size);
    ctx.restore();
  }

  // ----------------------------- Ressources -----------------------------------

  private async loadFonts(): Promise<void> {
    if (!document.fonts) return;
    await Promise.all(
      [
        `400 40px ${SCRIPT}`,
        `400 30px ${SERIF}`,
        `500 30px ${SERIF}`,
        `600 30px ${SERIF}`,
        `italic 400 30px ${SERIF}`,
        `400 20px ${SANS}`,
        `500 20px ${SANS}`,
      ].map((f) => document.fonts.load(f).catch(() => [])),
    );
  }

  private loadImage(src: string): Promise<HTMLImageElement | null> {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  /** Réutilise les ornements floraux déjà affichés dans la page. */
  private svgImage(variant: 'corner' | 'wreath' | 'divider'): Promise<HTMLImageElement | null> {
    const svg = document.querySelector<SVGSVGElement>(`svg[data-variant="${variant}"]`);
    if (!svg) return Promise.resolve(null);
    const clone = svg.cloneNode(true) as SVGSVGElement;
    const [, , vw, vh] = (clone.getAttribute('viewBox') ?? '0 0 200 200').split(' ').map(Number);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(vw * 4));
    clone.setAttribute('height', String(vh * 4));
    const markup = new XMLSerializer().serializeToString(clone);
    return this.loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`);
  }

  private slug(name: string): string {
    return (
      name
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 40) || 'invite'
    );
  }
}
