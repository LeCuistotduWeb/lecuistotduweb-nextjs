import { siteConfig } from "#/config";
import { EXCEL_APP_PATH } from "./excel-app";

export type WorkKind = "entreprise" | "freelance" | "perso";

/** Cadre du projet : salarié (poste, stage ou via l'ESN L'Atelier), client freelance ou projet perso. */
export const WORK_KINDS: Record<WorkKind, string> = {
	entreprise: "En entreprise",
	freelance: "En freelance",
	perso: "Projet perso",
};

export type WorkAudience = "commerces" | "equipes";

/** Parcours de l'accueil auquel répond le projet (étiquette du carrousel). */
export const WORK_AUDIENCES: Record<WorkAudience, string> = {
	commerces: "Entreprises",
	equipes: "Équipes tech",
};

export type Work = {
	label: string;
	/** En entreprise, en freelance ou projet perso (filtre de /realisations). */
	kind: WorkKind;
	/**
	 * Précision sur la couverture générée par scripts/work-cover.mjs (visuel
	 * d'illustration, données de démonstration), affichée sous l'image de la popup.
	 */
	coverNote?: string;
	/** Mis en avant dans le chapitre Projets de l'accueil, à cette position. */
	featured?: number;
	/** Parcours de l'accueil auquel le projet sert de preuve (projets mis en avant). */
	audience?: WorkAudience;
	/** Résumé d'une ligne affiché dans le carrousel. */
	description: string;
	src: string;
	srcSet: string;
	/** Étude de cas affichée dans la popup « Voir le projet ». */
	details: {
		context: string;
		period?: string;
		contributions: string[];
		stack?: string[];
		/** Site en ligne ; le lien n'apparaît que s'il est renseigné. */
		url?: string;
	};
	/** Page service liée au projet (maillage interne), sous la carte et dans la popup. */
	service?: { to: string; label: string };
};

