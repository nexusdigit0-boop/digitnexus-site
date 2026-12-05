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
| **Les photos du site**                   | `src/lib/images.ts`             |
| Téléphone, e-mail, domaine, réseaux, ville | `src/lib/site.ts`             |
| Chiffres clés, logos clients, FAQ, outils | `src/lib/site.ts`              |
| Les services (et leurs pages)            | `src/lib/services.ts`           |
| Titre, besoins et FAQ de chaque service  | `src/lib/serviceDetails.ts`     |
| La mise en page de chaque service        | `src/components/ServiceBlocks.tsx` |
| La vidéo d'accueil et ses textes         | `src/lib/images.ts` (`heroVideo`) |
| Les articles du blog                     | `src/lib/blog.ts`               |
| Les réalisations                         | `src/lib/projects.ts`           |
| Couleurs, polices, espacements           | `src/app/globals.css` (`:root`) |
| La page d'accueil                        | `src/app/page.tsx`              |
| Les images                               | `public/images/`                |

Ajouter un service dans `services.ts` crée automatiquement sa page `/services/<slug>/`,
l'ajoute au menu du footer, au formulaire de contact et au sitemap.

## Mettre vos propres photos

1. Copiez la photo dans `public/images/mes-photos/` (nom sans espace ni accent, ~1600 px de large, < 400 Ko).
2. Dans `src/lib/images.ts`, à l'emplacement voulu, remplacez :
   ```ts
   src: "/images/photos/equipe-afrique.webp",
   ```
   par :
   ```ts
   src: "/images/mes-photos/ma-photo.jpg",
   ```
   puis changez `alt` (description de la photo) et mettez `credit: null`.
3. `git add .` → `git commit -m "Mes photos"` → `git push` : Vercel met le site à jour.

Les photos actuelles viennent d'Unsplash (licence gratuite, usage commercial autorisé) ; leurs liens sont listés
automatiquement dans les mentions légales.

## Activer les « J'aime » et les commentaires (Supabase, offre gratuite)

1. Créez un compte et un projet sur https://supabase.com.
2. Ouvrez **SQL Editor**, collez le contenu de `supabase/likes.sql`, cliquez sur **Run**.
3. Dans Supabase, copiez l'**URL du projet** et la clé publique **anon / publishable** (jamais la clé `secret` ou `service_role`).
4. Dans Vercel : **Settings → Environment Variables**, ajoutez `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Vercel : **Deployments → Redeploy**.

Les commentaires restent cachés tant que vous ne les validez pas : **Table Editor → `project_comments` → `approved` = true**. Un nouveau travail ajouté au site n'a rien à déclarer dans la base.
Limite : sans comptes utilisateurs, une personne déterminée peut ajouter plusieurs « J'aime ».
Les projets gratuits Supabase peuvent être mis en pause après une période d'inactivité.

## Hébergement : partout

`npm run build` produit `out/`, de simples fichiers HTML/CSS/JS. On peut le mettre :

- **Vercel**, **Netlify** ou **Cloudflare Pages** (gratuits) : connecter le dépôt GitHub, commande `npm run build`, dossier `out`.
- **Hébergement mutualisé / cPanel** : envoyer le contenu de `out/` dans `public_html/`.
- **VPS** (Nginx / Apache) : servir le dossier `out/`.

Changer d'hébergeur = déplacer un dossier. Aucun verrouillage.

## Référencement (Google, Bing, assistants IA) et monitoring

Déjà en place : page « À propos » ciblant « agence digitale au Cameroun », données Schema.org (Organization, Service, FAQPage,
BlogPosting, Breadcrumb), `llms.txt` (résumé pour ChatGPT, Claude, Perplexity, Gemini), `robots.txt` ouvert aux
robots IA, images adaptées à l'écran (480/960/1600 px), en-têtes de cache et de sécurité (`vercel.json`),
statistiques et mesure de vitesse Vercel (à activer dans le tableau de bord), script IndexNow (`npm run indexnow`).

Variables d'environnement Vercel (Settings → Environment Variables) :

| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Votre domaine définitif, ex. `https://digitnexus.cm` (sinon l'adresse vercel.app est utilisée) |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | Code de vérification Google Search Console |
| `NEXT_PUBLIC_BING_VERIFICATION` | Code de vérification Bing Webmaster Tools |

⚠️ `digitnexus.com` appartient à quelqu'un d'autre : choisissez et achetez un autre domaine.

## Référencement Google : checklist de mise en ligne

1. Mettre le vrai domaine dans `NEXT_PUBLIC_SITE_URL` (Vercel), puis redéployer.
2. Brancher le domaine sur l'hébergeur (HTTPS automatique).
3. Créer la propriété dans **Google Search Console**, coller le code de vérification dans `src/app/layout.tsx` (`verification`).
4. Envoyer `https://<domaine>/sitemap.xml` dans Search Console.
5. Créer la fiche **Google Business Profile** (même nom, téléphone, site).
6. Renseigner `city` et les réseaux sociaux dans `site.ts` (signaux pour Google).
7. Partager le site sur tous vos réseaux et publier régulièrement.

Déjà intégré : titres et descriptions par page, URL canoniques, Open Graph (aperçus WhatsApp/Facebook),
données structurées Schema.org (Organization, Service, Breadcrumb), `sitemap.xml`, `robots.txt`,
police auto-hébergée, images optimisées, site responsive et accessible.

## Mise en production

Voir [MISE-EN-PRODUCTION.md](MISE-EN-PRODUCTION.md). Avant chaque mise en ligne : `npm run build` puis `npm run verifier`.

## À compléter

- `site.ts` : domaine définitif, ville, horaires, liens des réseaux sociaux.
- `mentions-legales` : forme juridique, RCCM, adresse, hébergeur.
- `projects.ts` : vos projets clients (avec leur accord).
