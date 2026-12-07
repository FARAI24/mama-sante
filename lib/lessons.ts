import type { T } from "./i18n";
import type { SceneId } from "@/components/Scene";

/* =====================================================================
   « APPRENDRE LES GESTES » — leçons illustrées avec la grand-mère.
   Sources : OMS (soins essentiels au nouveau-né, allaitement, méthode
   mère kangourou, soins du cordon, moustiquaires imprégnées) et
   recommandations courantes de sommeil sûr et de portage sécurisé.
   À FAIRE VALIDER par une sage-femme avant la mise en ligne publique.
   ===================================================================== */

export type Step = { scene: SceneId; title: T; text: T };
export type Lesson = { id: string; title: T; summary: T; steps: Step[]; quiz: { q: T; answer: boolean; explain: T } };

export const LESSONS: Lesson[] = [
  {
    id: "porter",
    title: { fr: "Tenir et porter bébé", en: "Holding and carrying baby" },
    summary: { fr: "Soutenir sa tête, ne jamais le secouer, bien le porter au dos.", en: "Support the head, never shake, carry safely on your back." },
    steps: [
      { scene: "hold-head", title: { fr: "Toujours soutenir la tête", en: "Always support the head" }, text: { fr: "Le cou du nouveau-né est encore faible. Quand tu le prends, glisse une main sous sa tête et sa nuque, l'autre sous ses fesses.", en: "A newborn's neck is still weak. When you pick them up, slide one hand under the head and neck, the other under the bottom." } },
      { scene: "no-shake", title: { fr: "Ne jamais secouer bébé", en: "Never shake a baby" }, text: { fr: "Même s'il pleure beaucoup, ne le secoue jamais : cela peut abîmer son cerveau pour toujours. Si tu es fatiguée ou énervée, pose-le en sécurité sur le dos et demande de l'aide.", en: "Even if they cry a lot, never shake them: it can damage their brain forever. If you are tired or upset, lay them safely on their back and ask for help." } },
      { scene: "carry-back", title: { fr: "Bien le porter au dos", en: "Carry them safely on your back" }, text: { fr: "Son visage doit toujours être visible et dégagé, le nez libre pour respirer. Sa tête est soutenue, ses jambes écartées autour de toi. Pour un tout petit bébé, porte-le plutôt devant, contre ta poitrine.", en: "Their face must always be visible and uncovered, nose free to breathe. Head supported, legs spread around you. For a very young baby, carry them in front, against your chest." } },
      { scene: "carry-danger", title: { fr: "Danger : visage couvert", en: "Danger: covered face" }, text: { fr: "Ne serre pas le pagne sur sa tête et son visage : il peut étouffer sans faire de bruit. Regarde-le souvent quand il est au dos.", en: "Don't tie the cloth over their head and face: they can suffocate silently. Check on them often when they are on your back." } },
    ],
    quiz: { q: { fr: "Quand bébé est porté au dos, son visage peut être couvert par le pagne.", en: "When baby is carried on the back, their face can be covered by the cloth." }, answer: false, explain: { fr: "Non ! Son visage doit toujours rester visible et son nez libre pour respirer.", en: "No! Their face must always stay visible and the nose free to breathe." } },
  },
  {
    id: "allaiter",
    title: { fr: "Bien allaiter", en: "Breastfeeding well" },
    summary: { fr: "La bonne position et la bonne prise du sein.", en: "Good position and good attachment." },
    steps: [
      { scene: "feed-position", title: { fr: "Dans la première heure", en: "Within the first hour" }, text: { fr: "Mets bébé au sein dans l'heure qui suit la naissance. Le premier lait, jaune et épais, est précieux : il le protège contre les maladies. Ne le jette pas.", en: "Put baby to the breast within an hour of birth. The first milk, yellow and thick, is precious: it protects against illness. Don't throw it away." } },
      { scene: "feed-position", title: { fr: "La bonne position", en: "Good position" }, text: { fr: "Le corps de bébé est tout contre toi, ventre contre ventre. Sa tête et son corps sont bien alignés, face au sein. Tu soutiens tout son corps, pas seulement sa tête.", en: "Baby's body is close against you, tummy to tummy. Head and body are in line, facing the breast. Support the whole body, not just the head." } },
      { scene: "feed-latch", title: { fr: "La bonne prise du sein", en: "Good attachment" }, text: { fr: "Sa bouche est grande ouverte, sa lèvre du bas est retournée vers l'extérieur, son menton touche le sein, et on voit plus de peau foncée au-dessus de sa bouche qu'en dessous. Tu ne dois pas avoir mal.", en: "Mouth wide open, lower lip turned out, chin touching the breast, and more dark skin visible above the mouth than below. It should not hurt." } },
      { scene: "warm", title: { fr: "Seulement le lait maternel", en: "Only breast milk" }, text: { fr: "Pendant 6 mois, donne seulement ton lait, jour et nuit, chaque fois qu'il le demande. Pas d'eau, pas de tisane, pas d'autre aliment : ton lait suffit, même quand il fait chaud.", en: "For 6 months, give only your milk, day and night, whenever baby asks. No water, no herbal drinks, no other food: your milk is enough, even when it's hot." } },
    ],
    quiz: { q: { fr: "Quand il fait très chaud, il faut donner de l'eau au bébé de 2 mois.", en: "When it's very hot, a 2-month-old baby needs water." }, answer: false, explain: { fr: "Non. Avant 6 mois, le lait maternel contient toute l'eau dont bébé a besoin. Allaite plus souvent quand il fait chaud.", en: "No. Before 6 months, breast milk contains all the water baby needs. Breastfeed more often when it's hot." } },
  },
  {
    id: "coucher",
    title: { fr: "Bien coucher bébé", en: "Safe sleep" },
    summary: { fr: "Sur le dos, sans rien de mou autour, sous moustiquaire.", en: "On the back, nothing soft around, under a net." },
    steps: [
      { scene: "sleep-back", title: { fr: "Toujours sur le dos", en: "Always on the back" }, text: { fr: "Pour dormir, couche bébé sur le dos, sur une surface ferme et plate. C'est la position la plus sûre, pour la sieste comme pour la nuit.", en: "For sleep, lay baby on their back, on a firm, flat surface. It's the safest position, for naps and at night." } },
      { scene: "sleep-danger", title: { fr: "Danger : sur le ventre et objets mous", en: "Danger: on the tummy and soft objects" }, text: { fr: "Ne le couche pas sur le ventre. Pas d'oreiller, pas de grosse couverture, pas de coussin près de son visage : il pourrait étouffer.", en: "Don't lay them on their tummy. No pillow, no thick blanket, no cushion near their face: they could suffocate." } },
      { scene: "sleep-net", title: { fr: "Sous la moustiquaire, près de toi", en: "Under the net, near you" }, text: { fr: "Bébé dort dans la même pièce que toi, sous une moustiquaire imprégnée, chaque nuit. Le paludisme est très dangereux pour les petits bébés.", en: "Baby sleeps in the same room as you, under an insecticide-treated net, every night. Malaria is very dangerous for young babies." } },
    ],
    quiz: { q: { fr: "Pour dormir, bébé doit être couché sur le dos.", en: "For sleep, baby should be laid on their back." }, answer: true, explain: { fr: "Oui ! Sur le dos, sur une surface ferme, sans objets mous autour.", en: "Yes! On the back, on a firm surface, with nothing soft around." } },
  },
  {
    id: "kangourou",
    title: { fr: "Peau à peau et méthode kangourou", en: "Skin-to-skin and kangaroo care" },
    summary: { fr: "Garder bébé au chaud contre toi, surtout s'il est petit.", en: "Keep baby warm against you, especially if small." },
    steps: [
      { scene: "kangaroo", title: { fr: "Peau contre peau", en: "Skin against skin" }, text: { fr: "Bébé, en couche et avec un bonnet, est posé debout sur ta poitrine nue, entre tes seins, les jambes repliées comme une grenouille. Sa tête est tournée sur le côté pour bien respirer.", en: "Baby, in a nappy and hat, is placed upright on your bare chest, between your breasts, legs bent like a frog. Head turned to the side to breathe well." } },
      { scene: "kangaroo", title: { fr: "Bien attaché avec le pagne", en: "Secured with the cloth" }, text: { fr: "Un pagne passe autour de vous deux pour le tenir. Tu peux te reposer, marcher, dormir à moitié assise. Le papa ou la grand-mère peuvent aussi le faire.", en: "A cloth goes around you both to hold baby. You can rest, walk, or sleep half-sitting. The father or grandmother can do it too." } },
      { scene: "warm", title: { fr: "Pour les bébés petits ou nés trop tôt", en: "For small or early babies" }, text: { fr: "Un bébé qui pèse moins de 2,5 kg ou qui est né avant terme a besoin d'être en kangourou le plus longtemps possible, jour et nuit. Cela lui sauve la vie. Demande à la sage-femme de te montrer.", en: "A baby under 2.5 kg or born early needs kangaroo care as long as possible, day and night. It saves lives. Ask the midwife to show you." } },
    ],
    quiz: { q: { fr: "La méthode kangourou est utile surtout pour les bébés petits ou prématurés.", en: "Kangaroo care is especially useful for small or premature babies." }, answer: true, explain: { fr: "Oui ! Le peau à peau garde bébé au chaud, l'aide à téter et à grandir.", en: "Yes! Skin-to-skin keeps baby warm and helps feeding and growth." } },
  },
  {
    id: "cordon",
    title: { fr: "Le cordon et la chaleur", en: "The cord and warmth" },
    summary: { fr: "Cordon propre et sec, bébé au chaud.", en: "Clean, dry cord; baby kept warm." },
    steps: [
      { scene: "cord", title: { fr: "Cordon propre et sec", en: "Clean and dry cord" }, text: { fr: "Lave-toi les mains avant de toucher le cordon. Laisse-le à l'air, propre et sec. Il tombera tout seul en une à deux semaines. Applique seulement ce que l'agent de santé t'a donné.", en: "Wash your hands before touching the cord. Leave it in the air, clean and dry. It will fall off by itself in one to two weeks. Apply only what the health worker gave you." } },
      { scene: "cord-danger", title: { fr: "Danger : rien dessus", en: "Danger: nothing on it" }, text: { fr: "Ne mets ni beurre, ni cendre, ni poudre, ni bouse, ni pommade traditionnelle sur le cordon : cela peut donner le tétanos ou une infection grave. Si le cordon devient rouge, gonflé, sent mauvais ou coule, va au centre de santé.", en: "Put no butter, ash, powder, dung or traditional ointment on the cord: it can cause tetanus or serious infection. If the cord becomes red, swollen, smells bad or oozes, go to the health centre." } },
      { scene: "warm", title: { fr: "Garder bébé au chaud", en: "Keep baby warm" }, text: { fr: "Sèche-le bien dès la naissance, couvre sa tête avec un bonnet et garde-le contre toi. Attends au moins 24 heures avant son premier bain.", en: "Dry them well at birth, cover the head with a hat and keep them against you. Wait at least 24 hours before the first bath." } },
    ],
    quiz: { q: { fr: "On peut mettre de la cendre sur le cordon pour qu'il sèche plus vite.", en: "You can put ash on the cord so it dries faster." }, answer: false, explain: { fr: "Non, surtout pas ! La cendre et les produits traditionnels peuvent donner le tétanos. Le cordon doit rester propre et sec.", en: "No, never! Ash and traditional products can cause tetanus. The cord must stay clean and dry." } },
  },
];
