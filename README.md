# Invitation de mariage — Sffen Binda & Gally Sapa

Invitation numérique (Angular 18 + Tailwind), pensée d'abord pour le téléphone.

## Compléter les informations

Tout se règle dans **un seul fichier** : `src/app/config/wedding.config.ts`.

| Champ | Format | Effet tant qu'il est vide |
|---|---|---|
| `civil.date` / `blessing.date` | `'AAAA-MM-JJ'` | « Bientôt communiqué » |
| `civil.time` / `blessing.time` | `'HH:mm'` | « Bientôt communiqué » |
| `venueName`, `address` | texte | « Bientôt communiqué » |
| `mapsUrl` | lien Google Maps | pas de bouton « Voir l'itinéraire » |
| `countdownTarget` | `'AAAA-MM-JJTHH:mm'` (optionnel) | utilise la date/heure du mariage civil, sinon message d'attente |
| `whatsapp.number` | indicatif + numéro, chiffres uniquement | boutons WhatsApp désactivés |

## WhatsApp

Les boutons utilisent uniquement le lien officiel gratuit **Click to Chat**
(`https://wa.me/NUMERO?text=...`). Le message est préparé, puis c'est l'invité
qui appuie sur « Envoyer » dans WhatsApp : rien n'est envoyé automatiquement.

## Confirmations de présence (RSVP)

Version actuelle : la réponse est préparée dans WhatsApp (aucun serveur, aucun stockage).
Pour enregistrer les réponses dans une API plus tard, créez une classe qui implémente
`RsvpGateway` (`src/app/core/rsvp/rsvp.model.ts`) et remplacez
`WhatsappRsvpGateway` dans `src/app/app.module.ts`. Le formulaire n'a pas à changer.

## Performances (connexions lentes / 2G)

- Icônes en SVG intégrées (plus de Font Awesome par CDN) et polices hébergées dans `public/fonts`.
- Photos en WebP 480/800 px (`photo-XX-480.webp`, `photo-XX-800.webp`) générées à partir de
  `photo-XX.jpg` ; la version 480 px est forcée en 2G ou en mode économie de données.
  Si vous changez une photo, régénérez ces deux fichiers WebP.
- L'outil PDF n'est chargé qu'au clic sur « Télécharger mon invitation ».
- Service worker : après la première visite, l'invitation s'ouvre instantanément, même hors ligne.

**À l'hébergement :** servez le site en HTTPS (obligatoire pour le service worker) avec la
compression gzip ou brotli activée (c'est le cas par défaut sur Netlify, Vercel, Firebase
Hosting, Cloudflare Pages). Sans compression, le chargement est deux fois plus long.

## Commandes

```bash
npm start          # développement : http://localhost:4200
npm run build      # production : dist/invitation/browser
npx ng test        # tests unitaires
```
