# Prompts à donner à l'agent d'Antigravity, dans l'ordre

Conseil : un prompt = une fonctionnalité. Choisis le mode « Planning », lis le plan proposé par l'agent,
corrige-le si besoin, puis valide. Après chaque étape : teste dans le navigateur, puis fais un commit.

---

## Prompt 1 — Prendre en main le projet
```
Lis AGENTS.md, puis parcours tout le projet. Explique-moi en français, simplement, le rôle de chaque
dossier et de chaque page. Lance `npm install` puis `npm run dev` et ouvre http://localhost:3000
dans le navigateur pour vérifier que toutes les pages s'affichent. Ne modifie rien pour l'instant.
```

## Prompt 2 — Mode hors-ligne (PWA)
```
En respectant AGENTS.md, transforme le site en application web installable (PWA) qui fonctionne
hors connexion : service worker qui met en cache les pages Conseils, Signes de danger et Mon suivi,
icônes 192 et 512 px aux couleurs du site (#c2417a), bouton « Installer l'application » sur l'accueil.
La carte et les données OMS peuvent demander une connexion : affiche alors un message clair.
```

## Prompt 3 — Espace d'entraide entre mamans (Supabase)
```
En respectant AGENTS.md, crée l'espace « Entre mamans » avec Supabase :
- connexion par numéro de téléphone (OTP SMS) avec un pseudonyme, jamais le vrai nom affiché ;
- tables : profiles(id, pseudo, region, semaine_grossesse), posts, comments, reports ;
- règles RLS : chacune ne modifie que ses messages ; les modératrices (rôle "moderator") peuvent masquer ;
- bouton « Signaler » sur chaque message ;
- messages vocaux (enregistrement depuis le téléphone, stockés dans Supabase Storage, 1 minute max) ;
- filtre par région (Extrême-Nord, Nord, Adamaoua...).
Mets les clés dans .env.local (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)
et donne-moi le script SQL à exécuter dans Supabase. Garde les règles de la page actuelle.
```

## Prompt 4 — Audios et vidéos
```
En respectant AGENTS.md, ajoute dans lib/content.ts la possibilité d'avoir un audio par langue pour
chaque conseil (fichiers /public/audio/<id>-<langue>.mp3) et une vidéo. Crée une page cachée /admin/medias
qui liste les fichiers attendus et indique ceux qui manquent. Les audios seront enregistrés par des
sages-femmes en fulfulde, français et arabe choa.
```

## Prompt 5 — Suivi avec rappels
```
En respectant AGENTS.md, ajoute dans « Mon suivi » : un journal (tension, poids, mouvements du bébé,
symptômes) stocké uniquement dans le téléphone, et des rappels par notification pour les consultations
prénatales et la prise du fer/acide folique. Ajoute un export PDF du journal à montrer à la sage-femme.
```

## Prompt 6 — Ajouter une langue
```
Ajoute l'arabe choa ("shu") comme langue, avec écriture de droite à gauche si nécessaire.
N'invente AUCUNE traduction : crée seulement la structure. Génère un fichier traductions.csv
(colonnes : clé, français, anglais, fulfulde, arabe choa) avec tous les textes, que je ferai remplir
par des traducteurs, et un script qui réimporte ce CSV dans le code.
```

## Prompt 7 — Déploiement
```
Prépare le déploiement sur Vercel : vérifie que `npm run build` passe, crée un dépôt Git, fais un
premier commit propre et explique-moi comment pousser sur GitHub et importer le projet dans Vercel.
```
