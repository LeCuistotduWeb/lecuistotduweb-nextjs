import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	Award,
	CalendarDays,
	Code2,
	Laptop,
	type LucideIcon,
	MapPin,
	Store,
} from "lucide-react";
import { siteConfig } from "#/config";
import { FORMULAS, formatEuros } from "#/data/pricing";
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

// Hero de l'accueil, dans l'esprit du flyer : fond uni (crème / bleu nuit
// selon le thème), titre empilé crème / jaune, avatar orbital (cible du
// vol de l'avatar à la fin de l'écran de chargement) et pastilles flottantes.
// Deux « portes » orientent chaque public vers son parcours sur la page.

const CHIPS = [
	{
		icon: Award,
		label: "8 ans d'expérience",
		className: "top-[10%] -left-[14%]",
	},
	{
		icon: MapPin,
		label: `${siteConfig.local.city} (27)`,
		className: "top-[40%] -right-[14%]",
	},
	{
		icon: Laptop,
		label: "Paris · à distance",
		className: "bottom-[8%] -left-[10%]",
	},
];

const FROM_PRICE = Math.min(...FORMULAS.map((formula) => formula.from));

type Door = {
	path: "commerces" | "equipes";
	/** Ancre du parcours sur l'accueil */
	hash: string;
	icon: LucideIcon;
	audience: string;
	title: string;
	text: string;
	tag: string;
};

const DOORS: Door[] = [
	{
		path: "commerces",
		hash: "offre",
		icon: Store,
		audience: "Commerce, TPE ou PME",
		title: "Un site qui vous amène des clients",
		text: `Un site vitrine trouvé sur Google à ${siteConfig.local.city} et dans l'Eure, ou une application sur mesure.`,
		tag: `Dès ${formatEuros(FROM_PRICE)}`,
	},
	{
		path: "equipes",
		// Le parcours Équipes tech n'existe pas encore : l'offre de renfort
		// est dans le chapitre Offres en attendant
		hash: "offre",
		icon: Code2,
		audience: "Équipe produit ou tech",
		title: "Un renfort fullstack React / Node.js",
		text: "8 ans sur des produits à fort trafic, en régie sur site à Paris ou à distance.",
		tag: "Sur devis",
	},
];

function HeroDoor({ door }: { door: Door }) {
	const Icon = door.icon;
	return (
		<Link
			to="/"
			hash={door.hash}
			resetScroll={false}
			hashScrollIntoView={false}
			onClick={() => trackEvent("click_hero_path", { path: door.path })}
			className="group flex flex-col gap-3 rounded-2xl border-2 border-[#253c59] bg-white p-5 shadow-[5px_6px_0_#253c59] transition-transform hover:-translate-y-0.5 dark:border-[#f7ebd3]/25 dark:bg-[#1b314a] dark:shadow-[5px_6px_0_#0f1b2a]"
		>
			<span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]">
				<Icon aria-hidden="true" className="size-4 shrink-0 text-[#f25353]" />
				{door.audience}
			</span>
			<span className="display-title text-lg font-bold leading-snug text-[#253c59] dark:text-[#f7ebd3]">
				{door.title}
			</span>
			<span className="text-sm leading-relaxed text-[#253c59]/75 dark:text-[#f7ebd3]/75">
				{door.text}
			</span>
			<span className="mt-auto flex items-center justify-between gap-3 pt-1">
				<span className="inline-flex items-center gap-1.5 text-sm font-semibold">
					<span className="text-[#8c5a12] dark:text-[#f2b45a]">
						Voir l'offre
					</span>
					<ArrowRight
						aria-hidden="true"
						className="size-4 text-[#8c5a12] transition-transform group-hover:translate-x-0.5 dark:text-[#f2b45a]"
					/>
				</span>
				<span className="whitespace-nowrap rounded-full bg-[#f2b45a]/25 px-2.5 py-0.5 text-xs font-bold text-[#253c59] dark:bg-[#f2b45a]/15 dark:text-[#f2b45a]">
					{door.tag}
				</span>
			</span>
		</Link>
	);
}