/** Réalisations, par ordre d'importance. */
export const WORKS: Work[] = [
	{
		label: "Fnac Darty",
		kind: "entreprise",
		description:
			"Architecture front de la marketplace, design system, multilingue et rôles fins.",
		src: "/works/miniature-fnac-darty-1280.webp",
		srcSet:
			"/works/miniature-fnac-darty-640.webp 640w, /works/miniature-fnac-darty-1280.webp 1280w",
		details: {
			context:
				"Mission longue chez Fnac Darty, via l'ESN L'Atelier : développement des applications web de la marketplace, en lien quotidien avec les équipes Produit, UX et Backend (PHP / Symfony).",
			period: "2024 — 2025",
			contributions: [
				"Conception de l'architecture front-end, pensée pour évoluer : modules indépendants, conventions partagées par toute l'équipe",
				"Développement du design system sous Storybook, base commune de toutes les interfaces",
				"Pages de gestion complètes avec formulaires complexes et validation avancée (React Hook Form, Zod)",
				"Interface multilingue et gestion fine des rôles et des permissions",
				"Consommation des API REST et gestion d'état optimisée, en lien direct avec l'équipe backend",
				"Performances et accessibilité : Core Web Vitals, chargement différé, HTML sémantique",
				"Stratégie de tests unitaires et d'intégration (Jest, React Testing Library), revues de code et accompagnement des développeurs juniors",
			],
			stack: [
				"React",
				"Next.js",
				"TypeScript",
				"Storybook",
				"React Hook Form",
				"Zod",
				"Jest",
			],
		},
	},
	{
		label: "Infogreffe",
		kind: "entreprise",
		featured: 3,
		audience: "equipes",
		description:
			"Refonte complète du site Infogreffe, optimisation des performances et du référencement, et création d'un éditeur de pages personnalisées pour les équipes éditoriales.",
		src: "/works/miniature-site-web-portfolio-infogreffe-1280.webp",
		srcSet:
			"/works/miniature-site-web-portfolio-infogreffe-640.webp 640w, /works/miniature-site-web-portfolio-infogreffe-1280.webp 1280w",
		details: {
			context:
				"Mission longue chez Infogreffe, via l'ESN L'Atelier : refonte complète du site officiel des greffes des tribunaux de commerce, au sein d'une équipe Scrum.",
			period: "2023 — 2024",
			contributions: [
				"Refonte complète du site en React, Gatsby et TypeScript",
				"Développement des parcours utilisateurs à partir des maquettes",
				"Création des composants du Design System sous Storybook",
				"Constructeur de pages sur Strapi : l'équipe éditoriale compose ses pages sans développeur",
				"Référencement (SEO), performances et montées de version des dépendances",
				"Revues de code, documentation Confluence et partage de connaissances",
			],
			stack: ["React", "Gatsby", "TypeScript", "Strapi", "Storybook"],
		},
	},
	{
		label: "SOLIASSO",
		kind: "entreprise",
		coverNote: "Captures avec des données de démonstration",
		description:
			"Outil métier qui traite les dossiers de la MDPH des Hauts-de-Seine, de l'import à l'évaluation.",
		src: "/works/miniature-soliasso-1280.webp",
		srcSet:
			"/works/miniature-soliasso-640.webp 640w, /works/miniature-soliasso-1280.webp 1280w",
		details: {
			context:
				"Pour SOLIASSO, via l'ESN L'Atelier : le groupement solidaire créé par l'Unapei 92 et l'APEI Boucle de la Seine pour réaliser les prestations de qualification et les évaluations des dossiers de la Maison départementale des personnes handicapées (MDPH) des Hauts-de-Seine.",
			period: "2026",
			contributions: [
				"Développement du front-end de l'outil, du tableau de bord aux formulaires",
				"Import des lots de dossiers (CSV, XLSX) et suivi de chaque dossier : non démarré, en cours, qualifié, évalué",
				"Formulaires de qualification et d'évaluation (enfant et adulte), avec calcul automatique du complément AEEH : moins de saisie et moins d'erreurs",
				"Liste des dossiers avec recherche, filtres par statut et par type, et téléchargement",
				"Interface responsive, utilisable sur ordinateur comme sur mobile",
			],
		},
	},
	{
		label: "TrustMyContent",
		kind: "entreprise",
		coverNote: "Visuel d'illustration",
		description:
			"Plateforme qui certifie l'origine des images face aux contenus générés par IA.",
		src: "/works/miniature-trustmycontent-1280.webp",
		srcSet:
			"/works/miniature-trustmycontent-640.webp 640w, /works/miniature-trustmycontent-1280.webp 1280w",
		details: {
			context:
				"Pour TrustMyContent, via l'ESN L'Atelier : Provenance4Trust, une plateforme qui certifie l'origine et l'authenticité des contenus numériques pour les médias, les journalistes et les institutions.",
			contributions: [
				"Participation au développement de la plateforme de labellisation d'images (JPEG, PNG, TIFF)",
				"Parcours en trois étapes : import et inspection des métadonnées (EXIF, IPTC, C2PA), rédaction de la fiche de provenance, puis signature et publication",
				"Intégration des services partenaires : détection des contenus générés par IA (UncovAI), filigrane invisible (IMATAG) et certification éditoriale JTI",
				"Signature C2PA des contenus, reconnue par les Content Credentials d'Adobe, Google et Meta",
			],
			url: "https://www.provenance4trust.org",
		},
	},
	{
		label: "Blissim",
		kind: "entreprise",
		featured: 4,
		audience: "equipes",
		description:
			"Refonte et migration du site e-commerce, parcours clés, campagnes marketing et application analytics interne.",
		src: "/works/miniature-site-web-1280.webp",
		srcSet:
			"/works/miniature-site-web-640.webp 640w, /works/miniature-site-web-1280.webp 1280w",
		details: {
			context:
				"Développeur web pendant trois ans chez Blissim (ex-Birchbox France), leader français de la box beauté par abonnement : évolution du site e-commerce et des outils internes.",
			period: "2019 — 2022",
			contributions: [
				"Migration du site e-commerce vers une Progressive Web App en React / Next.js",
				"Parcours clés de la vente : abonnement, espace client, boutique, box sur mesure et FAQ",
				"Campagnes marketing : offres promotionnelles, boutique de Noël, opérations saisonnières",
				"Application analytics interne pour suivre les ventes et les avis produits (Symfony 5, MySQL, Chart.js)",
				"Déploiement de la nouvelle charte graphique, performances, SEO et routes API sur mesure",
			],
			stack: ["React", "Next.js", "PWA", "Symfony", "MySQL", "WordPress"],
		},
	},
	{
		label: "Nomad Education",
		kind: "entreprise",
		description:
			"Migration de l'outil d'administration d'Angular vers Nuxt / Vue et refonte du site vitrine.",
		src: "/works/thumbnail-worksite-web-nomad-education-1280.webp",
		srcSet:
			"/works/thumbnail-worksite-web-nomad-education-640.webp 640w, /works/thumbnail-worksite-web-nomad-education-1280.webp 1280w",
		details: {
			context:
				"Stage chez Nomad Education, éditeur d'applications de révision pour les élèves et les étudiants : modernisation de la plateforme et refonte du site vitrine.",
			period: "2018 — 2019",
			contributions: [
				"Migration de l'outil d'administration d'Angular vers Nuxt / Vue",
				"Écrans d'édition du contenu des applications mobiles, branchés sur l'API REST",
				"Composants Vue sur mesure pour la nouvelle plateforme",
				"Refonte du site vitrine sous Jekyll, de la maquette à l'intégration",
			],
			stack: ["Jekyll", "Nuxt", "Vue.js"],
		},
	},
	{
		label: "Mon VDI Assistant",
		kind: "perso",
		description:
			"Développement d'un SaaS complet pour les vendeurs à domicile (VDI) : clients, commandes, réunions et statistiques. La boîte à outils pour gérer son activité et gagner du temps.",
		src: "/works/mon-vdi-assistant-miniature-1280.webp",
		srcSet:
			"/works/mon-vdi-assistant-miniature-640.webp 640w, /works/mon-vdi-assistant-miniature-1280.webp 1280w",
		details: {
			context:
				"Projet personnel devenu produit : un SaaS par abonnement qui réunit en un seul outil toute l'activité des vendeurs à domicile indépendants (VDI).",
			contributions: [
				"Conception, développement et mise en production de A à Z, avec une vendeuse en activité",
				"Tableau de bord de l'activité : chiffre d'affaires, panier moyen, commandes à encaisser ou à livrer, clients à relancer",
				"Gestion des clients, des produits (import CSV), du stock et des commandes",
				"Mode réunion : chaque invitée commande depuis son téléphone et la vendeuse voit les commandes arriver en direct",
				"Suivi des déclarations URSSAF et des cotisations, avec alerte à l'approche des plafonds",
				"Abonnements et paiements Stripe, parrainage, connexion Google, interface en français et en anglais",
			],
			stack: [
				"Next.js",
				"TypeScript",
				"PostgreSQL",
				"Prisma",
				"Stripe",
				"Better Auth",
			],
			url: "https://mon-vdi-assistant.fr",
		},
		service: {
			to: EXCEL_APP_PATH,
			label: "Import CSV : voir le service Excel en application",
		},
	},
	{
		label: "Rangeo",
		kind: "perso",
		description:
			"App Android pour ranger et déménager sans rien perdre : cartons à QR code, 100 % hors ligne.",
		src: "/works/miniature-rangeo-1280.webp",
		srcSet:
			"/works/miniature-rangeo-640.webp 640w, /works/miniature-rangeo-1280.webp 1280w",
		details: {
			context:
				"Projet personnel : une application Android pour ranger et déménager sans perdre un objet. Tout reste sur le téléphone : pas de compte, pas de serveur, aucune donnée collectée.",
			period: "2026",
			contributions: [
				"Conception et développement de A à Z, du design de l'interface à la page de présentation",
				"Organisation en lieux, contenants et objets, avec un code par contenant (SAL-01, GAR-07…)",
				"QR code par carton : un scan ouvre sa fiche, étiquettes prêtes à imprimer",
				"Recherche instantanée par objet, description ou code",
				"Parcours déménagement en trois étapes (préparer, charger, décharger) et checklist des démarches",
				"Photos, export PDF des inventaires et sauvegarde complète en ZIP",
			],
			url: siteConfig.rangeo.url,
		},
	},
	{
		label: "La Classe de Fleur",
		kind: "freelance",
		featured: 2,
		audience: "commerces",
		description:
			"Plateforme pour apprendre le français : formations en ligne, boutique d'e-books et paiement Stripe.",
		src: "/works/miniature-site-web-laclassedefleur-1280.webp",
		srcSet:
			"/works/miniature-site-web-laclassedefleur-640.webp 640w, /works/miniature-site-web-laclassedefleur-1280.webp 1280w",
		details: {
			context:
				"Projet pédagogique mené avec ma conjointe, professeure de français : un site web et une chaîne YouTube pour apprendre le français.",
			contributions: [
				"Conception et développement de la plateforme de A à Z",
				"Formations en ligne découpées en chapitres et en séquences, avec suivi de la progression de chaque élève",
				"Boutique d'e-books avec paiement Stripe, téléchargement sécurisé et avis clients",
				"Espace client : formations, commandes et avis",
				"Back-office sur mesure pour gérer les formations, les produits, les commandes et les clients",
				"Leçons, exercices et playlists YouTube mis en avant, pensés pour le référencement",
			],
			stack: ["Next.js", "TypeScript", "Prisma", "Stripe", "NextAuth"],
			url: "https://laclassedefleur.fr",
		},
	},
	{
		label: "Le Poudrier de Fleur",
		kind: "freelance",
		featured: 1,
		audience: "commerces",
		description: "Identité visuelle créée de zéro et refonte complète du site.",
		src: "/works/miniature-lepoudrierdefleur-1280.webp",
		srcSet:
			"/works/miniature-lepoudrierdefleur-640.webp 640w, /works/miniature-lepoudrierdefleur-1280.webp 1280w",
		details: {
			context:
				"Refonte globale du site lepoudrierdefleur.fr, de l'identité visuelle à la mise en ligne.",
			contributions: [
				"Création de l'identité visuelle : logo, couleurs et typographies",
				"Refonte complète du site sous WordPress",
				"Contenus administrables en autonomie par la cliente",
			],
			stack: ["WordPress"],
			url: "https://lepoudrierdefleur.fr",
		},
	},
	{
		label: "Marie Jade",
		kind: "freelance",
		description:
			"Portfolio sur mesure qui met en scène le parcours de la danseuse Marie Jade Helmlinger.",
		src: "/works/miniature-marie-hlg-portfolio-1280.webp",
		srcSet:
			"/works/miniature-marie-hlg-portfolio-640.webp 640w, /works/miniature-marie-hlg-portfolio-1280.webp 1280w",
		details: {
			context:
				"Site portfolio pour la danseuse Marie Jade Helmlinger, pour présenter son parcours et son travail.",
			contributions: [
				"Conception et développement d'un thème WordPress sur mesure",
				"Mise en page pensée pour les photos et les vidéos de ses spectacles",
				"Contenus administrables en autonomie par la danseuse",
			],
			stack: ["WordPress", "PHP"],
		},
	},
];

/** Projets du chapitre Projets de l'accueil ; la liste complète est sur /realisations. */
export const FEATURED_WORKS = WORKS.filter((work) => work.featured).sort(
	(a, b) => (a.featured ?? 0) - (b.featured ?? 0),
);
