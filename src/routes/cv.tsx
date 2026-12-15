import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Globe, Mail, MapPin, Phone, Printer } from "lucide-react";
import { type ReactNode, useEffect } from "react";
import { IconGitHub } from "#/components/icons/github";
import { IconLinkedIn } from "#/components/icons/linkedin";
import { ThemeToggle } from "#/components/theme-toggle";
import { siteConfig } from "#/config";
import { EXPERIENCES } from "#/data/experiences";
import { FORMATIONS } from "#/data/formations";
import { trackEvent } from "#/lib/analytics";

// Version ATS du CV, au style du flyer à l'écran : une seule colonne, texte
// entièrement sélectionnable (donc extractible par les logiciels de
// recrutement), intitulés de section standards, coordonnées écrites en clair
// (URL lisibles, pas seulement « LinkedIn »), compétences classées par
// catégorie. À l'impression, le bandeau bleu nuit et les décors disparaissent :
// PDF A4 blanc, sobre, sans fond à imprimer. Pas d'animation : rien ne doit
// rester masqué dans le PDF.
export const Route = createFileRoute("/cv")({
	head: () => ({
		meta: [
			{
				title: `${siteConfig.name} — CV Développeur Fullstack React / Node.js`,
			},
			{
				name: "description",
				content:
					"CV de Gaëtan Boyron, développeur Fullstack React, Next.js, Node.js et TypeScript : compétences, expériences et formations. Version optimisée pour les recruteurs.",
			},
			{ name: "og:title", content: `${siteConfig.name} — CV` },
			{ name: "og:type", content: "profile" },
			{ name: "og:url", content: `${siteConfig.url}/cv` },
			{ name: "og:image", content: "/lcdw-avatar.png" },
		],
		links: [{ rel: "canonical", href: `${siteConfig.url}/cv` }],
	}),
	component: CvPage,
});

const CV_TITLE = siteConfig.role;

const PROFILE =
	"Développeur web depuis plus de 8 ans, spécialisé dans la conception d'applications React, Next.js, Node.js et TypeScript robustes, performantes et accessibles. J'interviens de la conception à la mise en production, en lien étroit avec les équipes Produit, UX et Backend. Ces dernières années, j'ai contribué à des produits à fort trafic chez Fnac Darty et Infogreffe : architecture frontend, design system, Core Web Vitals et qualité du code.";

const SKILL_GROUPS: { label: string; items: string[] }[] = [
	{
		label: "Front-end",
		items: [
			"React",
			"Next.js",
			"TypeScript",
			"JavaScript",
			"HTML5",
			"CSS3",
			"SCSS",
			"Tailwind CSS",
		],
	},
	{
		label: "Back-end",
		items: ["Node.js", "PHP", "Symfony", "Prisma", "API REST"],
	},
	{ label: "Bases de données", items: ["PostgreSQL", "MySQL"] },
	{
		label: "Hébergement & mise en production",
		items: [
			"Déploiement",
			"Nom de domaine & DNS",
			"SSL / HTTPS",
			"Git",
			"CI/CD (GitHub Actions)",
			"Sauvegardes",
			"Cron",
			"Linux",
			"SSH",
			"Docker",
		],
	},
	{
		label: "Tests",
		items: ["Jest", "React Testing Library", "Cypress", "Playwright"],
	},
	{
		label: "Outils & méthodes",
		items: [
			"Vercel",
			"Storybook",
			"Figma",
			"SEO",
			"Accessibilité",
			"Core Web Vitals",
		],
	},
];

/** URL sans protocole ni « www », décodée (ë du profil LinkedIn) */
const bare = (url: string) =>
	decodeURI(url)
		.replace(/^https?:\/\/(www\.)?/, "")
		.replace(/\/$/, "");

