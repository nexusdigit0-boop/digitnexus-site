# Mise en production

## Avant d'acheter ou brancher quoi que ce soit

```bash
npm run build
npm run verifier
```

## À fournir (bloquant pour un site propre)

- [ ] Nom de domaine acheté à votre nom (`digitnexus.com` appartient à quelqu'un d'autre).
- [ ] Mentions légales : forme juridique, RCCM, adresse, hébergeur (`src/app/mentions-legales/page.tsx`).
- [ ] Ville, horaires et liens des réseaux sociaux (`src/lib/site.ts`).
- [ ] Relire les promesses du site : délais, paiement 40 % / 60 %, attestation, formation en salle ou en ligne, tarifs.
- [ ] Accord écrit de chaque client affiché (dont la page Facebook « Agence transit »).
- [ ] Mboa Café et Néné Karité sont des marques d'exemple : vérifier que les noms sont libres.

## Héberger (au choix)

| Hébergeur | Ce qu'il faut faire |
|---|---|
| Vercel (actuel) | Settings → Domains : ajouter le domaine, puis variable `NEXT_PUBLIC_SITE_URL`. Vérifiez que l'offre choisie autorise un usage commercial. |
| cPanel / mutualisé | Envoyer **tout** le contenu de `out/` dans `public_html/`, y compris le fichier caché `.htaccess`. |
| VPS | Copier `out/`, adapter `deploy/nginx.conf`, activer HTTPS avec certbot. |

Hors Vercel, construisez avec le bon domaine : `NEXT_PUBLIC_SITE_URL=https://votre-domaine` puis `npm run build`.
Les statistiques Vercel ne fonctionnent que sur Vercel.

## Le jour de la mise en ligne

1. Ouvrir le site en HTTPS sur téléphone et ordinateur ; tester chaque formulaire (WhatsApp et Gmail).
2. Google Search Console : ajouter le domaine, envoyer `/sitemap.xml`.
3. Bing Webmaster Tools : idem (sert aussi à certains assistants IA).
4. Fiche Google Business Profile : même nom, même numéro, même site.
5. Mettre l'adresse du site sur toutes vos pages de réseaux sociaux.
6. Facultatif : brancher Supabase pour les J'aime et commentaires (voir README).

## Être trouvé sur Google

Le site est prêt techniquement, mais personne ne peut garantir une position. Ce qui fait la différence ensuite :
un domaine à vous, la fiche Google Business Profile avec des avis réels, un article utile par semaine ou par
quinzaine (`src/lib/blog.ts`) et des liens venant d'autres sites (partenaires, clients, presse).