export function HomeHero() {
	const avatarParallax = useParallax<HTMLDivElement>(-0.08);

	return (
		<div className="mx-auto grid w-full max-w-7xl items-center gap-12 py-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 lg:gap-16">
			<div className="flex flex-col gap-6 md:gap-8">
				<Reveal variant="fade" delay={100}>
					<FreelanceStatusBadge />
				</Reveal>
				<h1 className="@container flex flex-col gap-4">
					<Reveal
						as="span"
						variant="fade"
						delay={150}
						className="text-sm font-bold uppercase tracking-widest text-[#8c5a12] md:text-base dark:text-[#f2b45a]"
					>
						{siteConfig.name} · Développeur web indépendant à{" "}
						{siteConfig.local.city}
					</Reveal>
					<span className="display-title flex flex-col font-bold leading-[1.02] text-balance text-[min(3rem,9.6cqi)] md:text-[min(3.75rem,10.5cqi)] lg:text-[min(4.75rem,10.5cqi)] 2xl:text-[min(6rem,10.5cqi)]">
						<RevealWords
							as="span"
							text="Votre projet web,"
							delay={250}
							className="whitespace-nowrap text-[#253c59] dark:text-[#f7ebd3]"
						/>
						<RevealWords
							as="span"
							text="cuisiné sur mesure."
							delay={450}
							className="whitespace-nowrap text-[#a86d1a] dark:text-[#f2b45a]"
						/>
					</span>
				</h1>
				<Reveal variant="rise" delay={600}>
					{bookingUrl && (
						<a
							href={bookingUrl}
							target="_blank"
							rel="noopener noreferrer"
							onClick={(event) => openBooking(event, "hero")}
							className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f2b45a] px-6 py-3 font-bold shadow-[0_6px_0_#253c59] dark:shadow-[0_6px_0_#16263a] transition-colors hover:bg-[#f7c97f] sm:w-auto"
						>
							<CalendarDays
								aria-hidden="true"
								className="size-4 text-[#1b314a]"
							/>
							<span className="text-[#1b314a]">Discutons de votre projet</span>
						</a>
					)}
				</Reveal>
				<Reveal
					as="nav"
					variant="rise"
					delay={750}
					aria-label="Choisir votre parcours"
					className="grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2"
				>
					{DOORS.map((door) => (
						<HeroDoor key={door.path} door={door} />
					))}
				</Reveal>
			</div>

			<div className="relative order-first flex justify-center md:order-none">
				<div
					aria-hidden="true"
					className="absolute top-1/2 left-1/2 size-[110%] max-w-[34rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,#f2535333,transparent_65%)] blur-2xl"
				/>
				<div ref={avatarParallax} className="relative">
					{/* Pas de révélation : l'avatar de l'écran de chargement atterrit ici */}
					<div data-avatar-target>
						<OrbitAvatar
							size={380}
							text="LE CUISTOT DU WEB"
							repeat={2}
							className="max-md:size-56! md:max-lg:size-80!"
						/>
					</div>
					<ul aria-hidden="true" className="hidden xl:block">
						{CHIPS.map(({ icon: Icon, label, className }, index) => (
							<li
								key={label}
								className={cn(
									"absolute flex items-center gap-2 whitespace-nowrap rounded-full border border-[#d2c4a4] bg-[#faf5ec]/90 px-4 py-2 text-sm font-semibold text-[#253c59] shadow-lg shadow-[#253c59]/10 backdrop-blur-sm animate-[hero-float_6s_ease-in-out_infinite] motion-reduce:animate-none dark:border-[#253c59] dark:bg-[#172231]/90 dark:text-white",
									className,
								)}
								style={{ animationDelay: `${index * -1.5}s` }}
							>
								<Icon className="size-4 text-[#f25353]" />
								{label}
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
