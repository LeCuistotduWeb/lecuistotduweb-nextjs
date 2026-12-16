// Articles du blog : un fichier Markdown par article dans src/content/blog/,
// avec un en-tête (frontmatter) en tête de fichier. Le nom du fichier donne
// l'URL : `fiche-google.md` → /blog/fiche-google.
//
// ---
// title: Titre de l'article (balise <title> et <h1>)
// description: Résumé de 140 à 160 caractères (meta description, liste)
// date: 2026-12-11
// updated: 2026-12-20            (facultatif)
// category: Référencement local
// service: /tarifs               (page service liée, facultatif)
// serviceLabel: Voir les tarifs  (libellé du lien, avec service)
// ---

export type BlogPost = {
	slug: string;
	title: string;
	description: string;
	/** Date de publication, AAAA-MM-JJ */
	date: string;
	/** Date de mise à jour, AAAA-MM-JJ */
	updated?: string;
	category: string;
	/** Page service liée, mise en avant en fin d'article */
	service?: { to: string; label: string };
	/** Corps de l'article, en Markdown (sans le frontmatter) */
	body: string;
	/** Intertitres de niveau 2, pour le sommaire */
	headings: { id: string; text: string }[];
	/** Temps de lecture, en minutes */
	readingTime: number;
};

/** Identifiant d'ancre à partir d'un intertitre : « Les coûts cachés » → « les-couts-caches » */
export function slugify(text: string) {
	return text
		.normalize("NFD")
		.replace(/[̀-ͯ]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

/** Sépare le frontmatter (`clé: valeur`, une par ligne) du corps Markdown */
export function parseFrontmatter(source: string) {
	const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
	if (!match) return { data: {} as Record<string, string>, body: source };
	const data: Record<string, string> = {};
	for (const line of match[1].split(/\r?\n/)) {
		const pair = line.match(/^([A-Za-z]+):\s*(.*)$/);
		if (!pair) continue;
		data[pair[1]] = pair[2].trim().replace(/^(["'])(.*)\1$/, "$2");
	}
	return { data, body: match[2].trim() };
}

/** Texte brut d'un intertitre Markdown (liens, gras et code retirés) */
function plainText(markdown: string) {
	return markdown
		.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
		.replace(/[*_`]/g, "")
		.trim();
}

export function parsePost(slug: string, source: string): BlogPost {
	const { data, body } = parseFrontmatter(source);
	for (const key of ["title", "description", "date", "category"]) {
		if (!data[key])
			throw new Error(`Article « ${slug} » : « ${key} » manquant`);
	}
	const headings = [...body.matchAll(/^## (.+)$/gm)].map(([, raw]) => {
		const text = plainText(raw);
		return { id: slugify(text), text };
	});
	const words = body.split(/\s+/).filter(Boolean).length;
	return {
		slug,
		title: data.title,
		description: data.description,
		date: data.date,
		updated: data.updated || undefined,
		category: data.category,
		service: data.service
			? { to: data.service, label: data.serviceLabel || "En savoir plus" }
			: undefined,
		body,
		headings,
		readingTime: Math.max(1, Math.round(words / 200)),
	};
}

const sources = import.meta.glob<string>("../content/blog/*.md", {
	query: "?raw",
	import: "default",
	eager: true,
});

/** Tous les articles, du plus récent au plus ancien */
export const BLOG_POSTS: BlogPost[] = Object.entries(sources)
	.map(([path, source]) => parsePost(path.replace(/^.*\/|\.md$/g, ""), source))
	.sort(
		(a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
	);

export function getPost(slug: string) {
	return BLOG_POSTS.find((post) => post.slug === slug);
}

/**
 * Bloc ```cards : une carte par ligne, « Titre | Texte | picto | Le bon
 * choix si… » (picto et verdict facultatifs, voir CARD_ICONS dans
 * blog-markdown.tsx ; laisser la cellule du picto vide pour un verdict seul).
 */
export function parseCards(source: string) {
	return source
		.split("\n")
		.map((line) => line.split("|").map((cell) => cell.trim()))
		.filter(([title]) => title)
		.map(([title, text = "", icon, verdict]) => ({
			title,
			text,
			icon: icon || undefined,
			verdict: verdict || undefined,
		}));
}

/**
 * Bloc ```compare : première ligne « Colonne gauche | Colonne droite », puis
 * une ligne par point comparé, « avant | après ».
 */
export function parseCompare(source: string) {
	const [head = [], ...rows] = source
		.split("\n")
		.map((line) => line.split("|").map((cell) => cell.trim()))
		.filter(([first]) => first);
	return {
		left: head[0] ?? "",
		right: head[1] ?? "",
		rows: rows.map(([left = "", right = ""]) => ({ left, right })),
	};
}

export const BLOG_PATH = "/blog";

/** Visuels insérables dans un article (bloc ```visual, voir blog-visuals.tsx) */
export const VISUAL_NAMES = [
	"price-ladder",
	"quote-checker",
	"booking-flow",
	"profile-completer",
	"excel-self-check",
	"local-ranking",
] as const;

export type VisualName = (typeof VISUAL_NAMES)[number];

export const postPath = (slug: string) => `${BLOG_PATH}/${slug}`;

/** Image de partage de l'accueil du blog (scripts/og-image.mjs) */
export const BLOG_OG_IMAGE = "/og-blog.png?v=1";

/** Image de partage d'un article, versionnée par sa date (scripts/og-image.mjs) */
export const postOgImage = (post: BlogPost) =>
	`/og/blog/${post.slug}.png?v=${post.updated ?? post.date}`;

/** « 11 décembre 2026 » */
export function formatDate(date: string) {
	return new Intl.DateTimeFormat("fr-FR", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${date}T00:00:00Z`));
}
