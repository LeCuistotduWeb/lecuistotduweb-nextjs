import { createFileRoute } from "@tanstack/react-router";
import { TechPage } from "#/components/tech-page";
import { siteConfig } from "#/config";
import { jsonLdScript, personId, structuredData } from "#/lib/structured-data";

// Page des équipes tech et des ESN (CDI, CDD, freelance ou régie). L'ancienne
// URL /freelance y redirige.
const PATH = "/developpeur-react-node";
const PAGE_URL = `${siteConfig.url}${PATH}`;
const TITLE = `Développeur fullstack React / Node.js — CDI, CDD ou freelance — ${siteConfig.name}`;
const DESCRIPTION = `${siteConfig.name}, développeur fullstack React, Next.js et Node.js depuis 2017 : disponible en CDI, CDD, freelance ou régie via ESN, sur site à Paris ou Rouen, ou à distance.`;
const OG_IMAGE = siteConfig.ogImage;

const pageGraph = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebPage",
			"@id": `${PAGE_URL}#webpage`,
			url: PAGE_URL,
			name: TITLE,
			description: DESCRIPTION,
			inLanguage: "fr-FR",
			about: { "@id": personId },
		},
	],
};

export const Route = createFileRoute("/developpeur-react-node")({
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
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: TITLE },
			{ name: "twitter:description", content: DESCRIPTION },
			{ name: "twitter:image", content: OG_IMAGE },
		],
		links: [{ rel: "canonical", href: PAGE_URL }],
		scripts: [structuredData(), jsonLdScript(pageGraph)],
	}),
	component: TechPage,
});