const CONTACTS = [
	{
		icon: MapPin,
		label: `${siteConfig.local.city} (${siteConfig.local.postalCode.slice(0, 2)}), ${siteConfig.local.region}`,
		href: undefined,
	},
	{
		icon: Phone,
		label: siteConfig.phone.display,
		href: `tel:${siteConfig.phone.e164}`,
	},
	{
		icon: Mail,
		label: siteConfig.email,
		href: `mailto:${siteConfig.email}`,
	},
	{
		icon: Globe,
		label: siteConfig.shortUrl,
		href: siteConfig.url,
	},
	{
		icon: IconLinkedIn,
		label: bare(siteConfig.social.linkedin),
		href: siteConfig.social.linkedin,
	},
	{
		icon: IconGitHub,
		label: bare(siteConfig.social.github),
		href: siteConfig.social.github,
	},
];

// Nombre max de puces affichées par expérience : un CV concis se lit mieux et
// reste lisible par les ATS sans noyer les mots-clés.
const MAX_BULLETS = 5;

// Couleurs : bleu nuit / crème à l'écran, encre presque noire à l'impression
const INK = "text-[#253c59] dark:text-[#f7ebd3] print:text-[#111]";
const BODY = "text-[#253c59]/80 dark:text-[#f7ebd3]/80 print:text-[#222]";
const MUTED = "text-[#253c59]/60 dark:text-[#f7ebd3]/60 print:text-[#444]";

/**
 * Section : intitulé standard (lu par les ATS), numéro décoratif à l'écran
 * seulement et trait jaune, comme les sections du site.
 */
function Section({
	number,
	title,
	children,
}: {
	number: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<section className="mt-10 first:mt-0 print:mt-5 print:break-inside-auto">
			<div className="flex items-center gap-3 print:break-after-avoid">
				<span
					aria-hidden="true"
					className="display-title text-xl font-bold tabular-nums text-[#c98a2e] dark:text-[#f2b45a] print:hidden"
				>
					{number}
				</span>
				<h2
					className={`display-title text-2xl font-bold print:text-[13pt] print:uppercase print:tracking-wider ${INK}`}
				>
					{title}
				</h2>
				<span
					aria-hidden="true"
					className="h-px flex-1 bg-[#253c59]/12 dark:bg-[#f7ebd3]/15 print:bg-[#bbb]"
				/>
			</div>
			<span
				aria-hidden="true"
				className="mt-2 block h-1.5 w-14 rounded-full bg-[#f2b45a] print:hidden"
			/>
			<div className="mt-5 print:mt-2">{children}</div>
		</section>
	);
}

