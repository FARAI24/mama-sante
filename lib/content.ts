import type { T } from "./i18n";

/* =====================================================================
   CONTENUS SANTÉ — basés sur les recommandations de l'OMS :
   - OMS 2016 : recommandations sur les soins prénatals (8 contacts minimum)
   - OMS 2022 : recommandations sur les soins postnatals mère et nouveau-né
   - OMS : "Soins liés à la grossesse, à l'accouchement, au post-partum
     et au nouveau-né" (signes de danger)
   - Objectifs de développement durable (ODD) 3.1 et 3.2
   À FAIRE VALIDER par une sage-femme / un médecin avant la mise en ligne.
   ===================================================================== */

/** Calendrier des 8 contacts prénatals (OMS 2016). */
export const ANC_CONTACTS: { week: number; label: T; focus: T }[] = [
  { week: 12, label: { fr: "1er contact", en: "1st contact" }, focus: { fr: "Avant 12 semaines : confirmer la grossesse, tension, poids, tests (VIH, syphilis, hépatite B, anémie, groupe sanguin), fer + acide folique.", en: "Before 12 weeks: confirm pregnancy, blood pressure, weight, tests (HIV, syphilis, hepatitis B, anaemia, blood group), iron + folic acid." } },
  { week: 20, label: { fr: "2e contact", en: "2nd contact" }, focus: { fr: "20 semaines : tension, croissance du bébé, prévention du paludisme (TPIg), vaccin antitétanique.", en: "20 weeks: blood pressure, baby's growth, malaria prevention (IPTp), tetanus vaccine." } },
  { week: 26, label: { fr: "3e contact", en: "3rd contact" }, focus: { fr: "26 semaines : tension, anémie, diabète si besoin, mouvements du bébé.", en: "26 weeks: blood pressure, anaemia, diabetes if needed, baby's movements." } },
  { week: 30, label: { fr: "4e contact", en: "4th contact" }, focus: { fr: "30 semaines : tension, croissance du bébé, préparation du plan d'accouchement.", en: "30 weeks: blood pressure, baby's growth, preparing the birth plan." } },
  { week: 34, label: { fr: "5e contact", en: "5th contact" }, focus: { fr: "34 semaines : tension, position du bébé, signes de danger.", en: "34 weeks: blood pressure, baby's position, danger signs." } },
  { week: 36, label: { fr: "6e contact", en: "6th contact" }, focus: { fr: "36 semaines : position du bébé, plan d'accouchement prêt (transport, argent, accompagnant).", en: "36 weeks: baby's position, birth plan ready (transport, money, companion)." } },
  { week: 38, label: { fr: "7e contact", en: "7th contact" }, focus: { fr: "38 semaines : signes du travail, quand partir au centre de santé.", en: "38 weeks: signs of labour, when to go to the health centre." } },
  { week: 40, label: { fr: "8e contact", en: "8th contact" }, focus: { fr: "40 semaines : bien-être du bébé, décision si la grossesse dépasse le terme.", en: "40 weeks: baby's well-being, decision if pregnancy goes past term." } },
];

/** Signes de danger pendant la grossesse : aller au centre de santé IMMÉDIATEMENT. */
export const DANGER_SIGNS: { id: string; text: T }[] = [
  { id: "bleeding", text: { fr: "Je saigne par le vagin", en: "I am bleeding from the vagina" } },
  { id: "convulsions", text: { fr: "J'ai des convulsions (crises)", en: "I have convulsions (fits)" } },
  { id: "headache", text: { fr: "Fort mal de tête avec vision trouble", en: "Severe headache with blurred vision" } },
  { id: "fever", text: { fr: "J'ai de la fièvre et je suis trop faible pour me lever", en: "I have a fever and am too weak to get up" } },
  { id: "pain", text: { fr: "Forte douleur au ventre", en: "Severe pain in the belly" } },
  { id: "breathing", text: { fr: "Je respire vite ou difficilement", en: "Fast or difficult breathing" } },
  { id: "movements", text: { fr: "Le bébé bouge moins ou ne bouge plus", en: "The baby moves less or not at all" } },
  { id: "water", text: { fr: "Je perds de l'eau (poche des eaux) sans contractions", en: "Water is leaking (waters broke) without contractions" } },
  { id: "swelling", text: { fr: "Mon visage et mes mains sont gonflés", en: "My face and hands are swollen" } },
];

