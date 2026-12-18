import { siteConfig } from "#/config";
import { structuredData } from "#/lib/structured-data";

// Chapitres de la page d'accueil, dans l'ordre du scroll. Chaque chapitre a
// son ancre (/#projets, /#offre…) ; les anciennes routes (/projets…)
// redirigent vers elle.
export const VIEWS = [
	{ id: "accueil", label: "Présentation" },
	{ id: "offre", label: "Votre projet" },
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
	projets: {
		headline: "Des projets réalisés avec soin.",
		text: () =>
			"Boutique, formation en ligne ou portfolio : chaque projet a été pensé, construit et livré avec exigence. Le vôtre mérite le même soin.",
	},
	offre: {
		headline: "Un site qui répond à votre besoin.",
		text: () =>
			"Commerçants, artisans, TPE et PME : un site clair et bien placé sur Google.",
	},
	profil: {
		headline: "Un seul interlocuteur, du début à la fin.",
		text: () =>
			`Basé à ${siteConfig.local.city}, je vous accompagne du premier échange à la mise en ligne, en Normandie ou à distance.`,
	},
	methode: {
		headline: "Comment je travaille.",
		text: () =>
			"On définit ensemble votre besoin, je vous envoie un devis clair, puis je réalise votre site jusqu'à sa mise en ligne.",
	},
	contact: {
		headline: "Parlons de votre besoin.",
		text: () =>
			"Un site à créer, une application à faire évoluer ? Contactez-moi pour en discuter.",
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
