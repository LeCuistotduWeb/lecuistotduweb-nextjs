import {
	ArrowRight,
	Check,
	FileText,
	KeyRound,
	MapPin,
	Unlock,
} from "lucide-react";
import { useState } from "react";
import { siteConfig } from "#/config";
import {
	EXTRAS,
	FORMULAS,
	type Formula,
	formatEuros,
	OPTIONS,
	PLANS,
	type PriceLine,
} from "#/data/pricing";
import { trackEvent } from "#/lib/analytics";
import {
	Reveal,
	useStartScrollAnimations,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { BentoCard } from "./bento-card";
import { ContactButtons, QuoteDialog } from "./contact-actions";
import {
	Bar,
	FlyerCta,
	IconDot,
	Kicker,
	pad2,
	SectionHeading,
	SHADOW_CARD,
	StackedTitle,
} from "./flyer";
import { LocalFooter, SiteHeader } from "./site-chrome";

// Page Tarifs, au style du flyer (comme l'accueil et la page À propos) :
// sur-titres numérotés, titres empilés bleu nuit / ocre, cartes blanches. Les
// options et les petites interventions sont présentées comme une carte de
// restaurant (clin d'œil au Cuistot), avec des points de conduite.

const TEXT = "text-[#253c59]/75 dark:text-[#f7ebd3]/75";
const STRONG = "text-[#253c59] dark:text-[#f7ebd3]";
const EYEBROW =
	"text-xs font-semibold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]";

/** Bouton « Demander un devis » d'une formule : sujet pré-rempli. */
function QuoteButton({ topic, onDark }: { topic: string; onDark?: boolean }) {
	const [open, setOpen] = useState(false);
	return (
		<>
			<button
				type="button"
				aria-haspopup="dialog"
				onClick={() => {
					setOpen(true);
					trackEvent("open_quote_dialog", { page: "/tarifs", offer: topic });
				}}
				className={cn(
					"group/quote mt-auto inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
					onDark
						? "bg-[#f2b45a] shadow-lg shadow-[#e3a13f]/30 hover:bg-[#e9a440]"
						: "border-2 border-[#253c59]/25 hover:border-[#253c59] hover:bg-[#253c59]/5 dark:border-[#f7ebd3]/30 dark:hover:border-[#f7ebd3] dark:hover:bg-[#f7ebd3]/10",
				)}
			>
				<span className={onDark ? "text-[#1b314a]" : STRONG}>
					Demander un devis
				</span>
				<ArrowRight
					aria-hidden="true"
					className={cn(
						"size-4 transition-transform group-hover/quote:translate-x-0.5",
						onDark ? "text-[#1b314a]" : STRONG,
					)}
				/>
			</button>
			{open && (
				<QuoteDialog
					open={open}
					onOpenChange={setOpen}
					topic={`Devis — ${topic}`}
				/>
			)}
		</>
	);
}

/** Lien « Parlons-en » : formulaire de contact, sujet « Renfort ». */
function RenfortLink() {
	const [open, setOpen] = useState(false);
	const topic = "Renfort fullstack React / Node.js";
	return (
		<>
			<button
				type="button"
				aria-haspopup="dialog"
				onClick={() => {
					setOpen(true);
					trackEvent("open_quote_dialog", { page: "/tarifs", offer: topic });
				}}
				className="cursor-pointer font-semibold text-[#8c5a12] underline underline-offset-4 hover:no-underline dark:text-[#f2b45a]"
			>
				Parlons-en
			</button>
			{open && <QuoteDialog open={open} onOpenChange={setOpen} topic={topic} />}
		</>
	);
}

function FormulaCard({ formula, index }: { formula: Formula; index: number }) {
	const dark = formula.highlighted;
	return (
		<Reveal
			delay={150 + index * 120}
			className={cn(
				"relative isolate flex flex-col gap-6 overflow-hidden p-7 md:p-8",
				dark
					? "rounded-3xl bg-[#1b314a] shadow-[6px_8px_0_#f2b45a] lg:-my-6 lg:py-12 dark:bg-[#132438]"
					: SHADOW_CARD,
			)}
		>
			{dark && (
				<div aria-hidden="true" className="absolute inset-0 -z-10">
					<span className="absolute -top-16 -right-16 size-48 rounded-full border-[3px] border-[#f2b45a]/40" />
					<span className="absolute top-20 right-8 size-3 rounded-full bg-[#f2b45a]" />
				</div>
			)}
			<div className="flex flex-col gap-2">
				<div className="flex items-center justify-between gap-3">
					<h3
						className={cn(
							"text-sm font-semibold uppercase tracking-widest",
							dark ? "text-[#f2b45a]" : "text-[#8c5a12] dark:text-[#f2b45a]",
						)}
					>
						{formula.title}
					</h3>
					{dark && (
						<span className="rounded-full bg-[#f2b45a] px-2.5 py-1 text-xs font-bold text-[#1b314a]">
							Recommandé
						</span>
					)}
				</div>
				<p
					className={cn(
						"flex items-baseline gap-2",
						dark ? "text-[#f7ebd3]" : STRONG,
					)}
				>
					<span
						className={cn(
							"text-base font-medium",
							dark ? "text-[#f7ebd3]/75" : TEXT,
						)}
					>
						dès
					</span>
					<span className="display-title text-5xl font-bold tracking-tight md:text-6xl">
						{formatEuros(formula.from)}
					</span>
				</p>
				<p
					className={cn(
						"font-medium leading-relaxed",
						dark ? "text-[#f7ebd3]/75" : TEXT,
					)}
				>
					{formula.tagline}
				</p>
			</div>
			<ul
				className={cn(
					"flex flex-col gap-3 border-t pt-6 text-[15px] leading-snug",
					dark
						? "border-[#f7ebd3]/15"
						: "border-[#253c59]/12 dark:border-[#f7ebd3]/15",
				)}
			>
				{formula.features.map((feature) => (
					<li key={feature} className="flex gap-3">
						<Check
							aria-hidden="true"
							className="mt-0.5 size-4 shrink-0 text-[#c98a2e] dark:text-[#f2b45a]"
						/>
						<span className={dark ? "text-[#f7ebd3]" : STRONG}>{feature}</span>
					</li>
				))}
			</ul>
			{formula.note && (
				<p
					className={cn(
						"text-sm font-medium",
						dark ? "text-[#f7ebd3]/75" : TEXT,
					)}
				>
					{formula.note}
				</p>
			)}
			<QuoteButton topic={formula.title} onDark={dark} />
		</Reveal>
	);
}

/** Ligne de carte : libellé, points de conduite, prix. */
function MenuList({ lines }: { lines: PriceLine[] }) {
	return (
		<BentoCard
			as="ul"
			accent
			className="flex flex-col px-6 py-2 md:px-8 md:py-3"
		>
			{lines.map((line, index) => (
				<Reveal
					as="li"
					key={line.label}
					delay={index * 60}
					className={cn(
						"group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-4",
						index > 0 &&
							"border-t border-[#253c59]/10 dark:border-[#f7ebd3]/12",
					)}
				>
					<div className="flex min-w-0 flex-col sm:max-w-[60%]">
						<span
							className={`text-lg font-semibold leading-snug transition-colors group-hover:text-[#8c5a12] dark:group-hover:text-[#f2b45a] ${STRONG}`}
						>
							{line.label}
						</span>
						{line.detail && (
							<span className={`text-sm font-medium ${TEXT}`}>
								{line.detail}
							</span>
						)}
					</div>
					<span
						aria-hidden="true"
						className="hidden min-w-8 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-[#253c59]/20 sm:block dark:border-[#f7ebd3]/25"
					/>
					<span
						className={cn(
							"display-title text-xl font-semibold text-[#8c5a12] sm:text-right dark:text-[#f2b45a]",
							// Prix courts sur une ligne ; les longs passent à la ligne
							line.price.length <= 16
								? "whitespace-nowrap"
								: "text-balance sm:max-w-[40%]",
						)}
					>
						{line.price}
					</span>
				</Reveal>
			))}
		</BentoCard>
	);
}

const PROMISES = [
	{
		icon: Unlock,
		title: "Sans engagement",
		text: "Vous arrêtez quand vous voulez, sans frais.",
	},
	{
		icon: MapPin,
		title: "Hébergé en France",
		text: "Vos données et celles de vos clients restent en France.",
	},
	{
		icon: KeyRound,
		title: "Vous gardez tout",
		text: "Domaine à votre nom. Si vous partez, je vous remets votre site complet, code et données.",
	},
];

function Plans() {
	return (
		<div className="flex flex-col gap-10">
			<div className="grid gap-6 md:grid-cols-2">
				{PLANS.map((plan, index) => (
					<Reveal key={plan.title} delay={index * 120} className="*:h-full">
						<BentoCard
							as="div"
							accent
							className="flex flex-col gap-5 p-7 md:p-8"
						>
							<div className="flex items-center justify-between">
								<h3 className={EYEBROW}>{plan.title}</h3>
								<span className="display-title text-3xl font-bold tabular-nums text-[#c98a2e] dark:text-[#f2b45a]">
									{pad2(index + 1)}
								</span>
							</div>
							<p className={`flex items-baseline gap-1.5 ${STRONG}`}>
								<span className="display-title text-5xl font-bold tracking-tight">
									{formatEuros(plan.monthly)}
								</span>
								<span className={`font-medium ${TEXT}`}>/ mois</span>
							</p>
							<ul className="flex flex-col gap-2.5 text-[15px] leading-snug">
								{plan.features.map((feature) => (
									<li key={feature} className="flex gap-3">
										<Check
											aria-hidden="true"
											className="mt-0.5 size-4 shrink-0 text-[#c98a2e] dark:text-[#f2b45a]"
										/>
										<span className={STRONG}>{feature}</span>
									</li>
								))}
							</ul>
						</BentoCard>
					</Reveal>
				))}
			</div>
			<ul className="grid gap-8 md:grid-cols-3">
				{PROMISES.map(({ icon: Icon, title, text }, index) => (
					<Reveal
						as="li"
						key={title}
						delay={200 + index * 100}
						className="flex gap-4"
					>
						<IconDot className="size-11">
							<Icon />
						</IconDot>
						<div className="flex flex-col gap-1">
							<p className={`font-semibold ${STRONG}`}>{title}</p>
							<p className={`text-sm font-medium leading-relaxed ${TEXT}`}>
								{text}
							</p>
						</div>
					</Reveal>
				))}
			</ul>
		</div>
	);
}

export function PricingPage() {
	useStartScrollAnimations(true);
	return (
		<div className="flex min-h-dvh flex-col">
			<SiteHeader className="max-w-7xl" />
			<main className="mx-auto w-full max-w-7xl flex-1 px-4">
				<header className="grid gap-8 pt-10 pb-6 md:pt-20 md:pb-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
					<div className="flex flex-col gap-4">
						<Kicker instant>Tarifs · {siteConfig.local.businessName}</Kicker>
						<StackedTitle
							as="h1"
							instant
							lines={["Des prix clairs,", "avant même d'en parler."]}
							className="text-5xl leading-[1.02] md:text-6xl"
						/>
						<Bar />
					</div>
					<Reveal
						instant
						as="p"
						delay={400}
						className={`text-lg font-medium leading-relaxed md:text-xl ${TEXT}`}
					>
						Des prix « à partir de » pour vous faire une idée. Chaque projet
						fait ensuite l'objet d'un devis détaillé, gratuit et sans
						engagement.
					</Reveal>
				</header>

				<section id="creation" className="flex flex-col gap-14 pt-20 md:pt-28">
					<div>
						<SectionHeading
							number="01"
							kicker="Création de site"
							title={["Trois formules,", "un site à votre image."]}
						/>
					</div>
					<div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
						{FORMULAS.map((formula, index) => (
							<FormulaCard
								key={formula.title}
								formula={formula}
								index={index}
							/>
						))}
					</div>
					<Reveal
						as="p"
						variant="fade"
						className={`text-sm font-medium lg:pt-2 ${TEXT}`}
					>
						Textes et photos fournis par vos soins, ou rédaction en option.
					</Reveal>
				</section>

				<section
					id="options"
					className="grid gap-10 pt-20 md:pt-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
				>
					<div>
						<SectionHeading
							number="02"
							kicker="À la carte"
							title="Les options."
							intro="À ajouter à n'importe quelle formule, selon vos besoins."
						/>
					</div>
					<MenuList lines={OPTIONS} />
				</section>

				<section
					id="maintenance"
					className="flex flex-col gap-14 pt-20 md:pt-28"
				>
					<div>
						<SectionHeading
							number="03"
							kicker="Hébergement et maintenance"
							title={["Votre site", "entre de bonnes mains."]}
							intro="Une fois en ligne, je m'occupe de l'hébergement, des mises à jour et des sauvegardes, pour que vous n'ayez pas à y penser."
						/>
					</div>
					<Plans />
				</section>

				<section
					id="hors-contrat"
					className="grid gap-10 pt-20 md:pt-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
				>
					<div>
						<SectionHeading
							number="04"
							kicker="Hors contrat"
							title="Les petits plus."
							intro="Évolutions, corrections et ajouts ponctuels, avec ou sans maintenance."
						/>
					</div>
					<MenuList lines={EXTRAS} />
				</section>

				<Reveal
					as="div"
					className={`mt-20 flex flex-col gap-3 border-t-2 border-[#253c59]/12 pt-8 text-sm dark:border-[#f7ebd3]/12 font-medium md:flex-row md:items-start md:justify-between md:gap-10 ${TEXT}`}
				>
					<p className="flex items-start gap-2">
						<FileText
							aria-hidden="true"
							className="mt-0.5 size-4 shrink-0 text-[#c98a2e] dark:text-[#f2b45a]"
						/>
						<span>
							Prix nets en euros : {siteConfig.legal.vat}. Prestations réservées
							aux professionnels.
						</span>
					</p>
					<p>
						Une mission de renfort React / Node.js ? <RenfortLink />
					</p>
				</Reveal>

				<FlyerCta
					id="tarifs-cta-title"
					title={["Pas sûr de la formule ?", "Parlons-en."]}
					text="30 minutes pour parler de votre activité, et je vous dis ce dont vous avez vraiment besoin. Vous recevez ensuite un devis clair, sans engagement."
					className="mt-16 mb-4 md:mt-20"
				>
					<ContactButtons source="/tarifs-bottom" />
				</FlyerCta>
			</main>
			<LocalFooter className="max-w-7xl" />
		</div>
	);
}
