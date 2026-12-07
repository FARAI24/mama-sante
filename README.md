# 🌸 MamaSanté

Site multilingue pour accompagner les femmes enceintes et réduire les décès néonatals.
Basé sur les recommandations de l'OMS. Prévu pour devenir une application mobile.

## Ce qui marche déjà
| Page | Contenu | Données |
|---|---|---|
| `/` Accueil | Accès rapide + bouton urgence | — |
| `/suivi` Mon suivi | Semaine de grossesse, date prévue d'accouchement, calendrier des 8 consultations | OMS 2016 (soins prénatals) |
| `/risques` Signes de danger | Signes de danger → urgence ; facteurs de risque → suivi rapproché ; signes de danger du nouveau-né | Recommandations OMS |
| `/conseils` Conseils | 9 conseils clés, bouton « Écouter », emplacements audio/vidéo | OMS |
| `/centres` Centres de santé | Carte + liste par distance, appel, itinéraire | OpenStreetMap (en direct) |
| `/donnees` Données OMS | Mortalité néonatale, maternelle, moins de 5 ans, accouchements assistés, par pays, comparés aux cibles ODD | API OMS GHO (en direct) |
| `/communaute` Entre mamans | Règles + structure (le forum arrive à l'étape 2 avec Supabase) | — |

Langues : français, anglais, fulfulde (structure prête, traductions à faire par des locutrices natives).

## Lancer le projet sur ton ordinateur
Il faut **Node.js 20 ou plus** (https://nodejs.org).
```bash
npm install
npm run dev
```
Puis ouvre http://localhost:3000

## Où modifier quoi
- Textes de l'interface et langues : `lib/i18n.tsx`
- Contenus santé (conseils, signes de danger, calendrier) : `lib/content.ts`
- Indicateurs OMS : `app/api/who/route.ts` (liste complète des codes : https://ghoapi.azureedge.net/api/Indicator)
- Audios : `public/audio/<id>-<langue>.mp3` (ex. `fer-fr.mp3`) puis `audio: "oui"` dans le conseil
- Numéro WhatsApp et horaires des sages-femmes (séances vidéo) : `lib/config.ts`
- Règles pour l'agent IA : `AGENTS.md` · Prompts prêts : `PROMPTS_ANTIGRAVITY.md`

## Avant la mise en ligne publique
- [ ] Faire relire tous les contenus santé par une sage-femme et un médecin
- [ ] Traductions fulfulde / arabe choa par des locutrices natives, puis test avec des femmes
- [ ] Enregistrer les audios avec des voix locales
- [ ] Vérifier la conformité à la loi camerounaise sur les données personnelles avant de stocker des données de santé sur un serveur
