import { createFileRoute } from "@tanstack/react-router";
import { ExcelAppPage } from "#/components/excel-app-page";
import { siteConfig } from "#/config";
import { EXCEL_APP, EXCEL_APP_FAQ } from "#/data/excel-app";
import { jsonLdScript, serviceId, structuredData } from "#/lib/structured-data";

const url = `${siteConfig.url}${EXCEL_APP.path}`;
const OG_IMAGE = `${siteConfig.url}${EXCEL_APP.ogImage}`;

const pageGraph = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebPage",
			"@id": `${url}#webpage`,
			url,
			name: EXCEL_APP.title,
			description: EXCEL_APP.description,
			inLanguage: "fr-FR",
			about: { "@id": `${url}#service` },
			breadcrumb: { "@id": `${url}#breadcrumb` },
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
				{ "@type": "ListItem", position: 2, name: EXCEL_APP.label, item: url },
			],
		},
		{
			"@type": "Service",
			"@id": `${url}#service`,
			name: EXCEL_APP.serviceName,
			serviceType: "Développement d'application web sur mesure",
			description: EXCEL_APP.description,
			url,
			provider: { "@id": serviceId },
			areaServed: { "@type": "Country", name: "France" },
		},
		{
			"@type": "FAQPage",
			"@id": `${url}#faq`,
			mainEntity: EXCEL_APP_FAQ.map(({ question, answer }) => ({
				"@type": "Question",
				name: question,
				acceptedAnswer: { "@type": "Answer", text: answer },
			})),
		},
	],
};

export const Route = createFileRoute("/transformer-excel-en-application")({
	head: () => ({
		meta: [
			{ title: EXCEL_APP.title },
			{ name: "description", content: EXCEL_APP.description },
			{ property: "og:title", content: EXCEL_APP.title },
			{ property: "og:description", content: EXCEL_APP.description },
			{ property: "og:type", content: "website" },
			{ property: "og:url", content: url },
			{ property: "og:locale", content: "fr_FR" },
			{ property: "og:image", content: OG_IMAGE },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: EXCEL_APP.title },
			{ name: "twitter:description", content: EXCEL_APP.description },
			{ name: "twitter:image", content: OG_IMAGE },
		],
		links: [{ rel: "canonical", href: url }],
		scripts: [structuredData(), jsonLdScript(pageGraph)],
	}),
	component: ExcelAppPage,
});
