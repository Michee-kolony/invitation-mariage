import { Injectable } from '@angular/core';

interface NetworkInformationLike {
  effectiveType?: string;
  saveData?: boolean;
}

/**
 * Détecte une connexion lente (2G) ou le mode « économie de données »
 * (API Network Information, disponible sur Chrome Android, le navigateur
 * le plus courant chez les invités sur mobile). Ailleurs : considéré rapide.
 */
@Injectable({ providedIn: 'root' })
export class NetworkService {
  readonly isSlow: boolean = (() => {
    const c = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
    return !!c && (c.saveData === true || /(^|-)2g$/.test(c.effectiveType ?? ''));
  })();
}
