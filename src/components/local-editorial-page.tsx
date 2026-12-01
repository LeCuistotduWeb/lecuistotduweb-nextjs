import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, MapPin, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "#/config";
import { getLocalPage } from "#/data/local-pages";
import { WORK_KINDS, WORKS } from "#/data/works";
import { trackEvent } from "#/lib/analytics";
import {
	Reveal,
	RevealWords,
	useStartScrollAnimations,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { BentoCard } from "./bento-card";
import { ContactButtons } from "./contact-actions";
import {
	Bar,
	FlyerCta,
	IconDot,
	Kicker,
	pad2,
	SHADOW_CARD,
	StackedTitle,
	splitTitle,
} from "./flyer";
import { ScrollyStory } from "./local-scrolly";
import { LocalShowcase, PhoneMockup, ZoneMap } from "./local-showcase";
import { OrbitAvatar } from "./orbit-avatar";
import { ProcessTimeline } from "./process-timeline";
import { RelatedPages } from "./related-pages";
import { LocalFooter, SiteHeader } from "./site-chrome";

// Gabarit des pages locales, au style du flyer (comme l'accueil et la page
// À propos) : accroche empilée bleu nuit / ocre, sur-titres numérotés et
// trait jaune, cartes blanches, citation sur bandeau bleu nuit et carte
// d'appel finale. Tout le contenu est dans le HTML serveur.

const STORY =
	"Avant de devenir développeur en 2017, j'ai travaillé en cuisine professionnelle. J'en ai gardé le goût du travail bien fait, le sens du timing et l'envie de voir le client repartir content. C'est de là que vient LeCuistotduWeb.";

const STEPS = [
	{
		title: "On fait connaissance",
		text: "30 minutes en visio, ou en personne si vous préférez (déplacement possible autour de Vernon), pour comprendre votre activité.",
	},
	{
		title: "Vous recevez un devis",
		text: "Périmètre, délais et prix : clair et sans engagement.",
	},
	{
		title: "Je construis votre site",
		text: "Avec des points réguliers et un aperçu en ligne tout au long du projet.",
	},
	{
		title: "On le met en ligne",
		text: "Et je vous montre comment modifier vos contenus vous-même.",
	},
];

const TEXT = "text-[#253c59]/75 dark:text-[#f7ebd3]/75";
const STRONG = "text-[#253c59] dark:text-[#f7ebd3]";
const RULE = "border-t border-[#253c59]/12 dark:border-[#f7ebd3]/12";
const H2 = `display-title text-4xl font-bold leading-[1.05] tracking-tight text-balance md:text-5xl ${STRONG}`;

/**
 * Section ouverte : sur-titre et titre à gauche, contenu à droite
 * (`stacked` : contenu en pleine largeur sous le titre).
 */
function Section({
	number,
	eyebrow,
	title,
	intro,
	aside,
	stacked = false,
	reverse = false,
	children,
}: {
	/** Numéro du sur-titre (01, 02…) */
	number?: string;
	eyebrow?: string;
	title: string;
	intro?: string;
	/** Élément aligné à droite du titre (lien, bouton) */
	aside?: ReactNode;
	stacked?: boolean;
	/** Titre à droite, contenu à gauche (alterne avec les autres sections) */
	reverse?: boolean;
	children: ReactNode;
}) {
	return (
		<section
			className={cn(
				"grid gap-10 pt-20 md:pt-28",
				!stacked &&
					(reverse
						? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20"
						: "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20"),
			)}
		>
			<div
				className={cn(
					"flex flex-col gap-4",
					stacked && "md:flex-row md:items-end md:justify-between",
					reverse && "lg:order-2",
				)}
			>
				<div className="flex flex-col gap-3">
					{eyebrow && <Kicker number={number}>{eyebrow}</Kicker>}
					<RevealWords as="h2" text={title} delay={100} className={H2} />
					<Bar />
					{intro && (
						<Reveal
							as="p"
							delay={250}
							className={`max-w-xl text-lg font-medium leading-relaxed ${TEXT}`}
						>
							{intro}
						</Reveal>
					)}
				</div>
				{aside && <Reveal delay={300}>{aside}</Reveal>}
			</div>
			<Reveal delay={200} className="min-w-0">
				{children}
			</Reveal>
		</section>
	);
}

function Hero({ path }: { path: string }) {
	const page = getLocalPage(path);
	const { local } = siteConfig;
	return (
		<header className="flex flex-col gap-6 py-6 md:py-10">
			<Reveal
				instant
				as="p"
				variant="fade"
				className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#1b314a] px-3.5 py-1.5 text-sm font-semibold text-[#f7ebd3]"
			>
				<MapPin aria-hidden="true" className="size-4 text-[#f2b45a]" />
				Développeur web à {local.city} ({local.postalCode.slice(0, 2)})
			</Reveal>
			<h1 className="flex flex-col gap-4">
				<Reveal
					instant
					as="span"
					variant="fade"
					delay={100}
					className="text-sm font-bold uppercase tracking-widest text-[#8c5a12] md:text-base dark:text-[#f2b45a]"
				>
					{page.heading}
				</Reveal>
				<StackedTitle
					as="span"
					instant
					lines={splitTitle(page.hook)}
					delay={200}
					className="max-w-3xl text-[2.5rem] leading-[1.02] sm:text-5xl lg:text-6xl 2xl:text-7xl"
				/>
			</h1>
			<Bar className="-mt-2" />
			<Reveal
				instant
				delay={450}
				className={`flex max-w-2xl flex-col gap-4 text-lg font-medium leading-relaxed ${TEXT}`}
			>
				{page.intro.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
			</Reveal>
			<Reveal instant delay={600}>
				<ContactButtons source={page.path} />
			</Reveal>
			{/* Mobile : la carte ou le téléphone, épinglés à droite sur grand écran */}
			<div className="md:hidden">
				{page.showcase === "map" ? (
					<ZoneMap highlight={page.area} />
				) : (
					<PhoneMockup screens={[page.showcase]} active={page.showcase} />
				)}
			</div>
		</header>
	);
}

export function LocalEditorialPage({ path }: { path: string }) {
	const page = getLocalPage(path);
	const { local } = siteConfig;
	useStartScrollAnimations(true);
	const works = page.works
		.map((label) => WORKS.find((work) => work.label === label))
		.filter((work) => work !== undefined);
	const WIDTH = "max-w-[110rem] md:px-8 lg:px-12";

	return (
		<div className="flex min-h-dvh flex-col">
			<SiteHeader className={WIDTH} />

			<main className={`mx-auto flex w-full ${WIDTH} flex-1 flex-col px-4`}>
				{page.scrolly ? (
					<ScrollyStory
						steps={page.scrolly}
						initialScreen={page.showcase === "map" ? "vitrine" : page.showcase}
						mapArea={page.showcase === "map" ? page.area : undefined}
						hero={<Hero path={path} />}
						numbered={false}
					/>
				) : (
					<>
						<div className="grid items-center gap-12 py-10 md:min-h-[calc(100svh-7rem)] md:grid-cols-[minmax(0,1fr)_auto]">
							<Hero path={path} />
							<div className="hidden md:block">
								<LocalShowcase page={page} />
							</div>
						</div>
						<ul className="grid gap-4 pt-4 md:grid-cols-3">
							{page.highlights.map(({ icon: Icon, title, text }, index) => (
								<Reveal
									as="li"
									key={title}
									delay={index * 140}
									className="*:h-full"
								>
									<BentoCard
										as="div"
										accent
										className="flex flex-col gap-4 p-6 md:p-8"
									>
										<div className="flex items-center justify-between">
											<span className="display-title text-3xl font-bold tabular-nums text-[#c98a2e] dark:text-[#f2b45a]">
												{pad2(index + 1)}
											</span>
											<IconDot>
												<Icon />
											</IconDot>
										</div>
										<h2
											className={`display-title text-2xl font-bold ${STRONG}`}
										>
											{title}
										</h2>
										<p className={`font-medium leading-relaxed ${TEXT}`}>
											{text}
										</p>
									</BentoCard>
								</Reveal>
							))}
						</ul>
					</>
				)}

				{/* Citation : l'origine du nom, en grand */}
				<section className="relative isolate mt-20 grid items-center gap-10 overflow-hidden rounded-3xl bg-[#1b314a] p-8 md:mt-28 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16 md:p-14 dark:bg-[#132438]">
					<div aria-hidden="true" className="absolute inset-0 -z-10">
						<span className="absolute -top-20 -right-20 size-64 rounded-full border-[3px] border-[#f2b45a]/30" />
						<span className="absolute right-[12%] bottom-10 size-3 rounded-full bg-[#f2b45a]" />
						<span className="absolute bottom-[18%] left-[4%] size-5 rounded-full border-2 border-[#f7ebd3]/30" />
					</div>
					<Reveal variant="scale" className="flex justify-center">
						<OrbitAvatar size={200} text="DE LA CUISINE AU CODE" repeat={2} />
					</Reveal>
					<div className="flex flex-col gap-5">
						<Kicker className="text-[#f2b45a] dark:text-[#f2b45a]">
							Pourquoi « LeCuistotduWeb »
						</Kicker>
						<Reveal
							as="blockquote"
							delay={150}
							className="display-title max-w-4xl text-2xl leading-snug text-balance text-[#f7ebd3] md:text-3xl lg:text-4xl"
						>
							« {page.story ?? STORY} »
						</Reveal>
						<Reveal
							as="p"
							delay={300}
							className="text-sm font-semibold text-[#f2b45a]"
						>
							{siteConfig.name}, développeur web à {local.city}
						</Reveal>
					</div>
				</section>

				{/* Deux traitements : liste en grille sous le titre, ou texte avec
				    paragraphe d'accroche, titre à droite */}
				{page.sections.map((section) =>
					section.points ? (
						<Section key={section.title} title={section.title} stacked>
							<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
								{section.points.map((point, index) => (
									<Reveal
										as="li"
										key={point}
										delay={(index % 3) * 100}
										className={cn(
											"flex items-start gap-4 p-5 md:p-6",
											SHADOW_CARD,
										)}
									>
										<IconDot className="size-9">
											<Check className="size-4!" />
										</IconDot>
										<span
											className={`pt-1 text-lg leading-snug font-semibold ${STRONG}`}
										>
											{point}
										</span>
									</Reveal>
								))}
							</ul>
						</Section>
					) : (
						<Section key={section.title} title={section.title} reverse>
							<div className="flex flex-col gap-6">
								{section.paragraphs?.map((paragraph, index) =>
									index === 0 ? (
										<p
											key={paragraph}
											className={`max-w-2xl border-l-[6px] border-[#f2b45a] pl-6 text-xl leading-relaxed font-semibold md:text-2xl ${STRONG}`}
										>
											{paragraph}
										</p>
									) : (
										<p
											key={paragraph}
											className={`max-w-2xl pl-6 text-lg font-medium leading-relaxed ${TEXT}`}
										>
											{paragraph}
										</p>
									),
								)}
							</div>
						</Section>
					),
				)}

				<Section
					number="01"
					eyebrow="Méthode"
					title="Votre projet, étape par étape"
					stacked
					aside={
						<Link
							to="/tarifs"
							onClick={() => trackEvent("click_pricing", { from: page.path })}
							className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold whitespace-nowrap"
						>
							<span
								className={`underline-offset-4 decoration-[#f2b45a] group-hover:underline ${STRONG}`}
							>
								Voir les tarifs
							</span>
							<span className="flex size-10 items-center justify-center rounded-full border border-[#253c59]/25 transition-[background-color,border-color,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-[#f2b45a] group-hover:bg-[#f2b45a] dark:border-[#f7ebd3]/30">
								<ArrowUpRight
									aria-hidden="true"
									className="size-4 text-[#253c59] transition-colors group-hover:text-[#1b314a] dark:text-[#f7ebd3]"
								/>
							</span>
						</Link>
					}
				>
					<ProcessTimeline steps={STEPS} animated />
				</Section>

				<Section
					number="02"
					eyebrow="Réalisations"
					title="Le même soin pour chaque projet"
					stacked
					aside={
						<Link
							to="/realisations"
							onClick={() =>
								trackEvent("click_all_projects", { from: page.path })
							}
							className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold whitespace-nowrap"
						>
							<span
								className={`underline-offset-4 decoration-[#f2b45a] group-hover:underline ${STRONG}`}
							>
								Voir toutes les réalisations
							</span>
							<span className="flex size-10 items-center justify-center rounded-full border border-[#253c59]/25 transition-[background-color,border-color,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-[#f2b45a] group-hover:bg-[#f2b45a] dark:border-[#f7ebd3]/30">
								<ArrowUpRight
									aria-hidden="true"
									className="size-4 text-[#253c59] transition-colors group-hover:text-[#1b314a] dark:text-[#f7ebd3]"
								/>
							</span>
						</Link>
					}
				>
					<ul className="grid gap-10 md:grid-cols-3 md:gap-8">
						{works.map((work) => (
							<li key={work.label}>
								<Link to="/realisations" className="group flex flex-col gap-4">
									<span className="block overflow-hidden rounded-2xl shadow-[6px_8px_0_#253c59] ring-1 ring-[#253c59]/10 transition-[translate,box-shadow] duration-500 group-hover:-translate-y-1 group-hover:shadow-[8px_12px_0_#253c59] dark:shadow-[6px_8px_0_#0d1a29] dark:ring-white/10">
										<img
											src={work.src}
											srcSet={work.srcSet}
											sizes="(min-width: 768px) 33vw, 100vw"
											alt={`Aperçu du projet ${work.label}`}
											width={640}
											height={400}
											loading="lazy"
											decoding="async"
											className="aspect-[16/10] w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
										/>
									</span>
									<span className="flex flex-col gap-1.5 px-1">
										<span className={`text-sm font-semibold ${TEXT}`}>
											<span className="text-[#8c5a12] dark:text-[#f2b45a]">
												{WORK_KINDS[work.kind]}
											</span>
											{work.details.period && (
												<span className="tabular-nums">
													{" "}
													· {work.details.period}
												</span>
											)}
										</span>
										<span
											className={`display-title text-2xl font-bold ${STRONG}`}
										>
											{work.label}
										</span>
										<span className={`font-medium leading-relaxed ${TEXT}`}>
											{work.description}
										</span>
									</span>
								</Link>
							</li>
						))}
					</ul>
				</Section>

				<Section number="03" eyebrow="FAQ" title="Questions fréquentes">
					<BentoCard as="div" accent className="px-6 py-2 md:px-8">
						{page.faq.map(({ question, answer }, index) => (
							<details
								key={question}
								className={cn("group py-6", index > 0 && RULE)}
							>
								<summary
									className={`flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold md:text-xl ${STRONG}`}
								>
									<h3>{question}</h3>
									<Plus
										aria-hidden="true"
										className="mt-1 size-5 shrink-0 text-[#c98a2e] transition-transform dark:text-[#f2b45a] duration-300 group-open:rotate-45"
									/>
								</summary>
								<p
									className={`mt-4 max-w-2xl font-medium leading-relaxed ${TEXT}`}
								>
									{answer}
								</p>
							</details>
						))}
					</BentoCard>
				</Section>

				{/* Maillage : autres métiers et zones */}
				<RelatedPages path={path} />

				<FlyerCta
					id="local-cta-title"
					title={["On en parle", "autour d'un café ?"]}
					text={`30 minutes en visio ou par téléphone, ou en personne si vous préférez : déplacement possible autour de ${local.city}. Vous recevez ensuite un devis clair, sans engagement.`}
					className="mb-4"
				>
					<ContactButtons source={`${page.path}-bottom`} />
				</FlyerCta>
			</main>

			<LocalFooter wide />
		</div>
	);
}
