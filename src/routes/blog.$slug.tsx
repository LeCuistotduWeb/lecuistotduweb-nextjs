import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogPostPage } from "#/components/blog-post-page";
import { siteConfig } from "#/config";
import {
	BLOG_PATH,
	type BlogPost,
	getPost,
	postOgImage,
	postPath,
} from "#/lib/blog";
import {
	jsonLdScript,
	personId,
	serviceId,
	structuredData,
} from "#/lib/structured-data";

function postHead(post: BlogPost) {
	const url = `${siteConfig.url}${postPath(post.slug)}`;
	// Nom du site ajouté seulement si la balise <title> reste sous 65 caractères
	const suffix = ` — ${siteConfig.local.businessName}`;
	const title =
		post.title.length + suffix.length <= 65 ? post.title + suffix : post.title;
	const modified = post.updated ?? post.date;
	const ogImage = `${siteConfig.url}${postOgImage(post)}`;

	// JSON-LD : article (auteur, dates) et fil d'Ariane
	const pageGraph = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				"@id": `${url}#webpage`,
				url,
				name: title,
				description: post.description,
				inLanguage: "fr-FR",
				breadcrumb: { "@id": `${url}#breadcrumb` },
				mainEntity: { "@id": `${url}#article` },
			},
			{
				"@type": "BlogPosting",
				"@id": `${url}#article`,
				url,
				mainEntityOfPage: { "@id": `${url}#webpage` },
				headline: post.title,
				description: post.description,
				articleSection: post.category,
				inLanguage: "fr-FR",
				datePublished: post.date,
				dateModified: modified,
				image: ogImage,
				author: { "@id": personId },
				publisher: { "@id": serviceId },
				isPartOf: { "@id": `${siteConfig.url}${BLOG_PATH}#blog` },
			},
			{
				"@type": "BreadcrumbList",
				"@id": `${url}#breadcrumb`,
				itemListElement: [
					{
						"@type": "ListItem",
						position: 1,
						name: "Accueil",
						item: `${siteConfig.url}/`,
					},
					{
						"@type": "ListItem",
						position: 2,
						name: "Blog",
						item: `${siteConfig.url}${BLOG_PATH}`,
					},
					{ "@type": "ListItem", position: 3, name: post.title, item: url },
				],
			},
		],
	};

	return {
		meta: [
			{ title },
			{ name: "description", content: post.description },
			{ property: "og:title", content: post.title },
			{ property: "og:description", content: post.description },
			{ property: "og:type", content: "article" },
			{ property: "og:url", content: url },
			{ property: "og:locale", content: "fr_FR" },
			{ property: "og:image", content: ogImage },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{ property: "article:published_time", content: post.date },
			{ property: "article:modified_time", content: modified },
			{ property: "article:section", content: post.category },
			{ name: "author", content: siteConfig.name },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: post.title },
			{ name: "twitter:description", content: post.description },
			{ name: "twitter:image", content: ogImage },
		],
		links: [{ rel: "canonical", href: url }],
		scripts: [structuredData(), jsonLdScript(pageGraph)],
	};
}

export const Route = createFileRoute("/blog/$slug")({
	loader: ({ params }) => {
		const post = getPost(params.slug);
		if (!post) throw notFound();
		return post;
	},
	head: ({ loaderData }) => (loaderData ? postHead(loaderData) : {}),
	component: PostRoute,
});

function PostRoute() {
	const post = Route.useLoaderData();
	return <BlogPostPage post={post} />;
}
