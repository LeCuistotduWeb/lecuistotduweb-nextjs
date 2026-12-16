import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	Check,
	FileText,
	KeyRound,
	MapPin,
	MessageCircle,
	Unlock,
} from "lucide-react";
import { useState } from "react";
import { siteConfig } from "#/config";
import {
	EXTRAS,
	FORMULAS,
	type Formula,
	formatEuros,
	monthsOffered,
	OPTIONS,
	PLANS,
	type Plan,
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
import { ContactDialog } from "./contact-dialog";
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
						"flex flex-wrap items-baseline gap-x-2",
						dark ? "text-[#f7ebd3]" : STRONG,
					)}
				>
					{!formula.fixed && (
						<span
							className={cn(
								"text-base font-medium",
								dark ? "text-[#f7ebd3]/75" : TEXT,
							)}
						>
							dès
						</span>
					)}
					<span className="display-title text-5xl font-bold tracking-tight whitespace-nowrap md:text-6xl">
						{formatEuros(formula.launchPrice ?? formula.from)}
					</span>
					{formula.launchPrice && (
						<span
							className={cn(
								"text-base font-semibold whitespace-nowrap",
								dark ? "text-[#f7ebd3]/75" : TEXT,
							)}
						>
							au lieu de <s>{formatEuros(formula.from)}</s>
						</span>
					)}
				</p>
				{formula.launchNote && (
					<p className="w-fit rounded-lg bg-[#f2b45a]/25 px-2.5 py-1 leading-snug text-xs font-bold text-[#8c5a12] dark:bg-[#f2b45a]/15 dark:text-[#f2b45a]">
						{formula.launchNote}
					</p>
				)}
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

/** Formules en cartes ; le projet sur mesure a son encart à part. */
const CARD_FORMULAS = FORMULAS.filter((formula) => !formula.custom);
const CUSTOM_FORMULA = FORMULAS.find((formula) => formula.custom);

