import {
	ChefHat,
	Code2,
	Gamepad2,
	Gem,
	GraduationCap,
	Guitar,
	Hammer,
	type LucideIcon,
	MapPin,
	ShieldCheck,
	Telescope,
} from "lucide-react";
import { siteConfig } from "#/config";
import {
	Reveal,
	RevealWords,
	useStartScrollAnimations,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { BentoCard } from "./bento-card";
import { ContactButtons } from "./contact-actions";
import { ExperienceTimeline } from "./experience-timeline";
import { Confetti, FlyerCta, SectionHeading, SHADOW_CARD } from "./flyer";
import { LocalFooter, SiteHeader } from "./site-chrome";

// Page À propos : la vraie photo de Gaëtan, ses valeurs, son parcours (la frise
// des expériences et formations, venue de l'accueil) et ses passions, dans le
// style du flyer (bandeau bleu
// nuit, titres empilés crème / jaune, cartes numérotées à liseré jaune).

const WIDTH = "max-w-7xl";
const { local } = siteConfig;

// Repères du haut de page : en pastilles à partir de la tablette, en petite
// grille de chiffres clés sur mobile (les pastilles y passaient à la ligne)
const FACTS = [
	{ pill: "8 ans d'expérience", value: "8 ans", label: "d'expérience" },
	{
		pill: `${local.city} (27), ${local.region}`,
		value: local.city,
		label: `${local.department} (27)`,
	},
];

/** Planche de skate (absente de lucide), au trait comme les autres pictos */
function SkateIcon({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className={className}
		>
			<path d="M3 11h18a0 0 0 0 1 0 0 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 0 0 0 0 1 0 0Z" />
			<path d="M3 11 2 9M21 11l1-2" />
			<circle cx="7" cy="17" r="2" />
			<circle cx="17" cy="17" r="2" />
		</svg>
	);
}

type Item = {
	icon: LucideIcon | typeof SkateIcon;
	title: string;
	text: string;
};

const VALEURS: Item[] = [
	{
		icon: Gem,
		title: "Le travail soigné",
		text: "Un site se juge aux détails : rapidité, accessibilité, code propre, testé et documenté. Je soigne chaque page et chaque ligne, jusqu'à la dernière finition.",
	},
	{
		icon: MapPin,
		title: "La proximité",
		text: `Un seul interlocuteur, joignable et disponible. Rencontrons-nous à ${local.city} ou à Paris, ou échangeons en visioconférence.`,
	},
	{
		icon: ShieldCheck,
		title: "La transparence",
		text: "Un devis clair, sans jargon ni surprise. Je vous dis ce dont vous avez besoin, et aussi ce dont vous n'avez pas besoin. Votre site reste à vous.",
	},
	{
		icon: Telescope,
		title: "La curiosité",
		text: "Je fais de la veille en continu et je teste les nouveaux outils avant de vous les proposer. Touche-à-tout, j'aime apprendre et repousser mes limites.",
	},
	{
		icon: GraduationCap,
		title: "La transmission",
		text: "Expliquer simplement, vous rendre autonome sur votre site, partager ce que je sais : un projet réussi, c'est aussi un client qui comprend ce qu'il a.",
	},
];

const PASSIONS: Item[] = [
	{
		icon: Code2,
		title: "Le code et l'IA",
		text: "Une passion avant d'être un métier. Je développe aussi mes propres projets, comme Mon VDI Assistant, un SaaS pour les vendeurs à domicile, et j'explore l'IA au quotidien pour coder mieux et plus vite.",
	},
	{
		icon: ChefHat,
		title: "La cuisine",
		text: "La cuisine, c'est mon premier métier, et j'aime toujours cuisiner et partager de bons repas avec mes proches. C'est d'ailleurs de là que vient le nom Le Cuistot du Web.",
	},
	{
		icon: Guitar,
		title: "La musique",
		text: "Guitariste depuis l'adolescence, un peu pianiste aussi. Plutôt rock, métal et électro, mais ouvert à tous les styles.",
	},
	{
		icon: SkateIcon,
		title: "Le skate",
		text: "Sur une planche depuis mes 14 ans. La culture skate fait partie de qui je suis : on tombe, on se relève, on recommence.",
	},
	{
		icon: Hammer,
		title: "Le bricolage",
		text: "J'aime concrétiser les idées qui me passent par la tête. Mes plus belles réussites : ma propre borne d'arcade et la rénovation de ma maison.",
	},
	{
		icon: Gamepad2,
		title: "Les jeux vidéo",
		text: "Joueur occasionnel et un brin nostalgique : les jeux qui ont bercé mon enfance m'ont aussi donné envie de créer.",
	},
];

/** Photo ronde dans l'anneau jaune, avec l'avatar illustré en médaillon */
function Portrait() {
	return (
		<div className="relative flex justify-center py-6">
			<div
				aria-hidden="true"
				className="absolute top-1/2 left-1/2 size-[min(115%,34rem)] -translate-1/2 rounded-full  max-md:size-[21rem]"
			/>
			<div aria-hidden="true" className="pointer-events-none absolute inset-0">
				<span className="absolute top-[6%] left-[8%] size-5 rounded-full border-2 border-[#253c59]/40 dark:border-[#f7ebd3]" />
				<span className="absolute top-[4%] right-[16%] size-3 rounded-full bg-[#f2b45a]" />
				<span className="absolute right-[4%] bottom-[22%] size-9 rounded-full border-[3px] border-[#f2b45a]" />
				<span className="absolute bottom-[6%] left-[10%] size-2.5 rounded-full bg-[#f2b45a]" />
			</div>
			<div className="relative">
				<span
					aria-hidden="true"
					className="absolute -inset-3 rounded-full border-[3px] border-[#f2b45a] md:-inset-4 md:border-4"
				/>
				<img
					src="/portrait-gaetan-boyron-800.webp"
					srcSet="/portrait-gaetan-boyron-400.webp 400w, /portrait-gaetan-boyron-800.webp 800w, /portrait-gaetan-boyron-1200.webp 1200w"
					sizes="(min-width: 768px) 360px, 240px"
					alt={`Portrait de ${siteConfig.name}, développeur web freelance à ${local.city}`}
					width={360}
					height={360}
					fetchPriority="high"
					className="size-60 rounded-full object-cover md:size-90"
				/>
			</div>
		</div>
	);
}

export function ProfilePage() {
	useStartScrollAnimations(true);

	return (
		<div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
			<SiteHeader className={WIDTH} />

			<main className={cn("mx-auto flex w-full flex-1 flex-col px-4", WIDTH)}>
				<section
					aria-labelledby="profil-title"
					className="relative grid items-center gap-6 pt-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 md:pt-24 md:pb-24"
				>
					<div className="flex flex-col gap-6 md:gap-7">
						<h1 id="profil-title" className="flex flex-col gap-4">
							<Reveal
								as="span"
								variant="fade"
								instant
								delay={100}
								className="text-sm font-bold uppercase tracking-widest text-[#8c5a12] md:text-base dark:text-[#f2b45a]"
							>
								À propos · {local.businessName}
							</Reveal>
							<span className="display-title flex flex-col font-bold leading-[1.04] text-balance">
								<RevealWords
									as="span"
									instant
									text={`${siteConfig.name},`}
									delay={200}
									className="text-5xl text-[#253c59] md:text-6xl lg:text-7xl dark:text-[#f7ebd3]"
								/>
								<RevealWords
									as="span"
									instant
									text={`Développeur web indépendant.`}
									delay={400}
									className="mt-2 text-3xl text-[#a86d1a] md:text-4xl lg:text-[min(2.6rem,3.2vw)] lg:whitespace-nowrap dark:text-[#f2b45a]"
								/>
							</span>
						</h1>
						<Reveal
							as="p"
							variant="rise"
							instant
							delay={550}
							className="max-w-2xl text-lg font-medium leading-relaxed text-[#253c59]/80 md:text-xl dark:text-[#f7ebd3]/85"
						>
							Développeur web depuis 2017, je conçois des sites et des
							applications rapides, accessibles et faciles à faire évoluer.
							Voici mon parcours, ce qui me guide dans mon travail et ce qui
							m'anime au quotidien. Pour le reste, rencontrons-nous autour d'un
							café à {local.city} ou à Paris, ou échangeons en visioconférence.
						</Reveal>
						<Reveal
							as="ul"
							variant="fade"
							instant
							delay={700}
							className="flex gap-3"
						>
							{FACTS.map(({ pill, value, label }) => (
								<li
									key={pill}
									className="flex flex-col items-center sm:justify-center gap-2 rounded-2xl bg-[#1b314a] px-4 py-3 text-center sm:flex-row sm:gap-2 sm:rounded-full sm:px-3.5 sm:py-1.5 w-full sm:w-auto"
								>
									<span
										aria-hidden="true"
										className="size-1.5 rounded-full bg-[#f2b45a] sm:block"
									/>
									<span className="display-title text-xl font-bold text-[#f7ebd3] sm:hidden">
										{value}
									</span>
									<span className="text-xs font-semibold text-[#f7ebd3]/80 sm:hidden">
										{label}
									</span>
									<span className="hidden text-sm font-semibold text-[#f7ebd3] sm:inline">
										{pill}
									</span>
								</li>
							))}
						</Reveal>
					</div>
					<div className="order-first md:order-none">
						<Portrait />
					</div>
				</section>

				<section
					aria-labelledby="valeurs-title"
					className="flex flex-col gap-10 pt-20 md:pt-28"
				>
					<SectionHeading
						number="01"
						kicker="Mes valeurs"
						id="valeurs-title"
						title="Ce qui me guide, à chaque projet."
					/>
					<ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
						{VALEURS.map(({ icon: Icon, title, text }, index) => (
							<Reveal
								as="li"
								key={title}
								variant="rise"
								delay={(index % 3) * 140}
								className={cn(
									"*:h-full lg:col-span-2",
									index === 3 && "lg:col-start-2",
									index === 4 &&
										"sm:col-span-2 sm:mx-auto sm:w-1/2 lg:mx-0 lg:w-auto",
								)}
							>
								<BentoCard
									as="div"
									accent
									className="flex flex-col gap-4 p-6 md:p-8"
								>
									<div className="flex items-center justify-between">
										<span className="display-title text-3xl font-bold tabular-nums text-[#c98a2e] dark:text-[#f2b45a]">
											{String(index + 1).padStart(2, "0")}
										</span>
										<span className="flex size-10 items-center justify-center rounded-full bg-[#253c59] dark:bg-[#f2b45a]">
											<Icon
												aria-hidden="true"
												className="size-5 text-[#f2b45a] dark:text-[#1b314a]"
											/>
										</span>
									</div>
									<h3 className="display-title text-2xl font-bold text-[#253c59] dark:text-[#f7ebd3]">
										{title}
									</h3>
									<p className="font-medium leading-relaxed text-[#253c59]/80 dark:text-[#f7ebd3]/75">
										{text}
									</p>
								</BentoCard>
							</Reveal>
						))}
					</ol>
				</section>

				<section
					id="parcours"
					aria-labelledby="parcours-title"
					className="flex scroll-mt-24 flex-col gap-10 pt-20 md:gap-4 md:pt-28"
				>
					<SectionHeading
						number="02"
						kicker="Mon parcours"
						id="parcours-title"
						title={["De la cuisine au code,", "8 ans de projets web."]}
						intro="Mes formations, puis mes expériences, de la startup au grand groupe : chacune m'a appris à comprendre le besoin pour livrer un produit fiable et fidèle aux attentes."
					/>
					<ExperienceTimeline />
				</section>

				<section
					aria-labelledby="passions-title"
					className="relative isolate flex flex-col gap-10 pt-20 md:pt-28"
				>
					<Confetti />
					<SectionHeading
						number="03"
						kicker="Mes passions"
						id="passions-title"
						title={["Ce qui m'anime,", "dans le code et en dehors."]}
					/>
					<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{PASSIONS.map(({ icon: Icon, title, text }, index) => (
							<Reveal
								as="li"
								key={title}
								variant="rise"
								delay={(index % 3) * 140}
								className="*:h-full"
							>
								<div
									className={cn("flex flex-col gap-3 p-6 md:p-7", SHADOW_CARD)}
								>
									<div className="flex items-center gap-3">
										<span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#253c59] dark:bg-[#f2b45a]">
											<Icon
												aria-hidden="true"
												className="size-5 text-[#f2b45a] dark:text-[#1b314a]"
											/>
										</span>
										<h3 className="display-title text-xl font-bold text-[#253c59] md:text-2xl dark:text-[#f7ebd3]">
											{title}
										</h3>
									</div>
									<p className="font-medium leading-relaxed text-[#253c59]/80 dark:text-[#f7ebd3]/75">
										{text}
									</p>
								</div>
							</Reveal>
						))}
					</ul>
				</section>

				<FlyerCta
					id="profil-cta-title"
					title={["Vous avez un projet ?", "Parlons-en ensemble."]}
					text="Un premier échange gratuit et sans engagement, pour définir ensemble comment mener à bien votre projet."
				>
					<ContactButtons source="/a-propos" />
				</FlyerCta>
			</main>

			<LocalFooter className="max-w-7xl" />
		</div>
	);
}
