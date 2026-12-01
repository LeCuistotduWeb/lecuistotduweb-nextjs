import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "#/components/profile-page";
import { siteConfig } from "#/config";
import { jsonLdScript, personId, structuredData } from "#/lib/structured-data";

// Page Profil (ancienne ancre de l'accueil, devenue une vraie page) : la photo,
// les valeurs et les passions de Gaëtan.
const PATH = "/profil";
const PAGE_URL = `${siteConfig.url}${PATH}`;
const { local } = siteConfig;
const TITLE = `${siteConfig.name}, développeur web freelance à ${local.city} (${local.department}) — ${local.businessName}`;
const DESCRIPTION = `Qui suis-je ? ${siteConfig.name}, développeur web freelance à ${local.city} dans l'Eure : mes valeurs (travail soigné, proximité, honnêteté) et mes passions.`;
const PHOTO = `${siteConfig.url}/portrait-gaetan-boyron.jpg`;

// JSON-LD : page de profil dont l'entité principale est la Person du site
const pageGraph = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "ProfilePage",
			"@id": `${PAGE_URL}#webpage`,
			url: PAGE_URL,
			name: TITLE,
			description: DESCRIPTION,
			inLanguage: "fr-FR",
			primaryImageOfPage: { "@id": `${PAGE_URL}#photo` },
			mainEntity: { "@id": personId },
		},
		{
			"@type": "ImageObject",
			"@id": `${PAGE_URL}#photo`,
			url: PHOTO,
			contentUrl: PHOTO,
			width: 1200,
			height: 1200,
			caption: `${siteConfig.name}, développeur web freelance à ${local.city}`,
		},
		{
			"@type": "Person",
			"@id": personId,
			name: siteConfig.name,
			image: { "@id": `${PAGE_URL}#photo` },
			jobTitle: "Développeur web freelance",
			workLocation: {
				"@type": "Place",
				name: `${local.city} (${local.department}, ${local.region})`,
			},
			description:
				"Développeur web freelance depuis 2017 : sites et applications web rapides, accessibles et faciles à faire évoluer. Passionné de code, d'IA, de cuisine, de musique, de skate, de bricolage et de jeux vidéo.",
		},
	],
};

export const Route = createFileRoute("/profil")({
	head: () => ({
		meta: [
			{ title: TITLE },
			{ name: "description", content: DESCRIPTION },
			{ property: "og:title", content: TITLE },
			{ property: "og:description", content: DESCRIPTION },
			{ property: "og:type", content: "profile" },
			{ property: "og:url", content: PAGE_URL },
			{ property: "og:locale", content: "fr_FR" },
			{ property: "og:image", content: PHOTO },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "1200" },
			{ property: "profile:first_name", content: "Gaëtan" },
			{ property: "profile:last_name", content: "Boyron" },
			{ name: "twitter:card", content: "summary" },
			{ name: "twitter:title", content: TITLE },
			{ name: "twitter:description", content: DESCRIPTION },
			{ name: "twitter:image", content: PHOTO },
		],
		links: [
			{ rel: "canonical", href: PAGE_URL },
			{
				rel: "preload",
				as: "image",
				href: "/portrait-gaetan-boyron-800.webp",
				imageSrcSet:
					"/portrait-gaetan-boyron-400.webp 400w, /portrait-gaetan-boyron-800.webp 800w, /portrait-gaetan-boyron-1200.webp 1200w",
				imageSizes: "(min-width: 768px) 360px, 240px",
			},
		],
		scripts: [structuredData(), jsonLdScript(pageGraph)],
	}),
	component: ProfilePage,
});