/** Signes de danger chez le nouveau-né (OMS). */
export const NEWBORN_DANGER: T[] = [
  { fr: "Ne tète pas ou tète mal", en: "Not feeding or feeding poorly" },
  { fr: "Convulsions", en: "Convulsions" },
  { fr: "Respire vite (60 fois ou plus par minute) ou difficilement", en: "Fast breathing (60 or more per minute) or difficult breathing" },
  { fr: "Le bas de la poitrine se creuse en respirant", en: "Lower chest pulls in when breathing" },
  { fr: "Corps très chaud (fièvre) ou très froid", en: "Body very hot (fever) or very cold" },
  { fr: "Bouge seulement quand on le stimule, ou ne bouge pas", en: "Moves only when stimulated, or not at all" },
  { fr: "Peau jaune dans les 24 premières heures, ou paumes et plantes des pieds jaunes", en: "Yellow skin in the first 24 hours, or yellow palms and soles" },
];

/** Facteurs de risque : demander un suivi plus rapproché (pas une urgence immédiate). */
export const RISK_FACTORS: { id: string; text: T; weight: number }[] = [
  { id: "age", text: { fr: "J'ai moins de 18 ans ou 35 ans et plus", en: "I am under 18 or 35 and over" }, weight: 1 },
  { id: "firstAnc", text: { fr: "Je n'ai encore fait aucune consultation prénatale", en: "I have not had any antenatal visit yet" }, weight: 1 },
  { id: "interval", text: { fr: "Mon dernier accouchement date de moins de 2 ans", en: "My last birth was less than 2 years ago" }, weight: 1 },
  { id: "many", text: { fr: "J'ai déjà accouché 5 fois ou plus", en: "I have given birth 5 or more times" }, weight: 1 },
  { id: "twins", text: { fr: "J'attends des jumeaux (ou plus)", en: "I am expecting twins (or more)" }, weight: 2 },
  { id: "csection", text: { fr: "J'ai déjà eu une césarienne", en: "I have had a caesarean before" }, weight: 2 },
  { id: "loss", text: { fr: "J'ai déjà perdu un bébé (mort-né ou décès après la naissance)", en: "I have lost a baby before (stillbirth or death after birth)" }, weight: 2 },
  { id: "small", text: { fr: "Un bébé précédent pesait moins de 2,5 kg ou est né avant terme", en: "A previous baby weighed under 2.5 kg or was born early" }, weight: 1 },
  { id: "bp", text: { fr: "J'ai de l'hypertension (tension élevée)", en: "I have high blood pressure" }, weight: 2 },
  { id: "diabetes", text: { fr: "J'ai du diabète", en: "I have diabetes" }, weight: 2 },
  { id: "hiv", text: { fr: "Je vis avec le VIH", en: "I am living with HIV" }, weight: 2 },
  { id: "sickle", text: { fr: "J'ai la drépanocytose", en: "I have sickle cell disease" }, weight: 2 },
  { id: "anemia", text: { fr: "On m'a dit que j'ai une anémie (manque de sang)", en: "I was told I have anaemia" }, weight: 1 },
];

import type { Item } from "@/components/Grandma";

export type Advice = { id: string; item?: Item; baby?: boolean; title: T; body: T; audio?: string; video?: string };

/** Conseils simples. Mets les fichiers audio dans /public/audio/<id>-<langue>.mp3
 *  et les vidéos dans /public/videos/ (ou un lien YouTube) puis renseigne les champs. */