/** Encart horizontal du projet sur mesure (Site sur mesure), sous les cartes. */
function CustomFormula({ formula }: { formula: Formula }) {
	const [contactOpen, setContactOpen] = useState(false);
	return (
		<Reveal
			variant="fade"
			className={cn(
				"flex flex-col gap-6 p-6 md:p-8 lg:flex-row lg:items-center lg:gap-10",
				SHADOW_CARD,
			)}
		>
			<div className="flex flex-col gap-1 lg:w-64 lg:shrink-0">
				<h3 className={EYEBROW}>{formula.title}</h3>
				<p className={`flex items-baseline gap-2 ${STRONG}`}>
					<span className={`text-base font-medium ${TEXT}`}>dès</span>
					<span className="display-title text-4xl font-bold tracking-tight whitespace-nowrap">
						{formatEuros(formula.from)}
					</span>
				</p>
				<p className={`text-sm font-medium ${TEXT}`}>{formula.tagline}</p>
			</div>
			{formula.highlights && (
				<ul className="flex flex-1 flex-wrap gap-x-5 gap-y-2 text-[15px] leading-snug lg:border-l lg:border-[#253c59]/12 lg:pl-10 dark:lg:border-[#f7ebd3]/15">
					{formula.highlights.map((item) => (
						<li key={item} className="flex items-center gap-2">
							<Check
								aria-hidden="true"
								className="size-4 shrink-0 text-[#c98a2e] dark:text-[#f2b45a]"
							/>
							<span className={STRONG}>{item}</span>
						</li>
					))}
				</ul>
			)}
			<div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:shrink-0 lg:flex-col lg:items-start">
				<button
					type="button"
					aria-haspopup="dialog"
					onClick={() => {
						setContactOpen(true);
						trackEvent("open_contact_dialog", { source: "/tarifs-pme" });
					}}
					className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f2b45a] px-5 py-2.5 text-sm font-semibold whitespace-nowrap shadow-lg shadow-[#e3a13f]/30 transition-colors hover:bg-[#e9a440]"
				>
					<MessageCircle aria-hidden="true" className="size-4 text-[#1b314a]" />
					<span className="text-[#1b314a]">Discutons de votre projet</span>
				</button>
				{contactOpen && (
					<ContactDialog
						open={contactOpen}
						onOpenChange={setContactOpen}
						source="/tarifs-pme"
						topic="Projet sur mesure"
					/>
				)}
				<Link
					to="/site-internet-tpe-pme"
					className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#8c5a12] underline underline-offset-4 hover:no-underline dark:text-[#f2b45a]"
				>
					Le site pour les TPE et PME
					<ArrowRight
						aria-hidden="true"
						className="size-4 transition-transform group-hover:translate-x-0.5"
					/>
				</Link>
			</div>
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
					<div className="flex min-w-0 flex-col sm:max-w-[75%]">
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
		text: "Au mois, vous arrêtez quand vous voulez, sans frais.",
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

/** Carte de l'en-tête, façon menu : les façons de travailler ensemble, sans
 *  montant (les prix sont détaillés dans chaque section) */
const MENU = [
	{
		href: "#creation",
		label: "Une formule clé en main",
		detail: "un site vitrine prêt en quelques semaines",
		tag: "prêt à servir",
	},
	{
		href: "#creation",
		label: "Un projet sur mesure",
		detail: "pensé pour votre besoin et votre budget",
		tag: "sur devis",
	},
	{
		href: "#options",
		label: "Des options",
		detail: "réservation, menu modifiable, Google…",
		tag: "à la carte",
	},
	{
		href: "#maintenance",
		label: "Hébergement et maintenance",
		detail: "je m'occupe de tout, sans engagement",
		tag: "au mois",
	},
];

function MenuSummary() {
	return (
		<Reveal
			instant
			delay={350}
			className={cn(
				"relative p-6 md:p-8 lg:rotate-1 lg:transition-transform lg:duration-500 lg:hover:rotate-0",
				SHADOW_CARD,
			)}
		>
			<p className={EYEBROW}>Au menu</p>
			<ul className="mt-4 flex flex-col">
				{MENU.map((item, index) => (
					<li
						key={item.label}
						className={cn(
							index > 0 &&
								"border-t border-[#253c59]/10 dark:border-[#f7ebd3]/12",
						)}
					>
						<a
							href={item.href}
							onClick={() =>
								trackEvent("click_pricing_summary", { to: item.href })
							}
							className="group -mx-3 flex items-baseline gap-3 rounded-xl px-3 py-3.5 transition-colors hover:bg-[#f7ebd3]/60 focus-visible:outline-2 focus-visible:outline-[#253c59] dark:hover:bg-[#f7ebd3]/10 dark:focus-visible:outline-[#f7ebd3]"
						>
							<span className="display-title w-6 shrink-0 text-sm font-bold tabular-nums text-[#c98a2e] dark:text-[#f2b45a]">
								{pad2(index + 1)}
							</span>
							<span className="flex min-w-0 flex-col">
								<span
									className={`font-semibold leading-snug transition-colors group-hover:text-[#8c5a12] dark:group-hover:text-[#f2b45a] ${STRONG}`}
								>
									{item.label}
								</span>
								<span className={`hidden text-sm font-medium sm:block ${TEXT}`}>
									{item.detail}
								</span>
							</span>
							<span
								aria-hidden="true"
								className="hidden min-w-4 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-[#253c59]/20 sm:block dark:border-[#f7ebd3]/25"
							/>
							<span className="display-title ml-auto shrink-0 whitespace-nowrap text-base font-semibold italic text-[#8c5a12] md:text-lg dark:text-[#f2b45a]">
								{item.tag}
							</span>
						</a>
					</li>
				))}
			</ul>
			<p
				className={`mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t-2 border-dashed border-[#253c59]/20 pt-4 text-sm font-semibold dark:border-[#f7ebd3]/25 ${STRONG}`}
			>
				{["Devis détaillé", "Gratuit", "Sans engagement"].map((item) => (
					<span key={item} className="flex items-center gap-1.5">
						<Check
							aria-hidden="true"
							className="size-4 text-[#c98a2e] dark:text-[#f2b45a]"
						/>
						{item}
					</span>
				))}
			</p>
		</Reveal>
	);
}

type Billing = "monthly" | "yearly";

/** Choix du paiement : au mois (sans engagement) ou à l'année (mois offerts) */
function BillingToggle({
	value,
	onChange,
}: {
	value: Billing;
	onChange: (value: Billing) => void;
}) {
	const offered = monthsOffered(PLANS[0]);
	const options: { id: Billing; label: string }[] = [
		{ id: "monthly", label: "Au mois" },
		{ id: "yearly", label: "À l'année" },
	];
	return (
		<Reveal
			variant="fade"
			className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5"
		>
			<fieldset className="inline-flex w-fit rounded-full border border-[#d2c4a4] bg-[#faf5ec]/80 p-1 dark:border-[#253c59] dark:bg-[#172231]/80">
				<legend className="sr-only">Paiement</legend>
				{options.map((option) => {
					const active = option.id === value;
					return (
						<button
							key={option.id}
							type="button"
							aria-pressed={active}
							onClick={() => {
								onChange(option.id);
								trackEvent("select_billing", { billing: option.id });
							}}
							className={cn(
								"flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#253c59] dark:focus-visible:outline-[#f7ebd3]",
								active
									? "bg-[#253c59] dark:bg-[#f7ebd3]"
									: "hover:bg-[#e6d3ae]/70 dark:hover:bg-[#f7ebd3]/15",
							)}
						>
							<span
								className={
									active
										? "text-white dark:text-[#1b314a]"
										: "text-[#4a6a8a] dark:text-[#f7ebd3]/80"
								}
							>
								{option.label}
							</span>
							{option.id === "yearly" && (
								<span className="rounded-full bg-[#f2b45a] px-2 py-0.5 text-xs font-bold text-[#1b314a]">
									−{offered} mois
								</span>
							)}
						</button>
					);
				})}
			</fieldset>
			<p className={`text-sm font-medium ${TEXT}`}>
				{value === "monthly"
					? "Sans engagement : vous arrêtez quand vous voulez."
					: `Payé d'avance, engagement d'un an : ${offered} mois offerts.`}
			</p>
		</Reveal>
	);
}

function PlanCard({
	plan,
	billing,
	index,
}: {
	plan: Plan;
	billing: Billing;
	index: number;
}) {
	const dark = plan.highlighted;
	const yearly = billing === "yearly";
	return (
		<Reveal
			delay={100 + index * 120}
			className={cn(
				"relative isolate flex flex-col gap-6 overflow-hidden p-7 md:p-8",
				dark
					? "rounded-3xl bg-[#1b314a] shadow-[6px_8px_0_#f2b45a] dark:bg-[#132438]"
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
						{plan.title}
					</h3>
					{dark && (
						<span className="rounded-full bg-[#f2b45a] px-2.5 py-1 text-xs font-bold text-[#1b314a]">
							Recommandé
						</span>
					)}
				</div>
				<p
					aria-live="polite"
					className={cn(
						"flex flex-wrap items-baseline gap-x-2",
						dark ? "text-[#f7ebd3]" : STRONG,
					)}
				>
					<span className="display-title text-5xl font-bold tracking-tight md:text-6xl">
						{formatEuros(yearly ? plan.yearly : plan.monthly)}
					</span>
					<span
						className={cn(
							"text-base font-medium",
							dark ? "text-[#f7ebd3]/75" : TEXT,
						)}
					>
						{yearly ? "/ an" : "/ mois"}
					</span>
					{yearly && (
						<span
							className={cn(
								"text-sm font-medium line-through",
								dark
									? "text-[#f7ebd3]/50"
									: "text-[#253c59]/45 dark:text-[#f7ebd3]/45",
							)}
						>
							{formatEuros(plan.monthly * 12)}
						</span>
					)}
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
				{plan.features.map((feature) => (
					<li key={feature} className="flex gap-3">
						<Check
							aria-hidden="true"
							className="mt-0.5 size-4 shrink-0 text-[#c98a2e] dark:text-[#f2b45a]"
						/>
						<span className={dark ? "text-[#f7ebd3]" : STRONG}>{feature}</span>
					</li>
				))}
			</ul>
			<QuoteButton
				topic={`${plan.title} (${yearly ? "à l'année" : "au mois"})`}
				onDark={dark}
			/>
		</Reveal>
	);
}

function Plans() {
	const [billing, setBilling] = useState<Billing>("monthly");
	return (
		<div className="flex flex-col gap-10">
			<div className="flex flex-col gap-6">
				<BillingToggle value={billing} onChange={setBilling} />
				<div className="grid gap-6 md:grid-cols-2 md:items-stretch">
					{PLANS.map((plan, index) => (
						<PlanCard
							key={plan.title}
							plan={plan}
							billing={billing}
							index={index}
						/>
					))}
				</div>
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
				<header className="grid gap-10 pt-10 md:pt-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
					<div className="flex flex-col gap-5">
						<Kicker instant>Tarifs · {siteConfig.local.businessName}</Kicker>
						<StackedTitle
							as="h1"
							instant
							lines={["Des prix clairs,", "avant même d'en parler."]}
							className="text-5xl leading-[1.02] md:text-6xl"
						/>
						<Bar />
						<Reveal
							instant
							as="p"
							delay={400}
							className={`max-w-xl text-lg font-medium leading-relaxed md:text-xl ${TEXT}`}
						>
							Choisissez une formule toute prête, ou partons sur un projet sur
							mesure, adapté à votre besoin et à votre budget. Dans les deux
							cas, un devis détaillé, gratuit et sans engagement.
						</Reveal>
					</div>
					<MenuSummary />
				</header>

				<section
					id="creation"
					className="flex scroll-mt-24 flex-col gap-14 pt-20 md:pt-28"
				>
					<div>
						<SectionHeading
							number="01"
							kicker="Création de site"
							title={["Trois formules,", "un site à votre image."]}
							intro="Une formule pour démarrer, ou un projet sur mesure si votre besoin sort du cadre : on en parle, et je vous propose un devis adapté."
						/>
					</div>
					<div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
						{CARD_FORMULAS.map((formula, index) => (
							<FormulaCard
								key={formula.title}
								formula={formula}
								index={index}
							/>
						))}
					</div>
					{CUSTOM_FORMULA && <CustomFormula formula={CUSTOM_FORMULA} />}
					<Reveal
						as="p"
						variant="fade"
						className={`text-sm font-medium lg:pt-2 ${TEXT}`}
					>
						Textes et photos fournis par vos soins, ou rédaction en option
						(incluse dans la Vitrine Express).
					</Reveal>
				</section>

				<section
					id="options"
					className="scroll-mt-24 grid gap-10 pt-20 md:pt-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
				>
					<div className="lg:sticky lg:top-28 lg:self-start">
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
					className="scroll-mt-24 flex flex-col gap-14 pt-20 md:pt-28"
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
					className="scroll-mt-24 grid gap-10 pt-20 md:pt-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
				>
					<div className="lg:sticky lg:top-28 lg:self-start">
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
