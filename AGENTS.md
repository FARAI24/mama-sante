# Règles du projet MamaSanté (à lire par l'agent IA avant toute modification)

## Le projet
Site (puis application mobile) pour améliorer la santé des femmes enceintes et réduire les décès néonatals,
d'abord dans l'Extrême-Nord du Cameroun (Maroua). Public : femmes parfois peu alphabétisées, téléphones
Android d'entrée de gamme, connexion lente ou intermittente.

## Stack
- Next.js 15 (App Router) + TypeScript + Tailwind CSS v4, déployé sur Vercel.
- Carte : Leaflet + OpenStreetMap (API Overpass). Pas de clé Google Maps.
- Données : API publique OMS GHO (`app/api/who/route.ts`), cache 24 h.
- Langues : `lib/i18n.tsx`. Chaque texte est un objet `{ fr, en, ff }` ; le français est la langue de secours.
- Contenus santé : `lib/content.ts` (une seule source de vérité).

## Règles obligatoires
1. Tout contenu médical doit venir d'une recommandation OMS (ou du ministère de la Santé du Cameroun)
   et citer sa source en commentaire. Ne jamais inventer de dose, de chiffre ou de recommandation.
2. Ne jamais générer de traduction fulfulde, arabe choa ou autre langue locale : laisser le champ vide
   (le français s'affiche) et ajouter `// TODO traduction native`.
3. L'évaluation des risques reste à base de règles simples et explicables. Toute réponse qui contient
   un signe de danger doit conduire à « Va au centre de santé maintenant ».
4. Vie privée : aucune donnée de santé envoyée à un serveur sans consentement explicite.
   Par défaut, tout reste dans le téléphone (localStorage).
5. Accessibilité : texte ≥ 17 px, boutons ≥ 48 px, phrases courtes au tutoiement, une icône par action,
   bouton « Écouter » sur les contenus importants.
6. Léger : pas de grosse librairie si on peut s'en passer ; le site doit rester utilisable en 3G.
7. Après chaque modification : `npm run build` doit passer sans erreur.