export const ADVICE: Advice[] = [
  { id: "cpn", item: "stethoscope", title: { fr: "Va aux consultations prénatales", en: "Go to antenatal visits" }, body: { fr: "L'OMS recommande au moins 8 contacts avec un agent de santé pendant la grossesse. Le premier doit avoir lieu avant 12 semaines (3 mois). Chaque visite permet de repérer tôt les problèmes.", en: "WHO recommends at least 8 contacts with a health worker during pregnancy. The first should be before 12 weeks (3 months). Each visit helps detect problems early." } },
  { id: "fer", item: "pill", title: { fr: "Fer et acide folique chaque jour", en: "Iron and folic acid every day" }, body: { fr: "Prends chaque jour le fer et l'acide folique donnés au centre de santé (l'OMS recommande 30 à 60 mg de fer et 0,4 mg d'acide folique). Ils protègent contre l'anémie et aident le bébé à bien se former.", en: "Take the iron and folic acid given at the health centre every day (WHO recommends 30–60 mg of iron and 0.4 mg of folic acid). They prevent anaemia and help the baby develop well." } },
  { id: "palu", item: "net", title: { fr: "Protège-toi du paludisme", en: "Protect yourself from malaria" }, body: { fr: "Dors chaque nuit sous une moustiquaire imprégnée. À partir du 2e trimestre, l'agent de santé te donnera un traitement préventif (TPIg) à chaque consultation. Le paludisme pendant la grossesse peut faire naître le bébé trop petit.", en: "Sleep under an insecticide-treated net every night. From the 2nd trimester, the health worker will give you preventive treatment (IPTp) at each visit. Malaria in pregnancy can make the baby be born too small." } },
  { id: "vaccin", item: "syringe", title: { fr: "Vaccin contre le tétanos", en: "Tetanus vaccine" }, body: { fr: "Le vaccin antitétanique te protège, toi et ton bébé, contre le tétanos à la naissance. Demande-le dès ta première consultation.", en: "The tetanus vaccine protects you and your baby from tetanus at birth. Ask for it at your first visit." } },
  { id: "tests", item: "tube", title: { fr: "Fais les tests VIH, syphilis et hépatite B", en: "Get tested for HIV, syphilis and hepatitis B" }, body: { fr: "Ces tests sont recommandés pour toutes les femmes enceintes. S'ils sont positifs, un traitement existe et protège fortement le bébé.", en: "These tests are recommended for all pregnant women. If positive, treatment exists and strongly protects the baby." } },
  { id: "manger", item: "bowl", title: { fr: "Mange varié, bois de l'eau propre", en: "Eat a varied diet, drink clean water" }, body: { fr: "Mange des céréales, des haricots, des légumes verts, des fruits, des œufs, du poisson ou de la viande quand c'est possible. Bois de l'eau potable. Évite l'alcool et le tabac.", en: "Eat grains, beans, green vegetables, fruit, eggs, fish or meat when possible. Drink clean water. Avoid alcohol and tobacco." } },
  { id: "plan", item: "bag", title: { fr: "Prépare ton accouchement", en: "Prepare for the birth" }, body: { fr: "Accouche dans un centre de santé avec une sage-femme ou un médecin. Prévois à l'avance : le transport, un peu d'argent, une personne pour t'accompagner, ton carnet et des habits propres pour toi et le bébé.", en: "Give birth in a health facility with a midwife or doctor. Plan ahead: transport, some money, someone to go with you, your health card and clean clothes for you and the baby." } },
  { id: "bebe", baby: true, title: { fr: "Les premiers soins du bébé", en: "Baby's first care" }, body: { fr: "Sèche le bébé, mets-le peau contre peau sur ta poitrine et allaite-le dans la première heure. Donne seulement le lait maternel pendant 6 mois. Garde-le au chaud et le cordon propre et sec. Un bébé petit ou prématuré a besoin de la méthode kangourou.", en: "Dry the baby, place them skin-to-skin on your chest and breastfeed within the first hour. Give only breast milk for 6 months. Keep the baby warm and the cord clean and dry. A small or premature baby needs kangaroo care." } },
  { id: "postnatal", item: "calendar", title: { fr: "Les visites après la naissance", en: "Visits after birth" }, body: { fr: "Toi et ton bébé devez être vus par un agent de santé : dans les 24 heures, puis vers le 3e jour, entre le 7e et le 14e jour, et à 6 semaines.", en: "You and your baby should be seen by a health worker: within 24 hours, then around day 3, between days 7 and 14, and at 6 weeks." } },
];

/** Cibles mondiales (ODD, adoptés par les Nations Unies en 2015, horizon 2030). */
export const GLOBAL_TARGETS = [
  { code: "ODD 3.1", text: { fr: "Faire passer le taux mondial de mortalité maternelle sous 70 pour 100 000 naissances vivantes.", en: "Reduce the global maternal mortality ratio to less than 70 per 100,000 live births." } },
  { code: "ODD 3.2", text: { fr: "Ramener la mortalité néonatale à 12 pour 1 000 naissances vivantes au plus dans tous les pays, et celle des moins de 5 ans à 25 pour 1 000 au plus.", en: "Reduce neonatal mortality to at most 12 per 1,000 live births in every country, and under-5 mortality to at most 25 per 1,000." } },
  { code: "ENAP", text: { fr: "Plan d'action « Chaque nouveau-né » (OMS/UNICEF) : soins de qualité autour de la naissance, soins aux petits bébés et aux bébés malades, fin des mortinaissances évitables.", en: "Every Newborn Action Plan (WHO/UNICEF): quality care around birth, care for small and sick newborns, ending preventable stillbirths." } },
  { code: "OMS 2016", text: { fr: "Nouvelles recommandations sur les soins prénatals : passer de 4 à au moins 8 contacts pendant la grossesse.", en: "New antenatal care recommendations: from 4 to at least 8 contacts during pregnancy." } },
] satisfies { code: string; text: T }[];
