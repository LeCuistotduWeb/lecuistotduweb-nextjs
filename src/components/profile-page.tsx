import {
	ChefHat,
	Code2,
	Handshake,
	type LucideIcon,
	MapPin,
	MessagesSquare,
	Rocket,
	Sparkles,
	UserRound,
} from "lucide-react";
import { siteConfig } from "#/config";
import { SKILL_GROUPS } from "#/data/skills";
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

// Page Profil : la vraie photo de Gaëtan, son parcours, sa façon de
// travailler, sa stack et l'IA, dans le style du flyer (bandeau bleu nuit,
// titres empilés crème / jaune, cartes numérotées à liseré jaune).

const WIDTH = "max-w-7xl";
const { local } = siteConfig;

const FACTS = [
	"8 ans d'expérience",
	"Développeur depuis 2017",
	`${local.city} (27), ${local.region}`,
];

const PARCOURS: {
	icon: LucideIcon;
	period: string;
	title: string;
	text: string;
}[] = [
	{
		icon: ChefHat,
		period: "Avant 2017",
		title: "La cuisine",
		text: "J'ai d'abord travaillé en cuisine professionnelle. J'en ai gardé le goût du travail bien fait, le sens du timing et l'envie de voir le client repartir content. C'est de là que vient Le Cuistot du Web.",
	},
	{
		icon: Code2,
		period: "Depuis 2017",
		title: "Le code",
		text: "Reconversion, puis 8 ans en agence, en ESN et au sein d'équipes produit : sites, boutiques en ligne, applications à fort trafic et design systems, avec des équipes Produit, UX et Backend.",
	},
	{
		icon: Rocket,
		period: "Aujourd'hui",
		title: "Indépendant",
		text: `Je mets cette expérience au service des commerces, artisans, TPE et PME, depuis ${local.city}, dans l'Eure, et des équipes qui ont besoin d'un renfort React / Node.js.`,
	},
];

