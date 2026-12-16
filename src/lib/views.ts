import { siteConfig } from "#/config";
import { structuredData } from "#/lib/structured-data";

// Chapitres de la page d'accueil, dans l'ordre du scroll. Chaque chapitre a
// son ancre (/#projets, /#offre…) ; les anciennes routes (/projets…)
// redirigent vers elle.
export const VIEWS = [
	{ id: "accueil", label: "Présentation" },
	{ id: "offre", label: "Entreprises" },
	{ id: "equipes", label: "Équipes tech" },
	{ id: "projets", label: "Réalisations" },
	{ id: "profil", label: "À propos" },
	{ id: "methode", label: "Méthode" },
	{ id: "contact", label: "Contact" },
] as const;

export type View = (typeof VIEWS)[number];
export type ViewId = View["id"];

export function getView(id: ViewId): View {
	return VIEWS.find((v) => v.id === id) ?? VIEWS[0];
}

/** Chapitre d'une ancre d'URL (« projets », « #projets ») ; accueil sinon. */
export function getViewByHash(hash: string): View {
	const id = hash.replace(/^#/, "");
	return VIEWS.find((v) => v.id === id) ?? VIEWS[0];
}

/** Ancre d'un chapitre (aucune pour l'accueil). */
export const viewHash = (id: ViewId) => (id === "accueil" ? undefined : id);

// Parcours : les chapitres numérotés (après l'accueil) et leur accroche.
export const PARCOURS = [
	"offre",
	"equipes",
	"projets",
	"profil",
	"methode",
	"contact",
] as const;
export type ParcoursId = (typeof PARCOURS)[number];

export const PARCOURS_CONTENT: Record<
	ParcoursId,
	{ headline: string; text: () => string }
> = {
	equipes: {
		headline: "Un renfort pour votre équipe.",
		text: () =>
			"Développeur fullstack React / Node.js depuis 2017, j'intègre votre équipe en régie pour faire avancer votre produit, sur site ou à distance.",
	},
	projets: {
		headline: "Des projets réalisés avec soin.",
		text: () =>
			"Des sites pour des indépendants, des produits à fort trafic pour des grandes équipes : chaque projet a été pensé, construit et livré avec exigence. Le vôtre mérite le même soin.",
	},
	offre: {
		headline: "Un site qui répond à votre besoin.",
		text: () =>
			"Commerçants, artisans, TPE et PME : un site clair et bien placé sur Google.",
	},
	profil: {
		headline: "Un seul interlocuteur, du début à la fin.",
		text: () =>
			`Basé à ${siteConfig.local.city}, j'accompagne aussi bien les commerces de Normandie que des équipes tech à Paris ou à distance.`,
	},
	methode: {
		headline: "Comment ça se passe ?",
		text: () => "Trois étapes simples, du premier appel à la mise en ligne.",
	},
	contact: {
		headline: "Parlons de votre besoin.",
		text: () =>
			"Un projet à lancer, une appli à faire évoluer, un renfort pour votre équipe ? Contactez-moi pour en discuter.",
	},
};

const OG_IMAGE = siteConfig.ogImage;

/** <head> de l'accueil (une seule page : les chapitres sont des ancres). */
export function viewHead() {
	const { title, description, url } = siteConfig;
	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:type", content: "website" },
			{ property: "og:url", content: url },
			{ property: "og:image", content: OG_IMAGE },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{
				property: "og:image:alt",
				content: `${siteConfig.name}, développeur web indépendant`,
			},
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
			{ name: "twitter:image", content: OG_IMAGE },
		],
		links: [{ rel: "canonical", href: url }],
		scripts: [structuredData()],
	};
}