function CvPage() {
	// Les variantes dark: (classe .dark) l'emportent sur print: ; on retire donc
	// le thème sombre le temps de l'impression pour toujours sortir un PDF clair,
	// puis on le restaure (vaut aussi pour un Ctrl+P, pas seulement le bouton).
	useEffect(() => {
		const root = document.documentElement;
		let wasDark = false;
		const before = () => {
			wasDark = root.classList.contains("dark");
			if (wasDark) root.classList.remove("dark");
		};
		const after = () => {
			if (wasDark) root.classList.add("dark");
		};
		window.addEventListener("beforeprint", before);
		window.addEventListener("afterprint", after);
		return () => {
			window.removeEventListener("beforeprint", before);
			window.removeEventListener("afterprint", after);
		};
	}, []);

	return (
		<main className="min-h-screen px-4 py-8 md:py-12 print:min-h-0 print:p-0">
			<div className="mx-auto w-full max-w-5xl print:max-w-none">
				{/* Barre d'actions : absente de l'impression / du PDF */}
				<div className="mb-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
					<Link
						to="/"
						className="group inline-flex w-fit items-center gap-2 text-sm font-semibold"
					>
						<ArrowLeft
							aria-hidden="true"
							className="size-4 text-[#8c5a12] transition-transform group-hover:-translate-x-0.5 dark:text-[#f2b45a]"
						/>
						<span className="text-[#253c59] underline-offset-4 group-hover:underline dark:text-[#f7ebd3]">
							Retour au site
						</span>
					</Link>
					<button
						type="button"
						onClick={() => {
							trackEvent("click_print_cv");
							window.print();
						}}
						className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f2b45a] px-5 py-2.5 text-sm font-bold shadow-[0_5px_0_#253c59] transition-colors hover:bg-[#f7c97f] dark:shadow-[0_5px_0_#0d1a29]"
					>
						<Printer aria-hidden="true" className="size-4 text-[#1b314a]" />
						<span className="text-[#1b314a]">
							Imprimer / Enregistrer en PDF
						</span>
					</button>
				</div>

				<article className="overflow-hidden rounded-3xl bg-white shadow-[6px_8px_0_#253c59] dark:bg-[#253c59] dark:shadow-[6px_8px_0_#0d1a29] print:overflow-visible print:rounded-none print:bg-white print:shadow-none">
					{/* En-tête : bandeau bleu nuit à l'écran, simple en-tête à l'impression */}
					<header className="relative isolate overflow-hidden bg-[#1b314a] print:static print:isolation-auto print:overflow-visible px-7 py-9 md:px-12 md:py-11 dark:bg-[#132438] print:bg-white print:p-0 print:pb-3">
						<div
							aria-hidden="true"
							className="absolute inset-0 -z-10 print:hidden"
						>
							<span className="absolute -top-24 -right-24 size-52 rounded-full border-[3px] border-[#f2b45a]/35 md:-top-16 md:-right-16" />
							<span className="absolute top-10 right-24 size-3 rounded-full bg-[#f2b45a] max-md:hidden" />
							<span className="absolute right-10 bottom-8 size-6 rounded-full border-2 border-[#f7ebd3]/30 max-md:hidden" />
						</div>
						<div className="flex flex-col gap-7 sm:flex-row sm:items-center md:gap-10 print:flex-row print:items-center print:gap-5">
							<div className="relative shrink-0 self-start sm:self-center print:self-center">
								<span
									aria-hidden="true"
									className="absolute -inset-2 rounded-full border-[3px] border-[#f2b45a] md:-inset-2.5 print:hidden"
								/>
								<img
									src="/portrait-gaetan-boyron-400.webp"
									srcSet="/portrait-gaetan-boyron-400.webp 400w, /portrait-gaetan-boyron-800.webp 800w"
									sizes="(min-width: 768px) 176px, 128px"
									alt={`Portrait de ${siteConfig.name}`}
									width={176}
									height={176}
									className="size-32 rounded-full object-cover md:size-44 print:size-[28mm]"
								/>
							</div>
							<div className="min-w-0">
								<h1 className="display-title text-4xl font-bold text-[#f7ebd3] md:text-5xl print:text-[24pt] print:text-[#111]">
									{siteConfig.name}
								</h1>
								<p className="display-title mt-1 text-xl font-bold text-[#f2b45a] md:text-2xl print:mt-0 print:text-[14pt] print:text-[#8c5a12]">
									{CV_TITLE}
								</p>
								<span
									aria-hidden="true"
									className="mt-4 block h-1.5 w-16 rounded-full bg-[#f2b45a] print:hidden"
								/>
								<ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#f7ebd3]/85 print:mt-2 print:gap-x-4 print:gap-y-0.5 print:text-[9.5pt] print:text-[#222]">
									{CONTACTS.map(({ icon: Icon, label, href }) => {
										const content = (
											<>
												<Icon
													aria-hidden="true"
													className="size-4 shrink-0 text-[#f2b45a] print:size-3 print:text-[#8c5a12]"
												/>
												{/* Couleur sur un span : le style global des liens l'emporterait */}
												<span className="text-[#f7ebd3]/85 underline-offset-4 group-hover:text-[#f7ebd3] group-hover:underline print:text-[#222]">
													{label}
												</span>
											</>
										);
										const external = href?.startsWith("http");
										return (
											<li key={label}>
												{href ? (
													<a
														href={href}
														{...(external && {
															target: "_blank",
															rel: "noopener noreferrer",
														})}
														className="group inline-flex items-center gap-1.5"
													>
														{content}
													</a>
												) : (
													<span className="inline-flex items-center gap-1.5">
														{content}
													</span>
												)}
											</li>
										);
									})}
								</ul>
							</div>
						</div>
					</header>

					<div className="px-7 py-9 md:px-12 md:py-11 print:p-0 print:pt-1 print:text-[10pt] print:leading-snug">
						<Section number="01" title="Profil">
							<p className={`leading-relaxed print:leading-snug ${BODY}`}>
								{PROFILE}
							</p>
						</Section>

						<Section number="02" title="Compétences">
							<dl className="flex flex-col gap-3 print:gap-1">
								{SKILL_GROUPS.map((group) => (
									<div
										key={group.label}
										className="grid grid-cols-1 gap-1 sm:grid-cols-[10rem_1fr] print:grid-cols-[9rem_1fr] print:gap-0"
									>
										<dt className={`font-semibold ${INK}`}>{group.label}</dt>
										<dd className={BODY}>{group.items.join(", ")}</dd>
									</div>
								))}
							</dl>
						</Section>

						<Section number="03" title="Expériences professionnelles">
							<div className="flex flex-col gap-7 print:gap-3">
								{EXPERIENCES.map((xp) => (
									<div
										key={`${xp.company}-${xp.period}`}
										className="border-l-[5px] border-[#f2b45a] pl-4 print:break-inside-avoid print:border-l-2 print:border-[#c98a2e] print:pl-3"
									>
										<div className="flex flex-wrap items-baseline justify-between gap-x-4">
											<h3
												className={`text-lg font-bold print:text-[11pt] ${INK}`}
											>
												{xp.title} — {xp.company}
											</h3>
											<span
												className={`text-sm font-semibold tabular-nums print:text-[9.5pt] ${MUTED}`}
											>
												{xp.period}
											</span>
										</div>
										{xp.description && xp.description.length > 0 && (
											<ul
												className={`mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed marker:text-[#c98a2e] print:mt-1 print:space-y-0 print:text-[10pt] print:leading-snug ${BODY}`}
											>
												{xp.description.slice(0, MAX_BULLETS).map((line) => (
													<li key={line}>{line}</li>
												))}
											</ul>
										)}
										{xp.stack && xp.stack.length > 0 && (
											<p
												className={`mt-2 text-sm print:mt-1 print:text-[9.5pt] ${BODY}`}
											>
												<span className={`font-semibold ${INK}`}>
													Technos :
												</span>{" "}
												{xp.stack.join(", ")}
											</p>
										)}
									</div>
								))}
							</div>
						</Section>

						<Section number="04" title="Formation">
							<div className="flex flex-col gap-4 print:gap-1.5">
								{FORMATIONS.map((f) => (
									<div
										key={f.school}
										className="flex flex-wrap items-baseline justify-between gap-x-4 print:break-inside-avoid"
									>
										<div>
											<h3 className={`font-bold print:text-[10.5pt] ${INK}`}>
												{f.title}
											</h3>
											<p className={`text-sm ${MUTED}`}>{f.school}</p>
										</div>
										<span
											className={`text-sm font-semibold tabular-nums print:text-[9.5pt] ${MUTED}`}
										>
											{f.period}
										</span>
										{f.description && f.description.length > 0 && (
											<ul
												className={`mt-1 w-full list-disc space-y-1 pl-5 text-[15px] leading-relaxed marker:text-[#c98a2e] print:space-y-0 print:text-[10pt] print:leading-snug ${BODY}`}
											>
												{f.description.map((line) => (
													<li key={line}>{line}</li>
												))}
											</ul>
										)}
									</div>
								))}
							</div>
						</Section>
					</div>
				</article>
			</div>
			<ThemeToggle className="print:hidden" />
		</main>
	);
}
