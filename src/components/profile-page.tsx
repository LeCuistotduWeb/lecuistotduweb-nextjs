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
import { FreelanceStatusBadge } from "./freelance-status-badge";
import { LocalFooter, SiteHeader } from "./site-chrome";

// Page Profil : la vraie photo de Gaëtan, ses valeurs et ses passions (pas un
// CV : ni clients ni stack détaillée), dans le style du flyer (bandeau bleu
// nuit, titres empilés crème / jaune, cartes numérotées à liseré jaune).

const WIDTH = "max-w-7xl";
const { local } = siteConfig;

// Repères du haut de page : en pastilles à partir de la tablette, en petite
// grille de chiffres clés sur mobile (les pastilles y passaient à la ligne)
const FACTS = [
	{ pill: "Développeur depuis 2017", value: "2017", label: "mes débuts" },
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
		text: `Un seul interlocuteur, joignable et disponible. On se voit à ${local.city}, à Évreux ou ailleurs dans l'Eure, ou en visio si vous préférez.`,
	},
	{
		icon: ShieldCheck,
		title: "L'honnêteté",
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
		text: "J'aime cuisiner et partager de bons repas avec mes proches. C'est d'ailleurs de là que vient le nom Le Cuistot du Web.",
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
		text: "J'aime concrétiser les idées qui me passent par la tête. Ma plus belle réussite : ma propre borne d'arcade.",
	},
	{
		icon: Gamepad2,
		title: "Les jeux vidéo",
		text: "Joueur occasionnel et un brin nostalgique : les jeux qui ont bercé mon enfance m'ont aussi donné envie de créer.",
	},
];

/** Sur-titre numéroté + titre + trait jaune, comme les sections de l'accueil */
function SectionTitle({
	number,
	kicker,
	title,
	id,
}: {
	number: string;
	kicker: string;
	title: string;
	id: string;
}) {
	return (
		<div className="flex flex-col gap-3">
			<Reveal
				as="p"
				variant="fade"
				className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]"
			>
				<span className="tabular-nums text-[#c98a2e] dark:text-[#f2b45a]">
					{number}
				</span>
				<span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
				{kicker}
			</Reveal>
			<RevealWords
				as="h2"
				id={id}
				text={title}
				delay={100}
				className="display-title max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-balance text-[#253c59] md:text-5xl dark:text-[#f7ebd3]"
			/>
			<span
				aria-hidden="true"
				className="h-1.5 w-16 rounded-full bg-[#f2b45a] md:w-20"
			/>
		</div>
	);
}

