/**
 * ============================================================================
 *  CONFIGURATION CENTRALISÉE DE L'INVITATION
 * ============================================================================
 *  C'est le SEUL fichier à modifier pour compléter les informations du mariage.
 *
 *  Tant qu'un champ est vide (''), l'invitation affiche « Bientôt communiqué »
 *  à la place : aucune information fictive n'est jamais affichée.
 *
 *  Formats attendus :
 *   - date     : 'AAAA-MM-JJ'            (ex. format : '2027-01-31')
 *   - time     : 'HH:mm' (24 h)           (ex. format : '14:30')
 *   - mapsUrl  : lien Google Maps complet (https://maps.app.goo.gl/...)
 *   - whatsapp : indicatif pays + numéro, chiffres uniquement, sans « + »,
 *                sans espaces ni zéro initial du numéro national.
 * ============================================================================
 */

export interface Person {
  firstName: string;
  lastName: string;
}

export interface CeremonyInfo {
  /** Date au format AAAA-MM-JJ — À COMPLÉTER */
  date: string;
  /** Heure au format HH:mm — À COMPLÉTER */
  time: string;
  /** Nom du lieu (mairie, église…) — À COMPLÉTER */
  venueName: string;
  /** Adresse postale — À COMPLÉTER */
  address: string;
  /** Lien Google Maps — À COMPLÉTER (le bouton « Itinéraire » n'apparaît que s'il est renseigné) */
  mapsUrl: string;
}

export type DrinkCategory = 'biere' | 'sucre' | 'autre';

export interface DrinkOption {
  id: string;
  label: string;
  /** Groupe d'affichage : bières, boissons sucrées, autre */
  category: DrinkCategory;
  /** Couleur du liquide dans l'illustration du verre */
  color: string;
  /** true : l'invité précise lui-même sa boisson */
  isOther?: boolean;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
}

export interface WeddingConfig {
  bride: Person;
  groom: Person;
  tagline: string;
  civil: CeremonyInfo;
  blessing: CeremonyInfo;
  /**
   * Date + heure ciblées par le compte à rebours, format 'AAAA-MM-JJTHH:mm'.
   * Laisser vide : le compte à rebours utilise alors automatiquement la date
   * et l'heure du mariage civil, dès qu'elles sont renseignées.
   */
  countdownTarget: string;
  whatsapp: {
    /** Numéro de réception des messages — À COMPLÉTER */
    number: string;
  };
  rsvp: {
    /** Nombre maximum de personnes par réponse */
    maxGuests: number;
  };
  drinks: DrinkOption[];
  photos: {
    hero: GalleryPhoto;
    civil: GalleryPhoto;
    blessing: GalleryPhoto;
    closing: GalleryPhoto;
    gallery: GalleryPhoto[];
  };
}

const COUPLE_ALT = 'Sffen et Gally';
const photo = (n: string, alt = COUPLE_ALT): GalleryPhoto => ({
  src: `images/couple/photo-${n}.jpg`,
  alt,
});

export const WEDDING_CONFIG: WeddingConfig = {
  bride: { firstName: 'Sffen', lastName: 'Binda' },
  groom: { firstName: 'Gally', lastName: 'Sapa' },
  tagline: 'Deux cœurs, une seule destinée, une nouvelle histoire commence...',

  // ----- MARIAGE CIVIL ------------------------------------------------------
  civil: {
    date: '', // À COMPLÉTER
    time: '', // À COMPLÉTER
    venueName: '', // À COMPLÉTER
    address: '', // À COMPLÉTER
    mapsUrl: '', // À COMPLÉTER
  },

  // ----- BÉNÉDICTION NUPTIALE ---------------------------------------------
  blessing: {
    date: '', // À COMPLÉTER
    time: '', // À COMPLÉTER
    venueName: '', // À COMPLÉTER
    address: '', // À COMPLÉTER
    mapsUrl: '', // À COMPLÉTER
  },

  // ----- COMPTE À REBOURS ---------------------------------------------------
  countdownTarget: '2027-02-11', // Jour du mariage (11 février 2027)

  // ----- WHATSAPP (Click to Chat, gratuit) ---------------------------------
  whatsapp: {
    number: '243851399928', // +243 851 399 928
  },

  rsvp: {
    maxGuests: 10,
  },

  drinks: [
    // --- Bières ---
    { id: 'castel', label: 'Castel', category: 'biere', color: '#e9b949' },
    { id: 'primus', label: 'Primus', category: 'biere', color: '#e3a92f' },
    { id: 'turbo', label: 'Turbo King', category: 'biere', color: '#4a2412' },
    { id: 'beaufort', label: 'Beaufort', category: 'biere', color: '#f0c75e' },
    { id: 'heineken', label: 'Heineken', category: 'biere', color: '#ebbd45' },
    { id: 'tiger', label: 'Tiger', category: 'biere', color: '#e6b23c' },
    { id: 'skol', label: 'Skol', category: 'biere', color: '#efc552' },
    { id: 'simba', label: 'Simba', category: 'biere', color: '#dda233' },
    { id: 'doppel', label: 'Doppel Munich', category: 'biere', color: '#5a2c14' },
    // --- Boissons sucrées ---
    { id: 'coca', label: 'Coca-Cola', category: 'sucre', color: '#5a1e14' },
    { id: 'fanta', label: 'Fanta', category: 'sucre', color: '#f08a24' },
    { id: 'sprite', label: 'Sprite', category: 'sucre', color: '#cfe8c4' },
    { id: 'vitalo', label: 'Vitalo', category: 'sucre', color: '#e4573d' },
    { id: 'bavaria', label: 'Bavaria', category: 'sucre', color: '#d9a441' },
    { id: 'maltina', label: 'Maltina', category: 'sucre', color: '#4f2614' },
    { id: 'eau', label: 'Eau minérale', category: 'sucre', color: '#cfe6f2' },
    // --- Autre (texte libre) ---
    { id: 'autre', label: 'Autre', category: 'autre', color: '#e9c9c4', isOther: true },
  ],

  photos: {
    hero: photo('03', 'Sffen et Gally, la bague de fiançailles au doigt'),
    civil: photo('16'),
    blessing: photo('02', 'Les mains de Sffen et Gally et la bague de fiançailles'),
    closing: photo('10', 'Sffen et Gally, souriants'),
    gallery: ['04', '07', '11', '13', '01', '14', '08', '15', '12'].map((n) => photo(n)),
  },
};
