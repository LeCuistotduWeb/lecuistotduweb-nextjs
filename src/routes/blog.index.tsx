import { createFileRoute } from "@tanstack/react-router";
import { BlogIndexPage } from "#/components/blog-index-page";
import { siteConfig } from "#/config";
import { BLOG_OG_IMAGE, BLOG_PATH, BLOG_POSTS, postPath } from "#/lib/blog";
import {
	jsonLdScript,
	personId,
	serviceId,
	structuredData,
} from "#/lib/structured-data";

const PAGE_URL = `${siteConfig.url}${BLOG_PATH}`;
const TITLE = `Blog : conseils web pour les TPE — ${siteConfig.local.businessName}`;
const DESCRIPTION = `Prix d'un site internet, fiche Google, réservation en ligne : les conseils de ${siteConfig.name}, développeur web à ${siteConfig.local.city}, pour les TPE et les commerces.`;
const OG_IMAGE = `${siteConfig.url}${BLOG_OG_IMAGE}`;

// JSON-LD : le blog et la liste de ses articles
const pageGraph = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "CollectionPage",
			"@id": `${PAGE_URL}#webpage`,
			url: PAGE_URL,
			name: TITLE,
			description: DESCRIPTION,
			inLanguage: "fr-FR",
			breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
			mainEntity: { "@id": `${PAGE_URL}#blog` },
		},
		{
			"@type": "Blog",
			"@id": `${PAGE_URL}#blog`,
			url: PAGE_URL,
			name: "Le blog du Cuistot du Web",
			description: DESCRIPTION,
			inLanguage: "fr-FR",
			author: { "@id": personId },
			publisher: { "@id": serviceId },
			blogPost: BLOG_POSTS.map((post) => ({
				"@type": "BlogPosting",
				"@id": `${siteConfig.url}${postPath(post.slug)}#article`,
				url: `${siteConfig.url}${postPath(post.slug)}`,
				headline: post.title,
				datePublished: post.date,
			})),
		},
		{
			"@type": "BreadcrumbList",
			"@id": `${PAGE_URL}#breadcrumb`,
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: "Accueil",
					item: `${siteConfig.url}/`,
				},
				{ "@type": "ListItem", position: 2, name: "Blog", item: PAGE_URL },
			],
		},
	],
};

export const Route = createFileRoute("/blog/")({
	head: () => ({
		meta: [
			{ title: TITLE },
			{ name: "description", content: DESCRIPTION },
			{ property: "og:title", content: TITLE },
			{ property: "og:description", content: DESCRIPTION },
			{ property: "og:type", content: "website" },
			{ property: "og:url", content: PAGE_URL },
			{ property: "og:locale", content: "fr_FR" },
			{ property: "og:image", content: OG_IMAGE },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: TITLE },
			{ name: "twitter:description", content: DESCRIPTION },
			{ name: "twitter:image", content: OG_IMAGE },
		],
		links: [{ rel: "canonical", href: PAGE_URL }],
		scripts: [structuredData(), jsonLdScript(pageGraph)],
	}),
	component: BlogIndexPage,
});
