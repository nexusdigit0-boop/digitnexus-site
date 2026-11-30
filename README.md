# Site vitrine Digit Nexus

Site officiel de **Digit Nexus**, construit avec **Next.js + React + TypeScript** et exporté en **site statique**.
Le code est entièrement écrit à la main : aucun WordPress, aucun constructeur de site.

## Lancer le projet

```bash
npm install        # une seule fois
npm run dev        # développement : http://localhost:3000
npm run build      # produit le dossier out/ (le site final)
npm start          # prévisualise le dossier out/
```

## Où modifier quoi

| Je veux changer…                         | Fichier                         |
|------------------------------------------|---------------------------------|
| Téléphone, e-mail, domaine, réseaux, ville | `src/lib/site.ts`             |
| Les services (et leurs pages)            | `src/lib/services.ts`           |
| Les réalisations                         | `src/lib/projects.ts`           |
| Couleurs, polices, espacements           | `src/app/globals.css` (`:root`) |
| La page d'accueil                        | `src/app/page.tsx`              |
| Les images                               | `public/images/`                |

Ajouter un service dans `services.ts` crée automatiquement sa page `/services/<slug>/`,
l'ajoute au menu du footer, au formulaire de contact et au sitemap.

## Hébergement : partout

`npm run build` produit `out/`, de simples fichiers HTML/CSS/JS. On peut le mettre :

- **Vercel**, **Netlify** ou **Cloudflare Pages** (gratuits) : connecter le dépôt GitHub, commande `npm run build`, dossier `out`.
- **Hébergement mutualisé / cPanel** : envoyer le contenu de `out/` dans `public_html/`.
- **VPS** (Nginx / Apache) : servir le dossier `out/`.

Changer d'hébergeur = déplacer un dossier. Aucun verrouillage.

## Référencement Google : checklist de mise en ligne

1. Mettre le vrai domaine dans `src/lib/site.ts` (`url`), puis rebuild.
2. Brancher le domaine sur l'hébergeur (HTTPS automatique).
3. Créer la propriété dans **Google Search Console**, coller le code de vérification dans `src/app/layout.tsx` (`verification`).
4. Envoyer `https://<domaine>/sitemap.xml` dans Search Console.
5. Créer la fiche **Google Business Profile** (même nom, téléphone, site).
6. Renseigner `city` et les réseaux sociaux dans `site.ts` (signaux pour Google).
7. Partager le site sur tous vos réseaux et publier régulièrement.

Déjà intégré : titres et descriptions par page, URL canoniques, Open Graph (aperçus WhatsApp/Facebook),
données structurées Schema.org (Organization, Service, Breadcrumb), `sitemap.xml`, `robots.txt`,
police auto-hébergée, images optimisées, site responsive et accessible.

## À compléter

- `site.ts` : domaine définitif, ville, horaires, liens des réseaux sociaux.
- `mentions-legales` : forme juridique, RCCM, adresse, hébergeur.
- `projects.ts` : vos projets clients (avec leur accord).