const APPROCHE: { icon: LucideIcon; title: string; text: string }[] = [
	{
		icon: UserRound,
		title: "Un seul interlocuteur",
		text: "Du premier échange à la mise en ligne, vous parlez à la personne qui conçoit et développe votre projet.",
	},
	{
		icon: MapPin,
		title: "La proximité",
		text: `Rendez-vous à ${local.city}, à Évreux et dans l'Eure, ou en visio si vous préférez.`,
	},
	{
		icon: MessagesSquare,
		title: "Clair, sans jargon",
		text: "Je vous explique les choix techniques simplement, avec un devis détaillé sous 48 h, sans engagement.",
	},
	{
		icon: Handshake,
		title: "Un suivi dans la durée",
		text: "Prise en main à la livraison, puis mises à jour et évolutions quand votre activité grandit.",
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
				className="absolute top-1/2 left-1/2 size-[min(115%,34rem)] -translate-1/2 rounded-full bg-[#1b314a] max-md:size-[21rem]"
			/>
			<div aria-hidden="true" className="pointer-events-none absolute inset-0">
				<span className="absolute top-[6%] left-[8%] size-5 rounded-full border-2 border-[#f7ebd3]" />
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
					className="absolute -right-2 bottom-2 size-20 rounded-full bg-[#253c59] p-1 ring-4 ring-[#253c59] md:right-0 md:bottom-4 md:size-24"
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
					{/* Bandeau bleu nuit pleine largeur (recto du flyer), qui remonte
					    sous l'en-tête */}
					<div
						aria-hidden="true"
						className="absolute -top-40 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden bg-[#253c59]"
					>
						<div className="absolute -bottom-[45%] -left-[10%] h-[70%] w-[120%] rounded-[50%] bg-[#1b314a]/70" />
					</div>
					<div className="flex flex-col gap-6 md:gap-7">
						<Reveal variant="fade" instant>
							<FreelanceStatusBadge onDark />
						</Reveal>
						<h1 id="profil-title" className="flex flex-col gap-4">
							<Reveal
								as="span"
								variant="fade"
								instant
								delay={100}
								className="text-sm font-bold uppercase tracking-widest text-[#f2b45a] md:text-base"
							>
								Profil · {local.businessName}
							</Reveal>
							<span className="display-title flex flex-col font-bold leading-[1.04] text-balance">
								<RevealWords
									as="span"
									instant
									text={`${siteConfig.name},`}
									delay={200}
									className="text-5xl text-[#f7ebd3] md:text-6xl lg:text-7xl"
								/>
								<RevealWords
									as="span"
									instant
									text={`développeur web freelance à ${local.city}.`}
									delay={400}
									className="mt-2 text-3xl text-[#f2b45a] md:text-4xl lg:text-5xl"
								/>
							</span>
						</h1>
						<Reveal
							as="p"
							variant="rise"
							instant
							delay={550}
							className="max-w-2xl text-lg font-medium leading-relaxed text-[#f7ebd3]/85 md:text-xl"
						>
							Je crée et je fais évoluer des sites et des applications web, pour
							tout type de projet, de l'artisan à l'entreprise. Un seul
							interlocuteur, du premier échange à la mise en ligne, installé à{" "}
							{local.city}, en {local.region}.
						</Reveal>
						<Reveal
							as="ul"
							variant="fade"
							instant
							delay={700}
							className="flex flex-wrap gap-2"
						>
							{FACTS.map((fact) => (
								<li
									key={fact}
									className="flex items-center gap-2 rounded-full bg-[#1b314a] px-3.5 py-1.5 text-sm font-semibold text-[#f7ebd3]"
								>
									<span
										aria-hidden="true"
										className="size-1.5 rounded-full bg-[#f2b45a]"
									/>
									{fact}
								</li>
							))}
						</Reveal>
					</div>
					<div className="order-first md:order-none">
						<Portrait />
					</div>
				</section>

				<section
					aria-labelledby="parcours-title"
					className="flex flex-col gap-10 pt-20 md:pt-28"
				>
					<SectionTitle
						number="01"
						kicker="Mon parcours"
						id="parcours-title"
						title="De la cuisine au code."
					/>
					<ol className="grid gap-4 md:grid-cols-3">
						{PARCOURS.map(({ icon: Icon, period, title, text }, index) => (
							<Reveal
								as="li"
								key={title}
								variant="rise"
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
											{String(index + 1).padStart(2, "0")}
										</span>
										<span className="flex size-10 items-center justify-center rounded-full bg-[#253c59] dark:bg-[#f2b45a]">
											<Icon
												aria-hidden="true"
												className="size-5 text-[#f2b45a] dark:text-[#1b314a]"
											/>
										</span>
									</div>
									<div className="flex flex-col gap-1">
										<p className="text-xs font-bold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]">
											{period}
										</p>
										<h3 className="display-title text-2xl font-bold text-[#253c59] dark:text-[#f7ebd3]">
											{title}
										</h3>
									</div>
									<p className="font-medium leading-relaxed text-[#253c59]/80 dark:text-[#f7ebd3]/75">
										{text}
									</p>
								</BentoCard>
							</Reveal>
						))}
					</ol>
				</section>

				<section
					aria-labelledby="approche-title"
					className="flex flex-col gap-10 pt-20 md:pt-28"
				>
					<SectionTitle
						number="02"
						kicker="Ma façon de travailler"
						id="approche-title"
						title="Proche de vous, du début à la fin."
					/>
					<ul className="grid gap-4 sm:grid-cols-2">
						{APPROCHE.map(({ icon: Icon, title, text }, index) => (
							<Reveal
								as="li"
								key={title}
								variant="rise"
								delay={(index % 2) * 140}
								className="*:h-full"
							>
								<BentoCard as="div" accent className="flex gap-4 p-6 md:p-7">
									<span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#253c59] dark:bg-[#f2b45a]">
										<Icon
											aria-hidden="true"
											className="size-5 text-[#f2b45a] dark:text-[#1b314a]"
										/>
									</span>
									<div className="flex flex-col gap-1.5">
										<h3 className="text-lg font-bold text-[#253c59] dark:text-[#f7ebd3]">
											{title}
										</h3>
										<p className="font-medium leading-relaxed text-[#253c59]/80 dark:text-[#f7ebd3]/75">
											{text}
										</p>
									</div>
								</BentoCard>
							</Reveal>
						))}
					</ul>
				</section>

				<section
					aria-labelledby="stack-profil-title"
					className="flex flex-col gap-10 pt-20 md:pt-28"
				>
					<SectionTitle
						number="03"
						kicker="Ma stack et l'IA"
						id="stack-profil-title"
						title="Des outils solides, et l'IA en renfort."
					/>
					<div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
						<Reveal variant="rise" className="*:h-full">
							<div className="relative isolate flex flex-col gap-4 overflow-hidden rounded-2xl bg-[#253c59] p-7 shadow-[8px_10px_0_#1b314a] md:p-9 dark:bg-[#1b314a] dark:shadow-none dark:ring-1 dark:ring-[#f2b45a]/30">
								<span
									aria-hidden="true"
									className="absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-[#1b314a] dark:bg-[#253c59]"
								/>
								<span className="flex size-11 items-center justify-center rounded-full bg-[#f2b45a]">
									<Sparkles
										aria-hidden="true"
										className="size-5 text-[#1b314a]"
									/>
								</span>
								<h3 className="display-title text-2xl font-bold text-[#f7ebd3] md:text-3xl">
									L'IA au quotidien
								</h3>
								<p className="font-medium leading-relaxed text-[#f7ebd3]/80">
									J'utilise l'IA chaque jour, avec Claude Code notamment, pour
									aller plus vite sur ce qui est répétitif. Chaque ligne est
									relue et testée : l'IA m'assiste, elle ne décide pas à ma
									place.
								</p>
								<p className="font-medium leading-relaxed text-[#f7ebd3]/80">
									Je peux aussi intégrer un assistant IA à votre site, comme
									celui qui répond à vos questions ici.
								</p>
							</div>
						</Reveal>
						<Reveal variant="rise" delay={140} className="*:h-full">
							<BentoCard as="div" className="flex flex-col gap-6 p-7 md:p-9">
								{SKILL_GROUPS.filter((group) => group.id !== "ai").map(
									(group) => (
										<div key={group.id} className="flex flex-col gap-3">
											<h3 className="text-xs font-bold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]">
												{group.label}
											</h3>
											<ul className="flex flex-wrap gap-2">
												{group.items.map((item) => (
													<li
														key={item}
														className="flex items-center gap-2 rounded-full bg-[#253c59] px-3.5 py-1.5 text-sm font-semibold text-[#f7ebd3] dark:bg-[#1b314a]"
													>
														<span
															aria-hidden="true"
															className="size-1.5 rounded-full bg-[#f2b45a]"
														/>
														{item}
													</li>
												))}
											</ul>
										</div>
									),
								)}
							</BentoCard>
						</Reveal>
					</div>
				</section>

				<Reveal variant="scale" className="mt-20 md:mt-28">
					<section
						aria-labelledby="profil-cta-title"
						className="relative isolate overflow-hidden rounded-3xl bg-[#253c59] p-8 md:p-14 dark:bg-[#1b314a]"
					>
						<span
							aria-hidden="true"
							className="absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-[#1b314a] dark:bg-[#253c59]"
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
								<span className="text-[#f7ebd3]">Vous avez un projet ?</span>
								<span className="text-[#f2b45a]">Parlons-en ensemble.</span>
							</h2>
							<p className="max-w-2xl text-lg font-medium leading-relaxed text-[#f7ebd3]/85">
								Un premier échange gratuit et sans engagement, pour définir
								ensemble comment mener à bien votre projet.
							</p>
							<ContactButtons source="/profil" onDark />
						</div>
					</section>
				</Reveal>
			</main>

			<LocalFooter className="max-w-7xl" />
		</div>
	);
}
