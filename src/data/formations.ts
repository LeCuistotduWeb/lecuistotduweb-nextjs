export type Formation = {
	title: string;
	school: string;
	period: string;
	/** Contenu de la formation (frise du parcours : 2 premières lignes) */
	description?: string[];
};

export const FORMATIONS: Formation[] = [
	{
		title: "Chef de projet multimédia, spécialité développement (bac+3)",
		school: "OpenClassrooms",
		period: "2017 — 2019",
		description: [
			"Back-end en PHP et Symfony : blog sans CMS, billetterie en ligne du musée du Louvre",
			"Sites interactifs en HTML5, CSS, JavaScript et Bootstrap, versionnés avec Git",
			"Gestion de projet : cahier des charges, devis, planning et suivi client",
		],
	},
	{
		title: "Designer web, titre professionnel bac+2",
		school: "École Aries, Lyon",
		period: "2016 — 2017",
		description: [
			"Création d'interfaces web et développement front-end de sites responsive",
			"Identité visuelle : logos, illustrations, pictogrammes et icônes",
			"Supports de communication print",
		],
	},
];
