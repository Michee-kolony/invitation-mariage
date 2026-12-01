import { Injectable } from '@angular/core';

/**
 * Mémorise (en mémoire uniquement, le temps de la visite) le nom saisi par
 * l'invité, pour qu'il n'ait pas à le retaper entre la section boissons et
 * la confirmation de présence.
 */
@Injectable({ providedIn: 'root' })
export class GuestService {
  name = '';
}
