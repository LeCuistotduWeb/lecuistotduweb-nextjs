import { createFileRoute } from "@tanstack/react-router";
import { siteConfig } from "#/config";
import { EXCEL_APP } from "#/data/excel-app";
import { LOCAL_PAGES } from "#/data/local-pages";
import { BLOG_PATH, BLOG_POSTS, postPath } from "#/lib/blog";

// Plan du site pour les moteurs de recherche, déclaré dans robots.txt.
// Accueil (ses chapitres sont des ancres), pages locales, réalisations, blog
// (avec la date de mise à jour de chaque article) et CV ;
// pas /link ni /carte (noindex), ni les redirections (/experience…).
const PAGES: { path: string; priority: string; lastmod?: string }[] = [
	{ path: "/", priority: "1.0" },
	...LOCAL_PAGES.map((page) => ({ path: page.path, priority: "0.9" })),
	{ path: EXCEL_APP.path, priority: "0.9" },
	{ path: "/a-propos", priority: "0.8" },
	{ path: "/realisations", priority: "0.8" },
	{ path: "/tarifs", priority: "0.8" },
	{ path: "/developpeur-react-node", priority: "0.7" },
	{ path: BLOG_PATH, priority: "0.7" },
	...BLOG_POSTS.map((post) => ({
		path: postPath(post.slug),
		priority: "0.6",
		lastmod: post.updated ?? post.date,
	})),
	{ path: "/cv", priority: "0.5" },
];

export function sitemapXml() {
	const urls = PAGES.map(
		({ path, priority, lastmod }) =>
			`<url><loc>${siteConfig.url}${path === "/" ? "/" : path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}<priority>${priority}</priority></url>`,
	).join("");
	return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}

export const Route = createFileRoute("/sitemap.xml")({
	server: {
		handlers: {
			GET: () =>
				new Response(sitemapXml(), {
					headers: {
						"Content-Type": "application/xml; charset=utf-8",
						"Cache-Control": "public, max-age=3600",
					},
				}),
		},
	},
});
