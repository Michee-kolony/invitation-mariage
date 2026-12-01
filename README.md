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

## Commandes

```bash
npm start          # développement : http://localhost:4200
npm run build      # production : dist/invitation/browser
npx ng test        # tests unitaires
```
