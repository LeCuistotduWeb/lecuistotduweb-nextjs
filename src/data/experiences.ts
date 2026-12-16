export type Experience = {
	title: string;
	company: string;
	/** Format libre : "janv. 2023 — févr. 2026", "avr. — juin 2017", etc. */
	period: string;
	description?: string[];
	/** Technos utilisées, affichées sur le CV sous les puces */
	stack?: string[];
};

/**
 * Expériences professionnelles — de la plus récente à la plus ancienne.
 * La card affiche les PREVIEW_COUNT premières ; le modal affiche tout.
 */
export const EXPERIENCES: Experience[] = [
	{
		title: "Développeur fullstack freelance",
		company: "Le Cuistot du Web",
		period: "avr. 2026 — aujourd'hui",
		description: [
			"Conception et développement d'applications web pour des entreprises et des porteurs de projet",
			"Interfaces React / TypeScript performantes et faciles à maintenir",
			"API et back-ends Node.js",
			"Prototypage rapide pour valider une idée avant d'engager le développement",
		],
		stack: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
	},
	{
		title: "Développeur front-end",
		company: "L'Atelier",
		period: "janv. 2023 — févr. 2026",
		description: [
			"Création, analyse et optimisation UI/UX de projets internes (ergonomie, parcours utilisateurs, cohérence visuelle)",
			"Animation de talks techniques lors des Tech Days internes",
		],
		stack: [
			"React",
			"TypeScript",
			"Tailwind CSS",
			"Radix UI",
			"Tanstack Query",
			"React Hook Form",
			"Zod",
			"Jest",
			"React Testing Library",
		],
	},
	{
		title: "Développeur front-end",
		company: "FNAC Darty (ESN L'Atelier)",
		period: "sept. 2024 — déc. 2025",
		description: [
			"Conception et mise en place de l'architecture frontend modulaire et scalable",
			"Développement d'interfaces utilisateur modernes et responsives (React/Next.js/TypeScript)",
			"Développement de pages CRUD complètes avec formulaires complexes et gestion avancée de la validation (React Hook Form, Zod)",
			"Optimisation des performances et de l'expérience utilisateur (Core Web Vitals, lazy loading, sémantique HTML, accessibilité)",
			"Développement et intégration du design system (Storybook)",
			"Implémentation du système d'internationalisation multi-langues (i18n)",
			"Mise en place d'un système de gestion des rôles et permissions granulaires",
			"Intégration et consommation d'APIs REST avec gestion d'état optimisée",
			"Implémentation d'une stratégie de tests complète : unitaires et d'intégration (Jest, React Testing Library)",
			"Collaboration quotidienne avec l'équipe backend (PHP/Symfony) pour garantir une intégration fluide",
			"Revues de code et application des bonnes pratiques de clean code",
			"Accompagnement et montée en compétences des développeurs juniors",
		],
		stack: [
			"React",
			"Next.js",
			"TypeScript",
			"Node.js",
			"Tailwind CSS",
			"Radix UI",
			"React Hook Form",
			"Zod",
			"Storybook",
			"Jest",
			"React Testing Library",
			"API REST",
		],
	},
	{
		title: "Développeur front-end",
		company: "Infogreffe (ESN L'Atelier)",
		period: "janv. 2023 — sept. 2024",
		description: [
			"Refonte complète du site Infogreffe en React, Gatsby et TypeScript",
			"Parcours utilisateurs et composants du Design System (Storybook), à partir des maquettes",
			"Création d'un constructeur de pages avec Strapi",
			"SEO, performances et montée en version des dépendances",
			"Code reviews, documentation Confluence et partage de connaissances, en Scrum",
		],
		stack: [
			"React",
			"Gatsby",
			"TypeScript",
			"Sass",
			"Storybook",
			"Redux",
			"Redux Thunk",
			"Formik",
			"Yup",
			"Axios",
			"i18next",
			"Strapi",
			"Jest",
			"Cypress",
			"API REST",
		],
	},
	{
		title: "Développeur web",
		company: "Blissim (ex-Birchbox France)",
		period: "juil. 2019 — août 2022",
		description: [
			"Migration du site e-commerce vers une Progressive Web App en React / Next.js",
			"Parcours clés : abonnement, espace client, boutique, box sur mesure et FAQ",
			"Application analytics interne (Symfony 5, MySQL, Chart.js) : ventes et avis produits",
			"Campagnes marketing : offres promotionnelles, boutique de Noël, opérations saisonnières",
			"Nouvelle charte graphique, performances et SEO, routes API sur mesure",
		],
		stack: [
			"React",
			"Next.js",
			"PWA",
			"PHP",
			"Symfony 5",
			"Twig",
			"MySQL",
			"Chart.js",
			"WordPress",
			"HTML",
			"CSS",
			"JavaScript",
			"Bootstrap",
			"API REST",
		],
	},
	{
		title: "Développeur front-end (stage)",
		company: "Nomad Education",
		period: "oct. 2018 — avr. 2019",
		description: [
			"Migration de l'outil d'administration d'Angular vers Nuxt.js / Vue.js",
			"Refonte du site vitrine sous Jekyll, de la maquette à l'intégration",
			"Écrans d'édition du contenu des applications mobiles, branchés sur l'API REST",
			"Composants Vue sur mesure pour la nouvelle plateforme",
		],
		stack: [
			"Vue.js",
			"Nuxt.js",
			"Jekyll",
			"HTML",
			"CSS",
			"Bootstrap",
			"API REST",
		],
	},
	{
		title: "Webdesigner (Stage)",
		company: "Arkade Communication",
		period: "avr. — juin 2017",
		description: [
			"Amélioration de l'UX/UI et correction de bugs d'un site WordPress",
			"Création du visuel d'habillage d'un véhicule utilitaire",
		],
		stack: ["WordPress", "HTML", "CSS", "Photoshop", "Illustrator"],
	},
];

/**
 * Premier métier, résumé en un prologue au début de la frise du parcours
 * (page À propos uniquement : ni CV, ni accueil) : postes occupés en
 * pastilles, deux lignes de synthèse.
 */
export const EARLIER_CAREER = {
	title: "Avant le web",
	period: "2007 — 2016",
	jobs: ["Cuisinier", "Chef de restauration", "Conducteur de ligne"],
	description: [
		"9 ans en restauration et en industrie, de l'apprentissage à la gestion d'une cuisine",
		"Rigueur, organisation, sécurité et sens du service : des réflexes que je garde dans le code",
	],
};

/** Nombre d'expériences affichées dans la card avant le bouton "Voir tout". */
export const PREVIEW_COUNT = 4;
