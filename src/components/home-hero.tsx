import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import { siteConfig } from "#/config";
import { trackEvent } from "#/lib/analytics";
import { bookingUrl, openBooking } from "#/lib/booking";
import {
	Reveal,
	RevealWords,
	useParallax,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { FreelanceStatusBadge } from "./freelance-status-badge";
import { OrbitAvatar } from "./orbit-avatar";

// Hero de l'accueil, dans l'esprit du flyer : bandeau bleu nuit pleine
// largeur, titre empilé crème / jaune, sceau de la carte de visite (cible du
// vol de l'avatar à la fin de l'écran de chargement) et carte numérotée.

const SOLUTIONS = [
	"Site vitrine",
	"Refonte de site",
	"Boutique en ligne",
	"Application sur mesure",
	"Référencement local",
];

const FACTS = [
	"8 ans d'expérience",
	"React / Next.js",
	"Node.js · TypeScript",
	`${siteConfig.local.city} (27)`,
];

/** Anneaux et points décoratifs du flyer, placés autour du sceau */
function Decor() {
	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0">
			<span className="absolute top-[4%] left-[6%] size-4 rounded-full border-2 border-[#f7ebd3] md:size-6" />
			<span className="absolute top-[2%] right-[14%] size-2.5 rounded-full bg-[#f2b45a] md:size-3" />
			<span className="absolute top-[18%] right-[2%] size-7 rounded-full border-[3px] border-[#f2b45a] md:size-10" />
			<span className="absolute bottom-[10%] left-[1%] size-8 rounded-full border-[3px] border-[#f2b45a] md:size-11" />
			<span className="absolute bottom-[4%] left-[18%] size-2 rounded-full bg-[#f2b45a] md:size-2.5" />
			<span className="absolute right-[8%] bottom-[30%] size-3.5 rounded-full border-2 border-[#f7ebd3] md:size-5" />
		</div>
	);
}

/** Carte crème numérotée « Mes solutions » (comme sur le flyer) */
function SolutionsCard({ className }: { className?: string }) {
	return (
		<div
			className={cn(
				"w-72 rounded-2xl bg-[#f7ebd3] p-5 shadow-[6px_8px_0_#16263a] md:w-76 md:p-6",
				className,
			)}
		>
			<p className="text-xs font-semibold text-[#253c59]/80">Mes solutions</p>
			<p className="display-title mt-0.5 text-xl font-bold text-[#253c59] md:text-2xl">
				Pour votre entreprise
			</p>
			<span className="mt-2 block h-1 w-12 rounded-full bg-[#f2b45a]" />
			<ol className="mt-4 flex flex-col gap-2.5">
				{SOLUTIONS.map((label, index) => (
					<li
						key={label}
						className="flex items-baseline gap-3 text-sm font-semibold text-[#253c59] md:text-[0.95rem]"
					>
						<span className="w-5 shrink-0 tabular-nums text-[#c98a2e]">
							{String(index + 1).padStart(2, "0")}
						</span>
						{label}
					</li>
				))}
			</ol>
		</div>
	);
}

export function HomeHero() {
	const avatarParallax = useParallax<HTMLDivElement>(-0.08);

	return (
		<div className="mx-auto grid w-full max-w-7xl items-center gap-12 py-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 lg:gap-16">
			<div className="flex flex-col gap-6 md:gap-8">
				<Reveal variant="fade" delay={100}>
					<FreelanceStatusBadge onDark />
				</Reveal>
				<h1 className="@container flex flex-col gap-4">
					<Reveal
						as="span"
						variant="fade"
						delay={150}
						className="text-sm font-bold uppercase tracking-widest text-[#f2b45a] md:text-base"
					>
						{siteConfig.name} · Développeur web indépendant à{" "}
						{siteConfig.local.city}
					</Reveal>
					<span className="display-title flex flex-col font-bold leading-[1.02] text-balance text-[min(3rem,9.6cqi)] md:text-[min(3.75rem,10.5cqi)] lg:text-[min(4.75rem,10.5cqi)] 2xl:text-[min(6rem,10.5cqi)]">
						<RevealWords
							as="span"
							text="Votre projet web,"
							delay={250}
							className="whitespace-nowrap text-[#f7ebd3]"
						/>
						<RevealWords
							as="span"
							text="cuisiné sur mesure."
							delay={450}
							className="whitespace-nowrap text-[#f2b45a]"
						/>
					</span>
				</h1>
				<Reveal
					as="p"
					variant="rise"
					delay={600}
					className="max-w-2xl text-lg font-medium leading-relaxed text-[#f7ebd3]/85 md:text-xl"
				>
					Je conçois et fais évoluer vos applications web, du front-end React /
					Next.js au back-end Node.js, jusqu'à la mise en production. Plus de 8
					ans d'expérience sur des produits à fort trafic : en renfort de votre
					équipe, en projet clé en main, ou pour le site de votre commerce dans
					l'Eure.
				</Reveal>
				<Reveal
					variant="rise"
					delay={750}
					className="flex flex-wrap items-center gap-3"
				>
					{bookingUrl && (
						<a
							href={bookingUrl}
							target="_blank"
							rel="noopener noreferrer"
							onClick={(event) => openBooking(event, "hero")}
							className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f2b45a] px-6 py-3 font-bold shadow-[0_6px_0_#16263a] transition-colors hover:bg-[#f7c97f] sm:w-auto"
						>
							<CalendarDays
								aria-hidden="true"
								className="size-4 text-[#1b314a]"
							/>
							<span className="text-[#1b314a]">Discutons de votre projet</span>
						</a>
					)}
					<Link
						to="/"
						hash="projets"
						resetScroll={false}
						hashScrollIntoView={false}
						onClick={() => trackEvent("click_hero_projects")}
						className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#f7ebd3]/40 px-6 py-3 font-semibold transition-colors hover:border-[#f7ebd3] hover:bg-[#f7ebd3]/10 sm:w-auto"
					>
						<span className="text-[#f7ebd3]">Voir mes réalisations</span>
						<ArrowRight
							aria-hidden="true"
							className="size-4 text-[#f7ebd3] transition-transform group-hover:translate-x-0.5"
						/>
					</Link>
				</Reveal>
				<Reveal
					as="ul"
					variant="fade"
					delay={900}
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

			<div className="relative order-first flex justify-center py-6 md:order-none md:py-10">
				{/* Grand disque sombre derrière le sceau, comme sur le flyer */}
				<div
					aria-hidden="true"
					className="absolute top-1/2 left-1/2 size-[min(118%,40rem)] max-md:size-[22rem] -translate-1/2 rounded-full bg-[#1b314a]"
				/>
				<Decor />
				<div className="relative lg:-translate-x-[24%]">
					<div ref={avatarParallax} className="relative">
						{/* Pas de révélation : l'avatar de l'écran de chargement atterrit ici */}
						<div data-avatar-target>
							<OrbitAvatar
								size={360}
								ring
								className="max-md:size-52! md:max-lg:size-72!"
							/>
						</div>
						<Reveal
							variant="rise"
							delay={500}
							className="absolute top-[56%] left-[66%] hidden lg:block"
						>
							<SolutionsCard />
						</Reveal>
					</div>
				</div>
			</div>
		</div>
	);
}
