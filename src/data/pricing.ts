// Tarifs indicatifs de la page /tarifs, fixés par Gaëtan (novembre 2026).
// Vitrine Express ajoutée le 2026-12-11 : forfait de 690 €, prix de lancement
// 590 € pour les 5 premiers clients. Ne pas modifier un montant sans son accord.

export type Formula = {
	title: string;
	/** Prix « dès » en euros, ou prix du forfait si `fixed` */
	from: number;
	/** Forfait à prix fixe : pas de « dès » devant le prix */
	fixed?: boolean;
	/**
	 * Prix de lancement, en euros (inférieur à `from`, affiché à la place avec
	 * `from` barré). Supprimer le champ et `launchNote` à la fin de l'offre.
	 */
	launchPrice?: number;
	/** Conditions de l'offre de lancement, affichées sous le prix */
	launchNote?: string;
	tagline: string;
	features: string[];
	/** Délai ou précision affiché sous la liste */
	note?: string;
	highlighted?: boolean;
	/**
	 * Projet sur mesure : sorti de la grille de cartes de /tarifs et présenté
	 * dans un encart à part, avec `highlights` (points clés courts).
	 */
	custom?: boolean;
	highlights?: string[];
};

export const FORMULAS: Formula[] = [
	{
		title: "Vitrine Express",
		from: 690,
		fixed: true,
		launchPrice: 590,
		launchNote: "Prix de lancement : 590 € pour les 5 premiers clients",
		tagline: "Une page pour être trouvé et contacté",
		features: [
			"Une page unique en 5 à 6 sections (accroche, prestations, à propos, avis, horaires et carte, contact)",
			"Réalisée à partir d'un modèle, à vos couleurs, adaptée mobile",
			"Formulaire de contact, bouton d'appel, plan Google Maps",
			"Lien vers votre outil de réservation existant (Planity…)",
			"Référencement local de base (Google)",
			"Textes fournis par vous ou rédigés pour vous",
		],
		note: "Délai : 1 semaine après réception des contenus",
	},
	{
		title: "Vitrine Essentiel",
		from: 1200,
		tagline: "Idéal pour un salon, un restaurant ou un artisan qui démarre",
		features: [
			"Jusqu'à 5 pages (accueil, services/carte, à propos, galerie, contact)",
			"Design sur mesure, adapté mobile et tablette",
			"Formulaire de contact, plan Google Maps, liens réseaux sociaux",
			"Référencement local de base (Google)",
			"Mise en ligne et prise en main (30 min)",
		],
		note: "Délai indicatif : 2 à 3 semaines",
		highlighted: true,
	},
	{
		title: "Vitrine Premium",
		from: 2000,
		tagline: "Pour se démarquer et convertir les visiteurs en clients",
		features: [
			"Tout l'Essentiel, jusqu'à 8 pages",
			"Carte / menu ou liste des prestations modifiable par vous",
			"Réservation ou prise de rendez-vous en ligne (outil intégré)",
			"Avis clients, galerie photos avancée",
			"Référencement local optimisé + fiche Google Business Profile",
		],
		note: "Délai indicatif : 3 à 5 semaines",
	},
	{
		title: "Site PME sur mesure",
		from: 3500,
		custom: true,
		tagline: "Sur devis, selon vos besoins",
		highlights: [
			"Pages illimitées et blog",
			"Espace d'administration",
			"Fonctions sur mesure",
			"Accompagnement SEO",
		],
		features: [
			"Pages illimitées selon le projet, blog / actualités",
			"Espace d'administration pour gérer vos contenus",
			"Fonctions sur mesure : réservation, devis en ligne, multilingue, petit catalogue…",
			"Accompagnement SEO et performances",
		],
	},
];

export type PriceLine = { label: string; detail?: string; price: string };

export const OPTIONS: PriceLine[] = [
	{ label: "Page supplémentaire", price: "150 €" },
	{
		label: "Module de réservation / prise de rendez-vous en ligne",
		detail: "abonnement à l'outil à votre charge",
		price: "300 €",
	},
	{ label: "Carte, menu ou tarifs modifiables par vos soins", price: "200 €" },
	{
		label: "Version anglaise du site",
		detail: "hors traduction des textes",
		price: "dès 300 €",
	},
	{
		label: "Création et optimisation de la fiche Google Business Profile",
		price: "150 €",
	},
	{ label: "Rédaction des textes optimisés pour Google", price: "80 € / page" },
	{ label: "Boutique en ligne", price: "sur devis" },
	{ label: "Refonte d'un site existant", price: "sur devis" },
];

export type Plan = {
	title: string;
	/** Prix mensuel, en euros (sans engagement) */
	monthly: number;
	/** Prix annuel payé d'avance, en euros (engagement d'un an) */
	yearly: number;
	/** Formule mise en avant sur la page */
	highlighted?: boolean;
	features: string[];
};

export const PLANS: Plan[] = [
	{
		title: "Hébergement seul",
		monthly: 12,
		yearly: 120,
		features: [
			"Hébergement rapide en France",
			"Certificat SSL (https)",
			"Sauvegardes",
			"Sans intervention",
		],
	},
	{
		title: "Maintenance",
		monthly: 49,
		yearly: 490,
		highlighted: true,
		features: [
			"Hébergement inclus",
			"Mises à jour techniques et de sécurité",
			"Sauvegardes, surveillance et correctifs",
			"1 h de petites modifications par mois (non cumulable)",
			"Site en panne : pris en charge sous 24 h ouvrées",
			"Demandes : prises en charge sous 72 h ouvrées",
		],
	},
];

export const EXTRAS: PriceLine[] = [
	{
		label: "Intervention à l'heure",
		detail: "30 min minimum",
		price: "70 € / h",
	},
	{
		label: "Demi-journée d'intervention",
		detail: "environ 3 h 30",
		price: "250 €",
	},
	{ label: "Journée d'intervention", price: "450 €" },
	{
		label: "Nom de domaine (.fr / .com)",
		detail: "à votre nom",
		price: "au réel, env. 15 € / an",
	},
];

/** Mois offerts par le paiement annuel (144 € → 120 € : 2 mois) */
export function monthsOffered(plan: Plan) {
	return Math.round((plan.monthly * 12 - plan.yearly) / plan.monthly);
}

/** « 1 200 € », avec des espaces insécables : le prix ne se coupe jamais. */
export function formatEuros(value: number) {
	return `${value.toLocaleString("fr-FR").replace(/\s/g, "\u00a0")}\u00a0€`;
}
