// Contenu de la page /transformer-excel-en-application : visiteurs qui
// cherchent à afficher, modifier ou convertir un fichier .xlsx / .csv en
// application. Partagé entre la page et son <head> (JSON-LD FAQ).

export const EXCEL_APP_PATH = "/transformer-excel-en-application";

export const EXCEL_APP = {
	path: EXCEL_APP_PATH,
	/** Balise <title> : moins de 65 caractères */
	title: "Transformer un fichier Excel ou CSV en application web",
	/** Meta description : 140 à 160 caractères */
	description:
		"Votre fichier Excel ou CSV devient une application web sur mesure : recherche, saisie à plusieurs, mobile. Essayez la démo interactive.",
	serviceName: "Transformation de fichiers Excel et CSV en application web",
	/** Libellé court : menu, liens internes */
	label: "Excel en application",
	navText: "Votre fichier Excel ou CSV transformé en application web.",
	/** Image de partage, générée par scripts/og-image.mjs (incrémenter ?v=) */
	ogImage: "/og-excel-application.png?v=1",
};

export const EXCEL_APP_FAQ: { question: string; answer: string }[] = [
	{
		question:
			"Combien coûte une application créée à partir d'un fichier Excel ?",
		answer:
			"Chaque application est chiffrée sur devis : le prix dépend du nombre d'écrans, d'utilisateurs et de règles de calcul. Le premier échange de 30 minutes est gratuit, et vous recevez ensuite un devis clair, sans engagement.",
	},
	{
		question: "Pourquoi ne pas utiliser AppSheet, Airtable ou Glide ?",
		answer:
			"Ces outils no-code sont parfaits pour tester une idée avec une petite équipe. Mais l'abonnement est facturé par utilisateur, et ils montrent vite leurs limites dès que vos règles sortent du cadre prévu. Une application sur mesure suit exactement votre façon de travailler, et elle vous appartient. Si un outil no-code suffit à votre besoin, je vous le dis dès le premier échange.",
	},
	{
		question: "Pourrai-je continuer à utiliser Excel ?",
		answer:
			"Oui. Vous pouvez importer un fichier pour mettre à jour vos données, et les exporter à tout moment en .xlsx ou en .csv, par exemple pour votre comptable.",
	},
	{
		question:
			"Mon fichier contient des formules complexes : est-ce un problème ?",
		answer:
			"Non. Je reprends vos règles de calcul dans l'application : elles deviennent fiables et ne peuvent plus être effacées par erreur. C'est souvent l'occasion de les clarifier ensemble.",
	},
	{
		question: "Mes données sont-elles en sécurité ?",
		answer:
			"Oui. Dans votre application, chaque utilisateur a son propre compte protégé par un mot de passe, et ne voit que ce qui le concerne.",
	},
	{
		question: "Faut-il installer un logiciel ?",
		answer:
			"Non. L'application s'ouvre dans un navigateur, sur ordinateur, tablette ou téléphone. Elle peut aussi s'ajouter à l'écran d'accueil du téléphone, comme une application mobile.",
	},
	{
		question: "Quels fichiers peut-on transformer ?",
		answer:
			"Tous les tableurs conviennent : Excel (.xlsx ou .xls), CSV, Google Sheets, LibreOffice ou Numbers.",
	},
];

/** Section « Excel, no-code ou sur mesure ? » : comparaison honnête des trois options */
export const EXCEL_APP_OPTIONS: {
	name: string;
	examples: string;
	pros: string[];
	cons: string[];
	verdict: string;
	featured?: boolean;
}[] = [
	{
		name: "Excel ou Google Sheets",
		examples: "Le tableur partagé",
		pros: [
			"Gratuit ou presque, et connu de tous.",
			"Très souple : une colonne s'ajoute en deux secondes.",
		],
		cons: [
			"Erreurs et doublons dès que l'on est plusieurs.",
			"Peu pratique sur un téléphone.",
		],
		verdict: "vous êtes une ou deux personnes à vous en servir.",
	},
	{
		name: "Un outil no-code",
		examples: "AppSheet, Airtable, Glide…",
		pros: [
			"Une première version en quelques jours.",
			"Aucune ligne de code à écrire.",
		],
		cons: [
			"Un abonnement par utilisateur, qui grimpe avec l'équipe.",
			"Vite limité dès que vos règles sortent du cadre prévu.",
			"Vos données dépendent de la plateforme.",
		],
		verdict: "vous voulez tester une idée avec une petite équipe.",
	},
	{
		name: "Une application sur mesure",
		examples: "Développée pour vous",
		pros: [
			"Vos règles métier, sans compromis.",
			"Pas de coût par utilisateur : l'équipe peut grandir.",
			"L'application et les données vous appartiennent.",
		],
		cons: [
			"Un investissement de départ, chiffré sur devis.",
			"Quelques semaines de développement.",
		],
		verdict:
			"l'outil est au cœur de votre activité et plusieurs personnes s'en servent chaque jour.",
		featured: true,
	},
];