/** Photo ronde dans l'anneau jaune, avec l'avatar illustré en médaillon */
function Portrait() {
	return (
		<div className="relative flex justify-center py-6">
			<div
				aria-hidden="true"
				className="absolute top-1/2 left-1/2 size-[min(115%,34rem)] -translate-1/2 rounded-full bg-[#253c59]/6 max-md:size-[21rem] dark:bg-[#253c59]"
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
				{/* L'avatar illustré, en clin d'œil, sur le bord de la photo */}
				<img
					src="/lcdw-avatar-300.webp"
					alt=""
					width={96}
					height={96}
					className="absolute -right-2 bottom-2 size-20 rounded-full bg-[#253c59] p-1 ring-4 ring-[#f7ebd3] dark:ring-[#1b314a] md:right-0 md:bottom-4 md:size-24"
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
					className="relative grid items-center gap-6 pt-8 pb-20 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 md:pt-12 md:pb-24"
				>
					<div className="flex flex-col gap-6 md:gap-7">
						<Reveal variant="fade" instant>
							<FreelanceStatusBadge />
						</Reveal>
						<h1 id="profil-title" className="flex flex-col gap-4">
							<Reveal
								as="span"
								variant="fade"
								instant
								delay={100}
								className="text-sm font-bold uppercase tracking-widest text-[#8c5a12] md:text-base dark:text-[#f2b45a]"
							>
								Profil · {local.businessName}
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
									text={`développeur web freelance à ${local.city}.`}
									delay={400}
									className="mt-2 text-3xl text-[#a86d1a] md:text-4xl lg:text-5xl dark:text-[#f2b45a]"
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
							Voici ce qui me guide dans mon travail et ce qui m'anime au
							quotidien. Pour le reste, on en parle autour d'un café, à{" "}
							{local.city} ou ailleurs dans l'Eure.
						</Reveal>
						<Reveal
							as="ul"
							variant="fade"
							instant
							delay={700}
							className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap"
						>
							{FACTS.map(({ pill, value, label }) => (
								<li
									key={pill}
									className="flex flex-col items-center justify-center gap-0.5 rounded-2xl border-t-4 border-[#f2b45a] bg-white px-2 py-3 text-center shadow-[0_8px_20px_-14px_rgba(37,60,89,0.4)] sm:flex-row sm:gap-2 sm:rounded-full sm:border-t-0 sm:bg-[#253c59] sm:px-3.5 sm:py-1.5 sm:shadow-none dark:bg-[#253c59]"
								>
									<span className="display-title text-xl font-bold text-[#253c59] sm:hidden dark:text-[#f2b45a]">
										{value}
									</span>
									<span className="text-xs font-semibold text-[#253c59]/75 sm:hidden dark:text-[#f7ebd3]/80">
										{label}
									</span>
									<span
										aria-hidden="true"
										className="hidden size-1.5 rounded-full bg-[#f2b45a] sm:block"
									/>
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
					<SectionTitle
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
					aria-labelledby="passions-title"
					className="relative isolate flex flex-col gap-10 pt-20 md:pt-28"
				>
					{/* Anneaux décoratifs discrets, sans fond de section */}
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 -z-10"
					>
						<span className="absolute top-14 right-[6%] size-10 rounded-full border-[3px] border-[#f2b45a]/70" />
						<span className="absolute top-28 right-[14%] size-3 rounded-full bg-[#f2b45a]/80" />
						<span className="absolute bottom-6 left-[2%] size-6 rounded-full border-2 border-[#253c59]/25 dark:border-[#f7ebd3]/30" />
					</div>
					<div className="flex flex-col gap-3">
						<Reveal
							as="p"
							variant="fade"
							className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]"
						>
							<span className="tabular-nums text-[#c98a2e] dark:text-[#f2b45a]">
								02
							</span>
							<span
								aria-hidden="true"
								className="h-px w-6 bg-current opacity-50"
							/>
							Mes passions
						</Reveal>
						<h2
							id="passions-title"
							className="display-title flex max-w-3xl flex-col text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl"
						>
							<span className="text-[#253c59] dark:text-[#f7ebd3]">
								Ce qui m'anime,
							</span>
							<span className="text-[#a86d1a] dark:text-[#f2b45a]">
								dans le code et en dehors.
							</span>
						</h2>
					</div>
					<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{PASSIONS.map(({ icon: Icon, title, text }, index) => (
							<Reveal
								as="li"
								key={title}
								variant="rise"
								delay={(index % 3) * 140}
								className="*:h-full"
							>
								<div className="flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-[6px_8px_0_#253c59] md:p-7 dark:bg-[#253c59] dark:shadow-[6px_8px_0_#132438]">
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

				<Reveal variant="scale" className="mt-20 md:mt-28">
					<section
						aria-labelledby="profil-cta-title"
						className="relative isolate overflow-hidden rounded-3xl border-l-[6px] border-[#f2b45a] bg-white p-8 shadow-[0_10px_30px_-18px_rgba(37,60,89,0.35)] md:p-14 dark:bg-[#253c59]"
					>
						<span
							aria-hidden="true"
							className="absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-[#f7ebd3] dark:bg-[#1b314a]"
						/>
						<span
							aria-hidden="true"
							className="absolute top-8 right-10 size-9 rounded-full border-[3px] border-[#f2b45a]"
						/>
						<span
							aria-hidden="true"
							className="absolute right-28 bottom-12 size-3 rounded-full bg-[#f2b45a]"
						/>
						<div className="flex flex-col gap-6">
							<h2
								id="profil-cta-title"
								className="display-title flex flex-col text-4xl font-bold leading-[1.05] md:text-6xl"
							>
								<span className="text-[#253c59] dark:text-[#f7ebd3]">
									Vous avez un projet ?
								</span>
								<span className="text-[#a86d1a] dark:text-[#f2b45a]">
									Parlons-en ensemble.
								</span>
							</h2>
							<p className="max-w-2xl text-lg font-medium leading-relaxed text-[#253c59]/80 dark:text-[#f7ebd3]/85">
								Un premier échange gratuit et sans engagement, pour définir
								ensemble comment mener à bien votre projet.
							</p>
							<ContactButtons source="/profil" />
						</div>
					</section>
				</Reveal>
			</main>

			<LocalFooter className="max-w-7xl" />
		</div>
	);
}
