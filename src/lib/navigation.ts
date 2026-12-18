import type { LucideIcon } from "lucide-react";
import {
	Briefcase,
	FileSpreadsheet,
	MapPin,
	Scissors,
	UtensilsCrossed,
} from "lucide-react";
import { EXCEL_APP } from "#/data/excel-app";
import { LOCAL_PAGES, type LocalPage } from "#/data/local-pages";

// Liens de navigation du site, en un seul endroit : menu de l'en-tête (et son
// sous-menu « Services »), pied de page, cartes de l'accueil et maillage en
// bas des pages locales. Les pages métier et de zone viennent de
// src/data/local-pages.ts ; on n'y ajoute qu'un libellé court et un picto.

export type NavLink = {
	to: string;
	hash?: string;
	label: string;
};

export type ServiceLink = NavLink & {
	/** Phrase courte sous le libellé (sous-menu, cartes de l'accueil) */
	text: string;
	icon: LucideIcon;
	kind: LocalPage["kind"] | "app";
};

const SERVICE_META: Record<
	string,
	{ label: string; text: string; icon: LucideIcon }
> = {
	"/site-internet-restaurant": {
		label: "Restaurant",
		text: "Carte à jour, réservations et fiche Google pour remplir vos tables.",
		icon: UtensilsCrossed,
	},
	"/site-internet-salon-coiffure-esthetique": {
		label: "Salon de coiffure & esthétique",
		text: "Vos prestations, vos réalisations et la prise de rendez-vous en ligne.",
		icon: Scissors,
	},
	"/site-internet-tpe-pme": {
		label: "TPE et PME",
		text: "Un site vitrine clair qui rassure et vous apporte des demandes de devis.",
		icon: Briefcase,
	},
	"/creation-site-internet-vernon": {
		label: "Vernon",
		text: "Saint-Marcel, Saint-Just, Giverny et alentours.",
		icon: MapPin,
	},
	"/creation-site-internet-evreux": {
		label: "Évreux",
		text: "Évreux et son agglomération.",
		icon: MapPin,
	},
	"/developpeur-web-eure": {
		label: "Eure",
		text: "Partout dans le département, en visio ou sur place.",
		icon: MapPin,
	},
};

function toServiceLink(page: LocalPage): ServiceLink {
	const meta = SERVICE_META[page.path];
	return {
		to: page.path,
		label: meta?.label ?? page.label,
		text: meta?.text ?? "",
		icon: meta?.icon ?? MapPin,
		kind: page.kind,
	};
}

export const METIER_LINKS: ServiceLink[] = LOCAL_PAGES.filter(
	(p) => p.kind === "metier",
).map(toServiceLink);

export const ZONE_LINKS: ServiceLink[] = LOCAL_PAGES.filter(
	(p) => p.kind === "zone",
).map(toServiceLink);

/** Page « Transformer un fichier Excel ou CSV en application » */
export const EXCEL_APP_LINK: ServiceLink = {
	to: EXCEL_APP.path,
	label: EXCEL_APP.label,
	text: EXCEL_APP.navText,
	icon: FileSpreadsheet,
	kind: "app",
};

/** Sous-menu « Votre projet » de l'en-tête : métiers, zones et sur mesure */
export const SERVICE_GROUPS = [
	{ id: "metier", label: "Par métier", items: METIER_LINKS },
	{ id: "zone", label: "Par zone", items: ZONE_LINKS },
	{ id: "app", label: "Sur mesure", items: [EXCEL_APP_LINK] },
] as const;

/** Entrées de premier niveau de l'en-tête, après « Votre projet » (même ordre
 * que les chapitres de l'accueil) */
export const MAIN_NAV: NavLink[] = [
	{ to: "/realisations", label: "Réalisations" },
	{ to: "/a-propos", label: "À propos" },
	{ to: "/tarifs", label: "Tarifs" },
	{ to: "/blog", label: "Blog" },
];

export const CONTACT_LINK: NavLink = {
	to: "/",
	hash: "contact",
	label: "Contact",
};
export const OFFERS_LINK: NavLink = {
	to: "/",
	hash: "offre",
	label: "Votre projet",
};

/** Colonne « Le site » du pied de page */
export const FOOTER_SITE_LINKS: NavLink[] = [
	{ to: "/a-propos", label: "À propos" },
	{ to: "/realisations", label: "Réalisations" },
	OFFERS_LINK,
	{ to: "/tarifs", label: "Tarifs" },
	{ to: EXCEL_APP.path, label: EXCEL_APP.label },
	{ to: "/blog", label: "Blog" },
	{ to: "/cv", label: "CV" },
	{ to: "/developpeur-react-node", label: "Vous recrutez ?" },
	CONTACT_LINK,
];

/**
 * Maillage en bas d'une page locale : pour une page métier, les deux autres
 * métiers puis les zones ; pour une page de zone, les métiers puis les deux
 * autres zones.
 */
export function getRelatedLinks(path: string) {
	const current = LOCAL_PAGES.find((p) => p.path === path);
	const isMetier = current?.kind === "metier";
	const metiers = METIER_LINKS.filter((l) => l.to !== path);
	const zones = ZONE_LINKS.filter((l) => l.to !== path);
	return isMetier
		? { kind: "metier" as const, metiers, zones }
		: { kind: "zone" as const, metiers, zones };
}
