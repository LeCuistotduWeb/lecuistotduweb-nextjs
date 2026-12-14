import {
	Camera,
	Clock,
	Globe,
	ListChecks,
	MapPin,
	MessageSquareText,
	Search,
	Smartphone,
	Star,
	Tag,
	Users,
} from "lucide-react";
import { type ReactNode, useId, useState } from "react";
import type { PhoneScreen } from "#/data/local-pages";
import { FORMULAS, PLANS } from "#/data/pricing";
import type { VisualName } from "#/lib/blog";
import { cn } from "#/lib/utils";
import { CheckRow, VisualFrame } from "./demo-kit";
import { INK, INK_SOFT } from "./flyer";
import { PhoneMockup } from "./local-showcase";

// Visuels et mini-démos insérés dans les articles du blog pour casser le
// texte. Dans le Markdown : un bloc de code de langage `visual` qui contient
// le nom du visuel, par exemple
//
// ```visual
// quote-checker
// ```

/* ------------------------------------------------------------------ */
/* Parcours client (article « Planity ou site internet »)             */
/* ------------------------------------------------------------------ */

const BOOKING_STEPS: { screen: PhoneScreen; title: string; text: string }[] = [
	{
		screen: "maps-salon",
		title: "Il vous trouve sur Google",
		text: "Il cherche « coiffeur Vernon » et tombe sur votre fiche Google, avec un lien vers votre site.",
	},
	{
		screen: "salon",
		title: "Il découvre votre salon",
		text: "Sur votre site, il voit votre équipe, votre ambiance et vos réalisations : il sait où il met les pieds.",
	},
	{
		screen: "booking-link",
		title: "Il réserve en deux clics",
		text: "Le bouton « Prendre rendez-vous » ouvre votre agenda Planity, ou celui de l'outil que vous utilisez.",
	},
	{
		screen: "booking-confirmed",
		title: "Le rendez-vous est confirmé",
		text: "Il reçoit sa confirmation et ses rappels, et vous le retrouvez dans votre agenda habituel.",
	},
];

function BookingFlow() {
	const [step, setStep] = useState(0);
	const id = useId();
	return (
		<VisualFrame
			kicker="Exemple"
			title="Le parcours d'un client, de Google au rendez-vous"
			caption="Le site et la plateforme se complètent : le client découvre votre salon chez vous, puis réserve avec l'outil qu'il connaît déjà."
		>
			<div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
				<ol className="flex flex-col gap-2">
					{BOOKING_STEPS.map((item, index) => (
						<li key={item.screen}>
							<button
								type="button"
								aria-pressed={index === step}
								aria-controls={id}
								onClick={() => setStep(index)}
								className={cn(
									"group flex w-full cursor-pointer items-start gap-4 rounded-2xl p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3a13f]",
									index === step
										? "bg-[#f7ebd3] dark:bg-[#253c59]"
										: "hover:bg-[#f7ebd3]/50 dark:hover:bg-[#253c59]/50",
								)}
							>
								<span
									className={cn(
										"flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
										index === step
											? "bg-[#253c59] text-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a]"
											: "bg-[#253c59]/10 text-[#253c59] dark:bg-[#f7ebd3]/15 dark:text-[#f7ebd3]",
									)}
								>
									{index + 1}
								</span>
								<span className="flex flex-col gap-1">
									<span className={`font-bold ${INK}`}>{item.title}</span>
									<span
										className={cn(
											"text-sm leading-relaxed font-medium",
											INK_SOFT,
											index !== step && "hidden sm:block sm:opacity-70",
										)}
									>
										{item.text}
									</span>
								</span>
							</button>
						</li>
					))}
				</ol>
				<div id={id} className="flex justify-center py-4">
					<PhoneMockup
						screens={BOOKING_STEPS.map((item) => item.screen)}
						active={BOOKING_STEPS[step].screen}
					/>
				</div>
			</div>
		</VisualFrame>
	);
}

/* ------------------------------------------------------------------ */
/* Fiche Google qui se complète (article « Fiche Google… »)           */
/* ------------------------------------------------------------------ */

const PROFILE_TIPS = [
	{ id: "category", label: "Catégorie principale précise", icon: Tag },
	{ id: "nap", label: "Coordonnées identiques partout", icon: MapPin },
	{ id: "hours", label: "Horaires à jour", icon: Clock },
	{ id: "photos", label: "Vraies photos", icon: Camera },
	{ id: "reviews", label: "Avis et réponses", icon: MessageSquareText },
	{ id: "services", label: "Services et zone décrits", icon: ListChecks },
	{ id: "website", label: "Lien vers votre site", icon: Globe },
] as const;

type TipId = (typeof PROFILE_TIPS)[number]["id"];

function Placeholder({ className }: { className?: string }) {
	return (
		<span
			className={cn(
				"block h-2.5 rounded-full bg-[#253c59]/10 dark:bg-[#f7ebd3]/15",
				className,
			)}
		/>
	);
}

function ProfileCompleter() {
	const [done, setDone] = useState<TipId[]>(["category"]);
	const has = (tip: TipId) => done.includes(tip);
	const percent = Math.round((done.length / PROFILE_TIPS.length) * 100);

	return (
		<VisualFrame
			kicker="Démo"
			title="Cochez les conseils, la fiche se complète"
			caption="Exemple fictif : « Votre salon » n'est pas un établissement réel. Une fiche complète renseigne mieux vos clients et aide Google à vous proposer pour les bonnes recherches."
		>
			<div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
				<div className="flex flex-col gap-1">
					{PROFILE_TIPS.map((tip, index) => (
						<CheckRow
							key={tip.id}
							checked={has(tip.id)}
							onChange={(checked) =>
								setDone((current) =>
									checked
										? [...current, tip.id]
										: current.filter((id) => id !== tip.id),
								)
							}
							aside={
								<span className="text-xs font-bold text-[#c98a2e] tabular-nums dark:text-[#f2b45a]">
									{index + 1}
								</span>
							}
						>
							{tip.label}
						</CheckRow>
					))}
				</div>

				{/* Aperçu de la fiche, façon résultat Google (décoratif) */}
				<div aria-hidden="true" className="flex flex-col gap-4">
					<div className="flex flex-col gap-2">
						<div className="flex items-center justify-between text-sm font-bold">
							<span className={INK}>Fiche complète</span>
							<span className="text-[#8c5a12] tabular-nums dark:text-[#f2b45a]">
								{percent} %
							</span>
						</div>
						<div className="h-2.5 overflow-hidden rounded-full bg-[#253c59]/10 dark:bg-[#f7ebd3]/15">
							<div
								className="h-full rounded-full bg-[#f2b45a] transition-[width] duration-500 ease-out"
								style={{ width: `${percent}%` }}
							/>
						</div>
					</div>

					<div className="overflow-hidden rounded-2xl border border-[#253c59]/12 bg-[#faf5ec] dark:border-[#f7ebd3]/15 dark:bg-[#253c59]">
						<div
							className={cn(
								"grid h-28 grid-cols-3 gap-1 p-1 transition-opacity duration-500",
								has("photos") ? "opacity-100" : "opacity-30",
							)}
						>
							{[
								"from-[#e4b962] to-[#e3a13f]",
								"from-[#b56fd8] to-[#e3a13f]",
								"from-[#253c59] to-[#4a6a8a]",
							].map((tone) => (
								<span
									key={tone}
									className={cn(
										"rounded-lg",
										has("photos")
											? `bg-linear-to-br ${tone}`
											: "bg-[#253c59]/15 dark:bg-[#f7ebd3]/15",
									)}
								/>
							))}
						</div>
						<div className="flex flex-col gap-2.5 p-4 text-sm">
							<p className={`display-title text-xl font-bold ${INK}`}>
								Votre salon
							</p>
							<div className="flex items-center gap-2">
								{has("reviews") ? (
									<>
										<span className="flex text-[#f2b45a]">
											{[0, 1, 2, 3, 4].map((star) => (
												<Star key={star} className="size-3.5 fill-current" />
											))}
										</span>
										<span className={INK_SOFT}>Avis clients et réponses</span>
									</>
								) : (
									<Placeholder className="w-32" />
								)}
							</div>
							<p className={INK_SOFT}>
								{has("category") ? "Salon de coiffure" : "Catégorie ?"}
								{has("nap") && " · Vernon"}
							</p>
							{has("hours") ? (
								<p className="font-semibold text-[#2f7a4a] dark:text-[#8fd4a8]">
									Ouvert · Ferme à 19:00
								</p>
							) : (
								<Placeholder className="w-40" />
							)}
							{has("services") ? (
								<p className="flex flex-wrap gap-1.5">
									{["Coupe", "Couleur", "Barbe"].map((service) => (
										<span
											key={service}
											className="rounded-full bg-[#253c59]/8 px-2.5 py-0.5 text-xs font-semibold text-[#253c59] dark:bg-[#f7ebd3]/15 dark:text-[#f7ebd3]"
										>
											{service}
										</span>
									))}
								</p>
							) : (
								<Placeholder className="w-24" />
							)}
							<div className="mt-1 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
								{[
									["Itinéraire", has("nap")],
									["Appeler", has("nap")],
									["Site web", has("website")],
								].map(([label, active]) => (
									<span
										key={String(label)}
										className={cn(
											"rounded-full border px-2 py-1.5 transition-colors",
											active
												? "border-[#1a73e8]/40 text-[#1a73e8] dark:border-[#8ab4f8]/50 dark:text-[#8ab4f8]"
												: "border-[#253c59]/10 text-[#253c59]/30 dark:border-[#f7ebd3]/10 dark:text-[#f7ebd3]/30",
										)}
									>
										{label}
									</span>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</VisualFrame>
	);
}

/* ------------------------------------------------------------------ */
/* Autodiagnostic (article « 5 signes que votre fichier Excel… »)     */
/* ------------------------------------------------------------------ */

const EXCEL_SIGNS = [
	"Plusieurs versions du fichier circulent.",
	"Une formule effacée a déjà faussé les chiffres.",
	"L'équipe ne peut pas l'utiliser sur le terrain.",
	"Tout le monde voit et modifie tout.",
	"Je refais les mêmes tableaux chaque semaine.",
];

function verdict(count: number) {
	if (count <= 1)
		return {
			title: "Votre tableur fait encore l'affaire",
			text: "Structurez-le bien (onglets, validation des données) et gardez un œil sur ces signes.",
		};
	if (count <= 3)
		return {
			title: "Il est temps d'y réfléchir",
			text: "Votre fichier commence à vous coûter du temps. Listez ce qui bloque : c'est la base d'un futur outil.",
		};
	return {
		title: "Votre fichier freine votre activité",
		text: "Une application sur mesure vous ferait gagner du temps chaque semaine, et éviterait les erreurs.",
	};
}

function ExcelSelfCheck() {
	const [checked, setChecked] = useState<number[]>([]);
	const result = verdict(checked.length);
	return (
		<VisualFrame
			kicker="Autodiagnostic"
			title="Combien de ces signes reconnaissez-vous ?"
		>
			<div className="grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
				<div className="flex flex-col gap-1">
					{EXCEL_SIGNS.map((sign, index) => (
						<CheckRow
							key={sign}
							checked={checked.includes(index)}
							onChange={(value) =>
								setChecked((current) =>
									value
										? [...current, index]
										: current.filter((item) => item !== index),
								)
							}
						>
							{sign}
						</CheckRow>
					))}
				</div>
				<div
					aria-live="polite"
					className="flex flex-col justify-center gap-4 rounded-2xl bg-[#1b314a] p-6 text-[#f7ebd3] dark:bg-[#132438]"
				>
					<p className="flex items-baseline gap-2">
						<span className="display-title text-6xl font-bold text-[#f2b45a] tabular-nums">
							{checked.length}
						</span>
						<span className="font-semibold text-[#f7ebd3]/70">
							/ {EXCEL_SIGNS.length} signes
						</span>
					</p>
					<div className="flex gap-1.5" aria-hidden="true">
						{EXCEL_SIGNS.map((sign, index) => (
							<span
								key={sign}
								className={cn(
									"h-2 flex-1 rounded-full transition-colors duration-300",
									index < checked.length ? "bg-[#f2b45a]" : "bg-[#f7ebd3]/15",
								)}
							/>
						))}
					</div>
					<p className="display-title text-xl leading-snug font-bold">
						{result.title}
					</p>
					<p className="text-sm leading-relaxed font-medium text-[#f7ebd3]/80">
						{result.text}
					</p>
				</div>
			</div>
		</VisualFrame>
	);
}

/* ------------------------------------------------------------------ */
/* Vérificateur de devis (article « Combien coûte un site… »)         */
/* ------------------------------------------------------------------ */

const QUOTE_POINTS = [
	{
		label: "Le nombre de pages et les fonctionnalités incluses",
		ask: "Quelles pages et quelles fonctionnalités sont comprises ?",
	},
	{
		label: "Qui rédige les textes et fournit les photos",
		ask: "Les textes et les photos sont-ils à ma charge ?",
	},
	{
		label: "Le référencement et la fiche Google",
		ask: "Le référencement local et la fiche Google sont-ils compris ?",
	},
	{
		label: "Le coût de l'hébergement et de la maintenance",
		ask: "Combien coûtent l'hébergement et la maintenance chaque mois ?",
	},
	{
		label: "Le site et le nom de domaine sont à votre nom",
		ask: "À qui appartiendront le site et le nom de domaine ?",
	},
	{
		label: "Les délais et les étapes du projet",
		ask: "Quand le site sera-t-il en ligne, et quelles sont les étapes ?",
	},
];

function QuoteChecker() {
	const [checked, setChecked] = useState<number[]>([]);
	const missing = QUOTE_POINTS.filter((_, index) => !checked.includes(index));
	const complete = missing.length === 0;
	return (
		<VisualFrame
			kicker="Vérificateur"
			title="Votre devis précise-t-il tout cela ?"
			caption="Cochez ce que votre devis précise : les points manquants deviennent les questions à poser avant de signer."
		>
			<div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
				<div className="flex flex-col gap-1">
					{QUOTE_POINTS.map((point, index) => (
						<CheckRow
							key={point.label}
							checked={checked.includes(index)}
							onChange={(value) =>
								setChecked((current) =>
									value
										? [...current, index]
										: current.filter((item) => item !== index),
								)
							}
						>
							{point.label}
						</CheckRow>
					))}
				</div>
				<div
					aria-live="polite"
					className="flex flex-col gap-4 rounded-2xl bg-[#1b314a] p-6 text-[#f7ebd3] dark:bg-[#132438]"
				>
					<p className="flex items-baseline gap-2">
						<span className="display-title text-5xl font-bold text-[#f2b45a] tabular-nums">
							{checked.length}
						</span>
						<span className="font-semibold text-[#f7ebd3]/70">
							/ {QUOTE_POINTS.length} points précisés
						</span>
					</p>
					<p className="display-title text-xl leading-snug font-bold">
						{complete
							? "Un devis clair : vous pouvez comparer."
							: checked.length >= 3
								? "Il manque quelques précisions."
								: "Ce devis reste trop flou."}
					</p>
					{complete ? (
						<p className="text-sm leading-relaxed font-medium text-[#f7ebd3]/80">
							Vous savez ce que vous payez, et ce qui se passera après la mise
							en ligne.
						</p>
					) : (
						<div className="flex flex-col gap-2">
							<p className="text-xs font-bold tracking-widest text-[#f2b45a] uppercase">
								À demander
							</p>
							<ul className="flex flex-col gap-2 text-sm leading-relaxed font-medium text-[#f7ebd3]/85">
								{missing.map((point) => (
									<li key={point.label} className="flex gap-2">
										<span
											aria-hidden="true"
											className="mt-2 size-1.5 shrink-0 rounded-full bg-[#f2b45a]"
										/>
										{point.ask}
									</li>
								))}
							</ul>
						</div>
					)}
				</div>
			</div>
		</VisualFrame>
	);
}

/* ------------------------------------------------------------------ */
/* Échelle de prix (article « Combien coûte un site… »)               */
/* ------------------------------------------------------------------ */

const euros = (n: number) =>
	`${new Intl.NumberFormat("fr-FR").format(n).replace(/\u202f/g, " ")} €`;

/**
 * Du plus simple au plus complet : la Vitrine Express puis les formules de
 * /tarifs, prix tirés de src/data/pricing.ts.
 */
const LADDER = FORMULAS.map((formula, index) => ({
	title: formula.title,
	text: formula.tagline,
	price: `${formula.fixed ? "" : "dès "}${euros(formula.launchPrice ?? formula.from)}`,
	/** Prix habituel, barré pendant l'offre de lancement */
	regular: formula.launchPrice ? euros(formula.from) : undefined,
	note: formula.launchPrice
		? "prix de lancement"
		: index === 0
			? "la plus abordable"
			: formula.note,
}));

/** Marches de hauteur croissante, alignées en bas (bureau) */
const STEP_HEIGHTS = [
	"sm:min-h-[17rem]",
	"sm:min-h-[19.5rem]",
	"sm:min-h-[22rem]",
	"sm:min-h-[24.5rem]",
];

function PriceLadder() {
	const maintenance = PLANS.find((plan) => plan.highlighted) ?? PLANS[0];
	const hosting = PLANS.reduce((min, plan) =>
		plan.monthly < min.monthly ? plan : min,
	);
	return (
		<VisualFrame
			kicker="Repères"
			title="Du plus simple au plus complet"
			caption={
				<>
					Prix de création indicatifs, TVA non applicable. Ensuite : hébergement
					dès {euros(hosting.monthly)} par mois, ou maintenance complète à{" "}
					{euros(maintenance.monthly)} par mois, sans engagement.
				</>
			}
		>
			<ol className="grid gap-3 sm:grid-cols-4 sm:items-end">
				{LADDER.map((step, index) => {
					const top = index === LADDER.length - 1;
					return (
						<li
							key={step.title}
							className={cn(
								"flex flex-col gap-2 rounded-2xl p-4",
								STEP_HEIGHTS[index],
								index === 0
									? "bg-[#f2b45a] text-[#1b314a]"
									: top
										? "bg-[#1b314a] text-[#f7ebd3] dark:bg-[#132438]"
										: "bg-[#f7ebd3] text-[#253c59] dark:bg-[#253c59] dark:text-[#f7ebd3]",
							)}
						>
							<span
								className={cn(
									"display-title text-sm font-bold tabular-nums",
									index === 0
										? "text-[#1b314a]/60"
										: top
											? "text-[#f2b45a]"
											: "text-[#c98a2e] dark:text-[#f2b45a]",
								)}
							>
								{String(index + 1).padStart(2, "0")}
							</span>
							<span className="display-title text-lg leading-tight font-bold">
								{step.title}
							</span>
							<span className="flex flex-col">
								<span className="display-title text-2xl font-bold whitespace-nowrap tabular-nums sm:text-xl lg:text-2xl">
									{step.price}
								</span>
								{step.regular && (
									<span className="text-sm font-semibold tabular-nums opacity-70">
										au lieu de <s>{step.regular}</s>
									</span>
								)}
							</span>
							<span className="text-sm leading-snug font-medium opacity-80">
								{step.text}
							</span>
							{step.note && (
								<span className="mt-auto pt-1 text-xs font-bold tracking-wide uppercase opacity-70">
									{step.note}
								</span>
							)}
						</li>
					);
				})}
			</ol>
		</VisualFrame>
	);
}

/* ------------------------------------------------------------------ */
/* Classement local (article « Référencement local… »)                */
/* ------------------------------------------------------------------ */

const LOCAL_LEVERS = [
	{ label: "Fiche Google complète", icon: MapPin },
	{ label: "Une page par service", icon: ListChecks },
	{ label: "Coordonnées identiques partout", icon: Tag },
	{ label: "Avis réguliers", icon: MessageSquareText },
	{ label: "Citations locales", icon: Users },
	{ label: "Site rapide sur mobile", icon: Smartphone },
];

/** Un concurrent par levier : 7e sans rien, 1re avec tout coché */
const COMPETITORS = ["A", "B", "C", "D", "E", "F"];

/** Hauteur d'une ligne de résultat et écart avant les résultats hors carte */
const ROW = 3.25;
const PACK_GAP = 2.25;
const PACK_SIZE = 3;

function LocalRanking() {
	const [checked, setChecked] = useState<number[]>([]);
	// Chaque levier fait gagner une place
	const position = Math.max(0, COMPETITORS.length - checked.length);
	const rows = COMPETITORS.map((letter) => `Concurrent ${letter}`);
	rows.splice(position, 0, "Votre entreprise");
	const onMap = position < PACK_SIZE;
	// Les étoiles s'allument avec le levier « Avis réguliers »
	const hasReviews = checked.includes(3);

	return (
		<VisualFrame
			kicker="Démo"
			title="Cochez les leviers, votre entreprise remonte"
			caption="Exemple fictif et simplifié : Google ne publie pas sa formule, et la distance compte aussi. Mais chaque levier rend votre entreprise plus pertinente ou plus connue à ses yeux."
		>
			<div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
				<div className="flex flex-col gap-1">
					{LOCAL_LEVERS.map((lever, index) => (
						<CheckRow
							key={lever.label}
							checked={checked.includes(index)}
							onChange={(value) =>
								setChecked((current) =>
									value
										? [...current, index]
										: current.filter((item) => item !== index),
								)
							}
							aside={
								<lever.icon className="size-4 text-[#c98a2e] dark:text-[#f2b45a]" />
							}
						>
							{lever.label}
						</CheckRow>
					))}
				</div>

				<div className="flex flex-col gap-4">
					<p
						aria-live="polite"
						className="flex items-baseline justify-between gap-3 text-sm font-bold"
					>
						<span className={INK}>
							{onMap ? "Sur la carte" : "Hors de la carte"}
						</span>
						<span className="text-[#8c5a12] tabular-nums dark:text-[#f2b45a]">
							{position === 0 ? "1er" : `${position + 1}e`} résultat
						</span>
					</p>

					{/* Page de résultats, façon Google (décorative) */}
					<div
						aria-hidden="true"
						className="overflow-hidden rounded-2xl border border-[#253c59]/12 bg-[#faf5ec] dark:border-[#f7ebd3]/15 dark:bg-[#253c59]"
					>
						<div className="flex items-center gap-2 border-b border-[#253c59]/10 px-4 py-3 text-sm font-semibold dark:border-[#f7ebd3]/10">
							<Search className="size-4 text-[#4a6a8a] dark:text-[#f7ebd3]/70" />
							<span className={INK}>électricien près de chez moi</span>
						</div>
						<div
							className="relative m-2"
							style={{
								height: `${rows.length * ROW + PACK_GAP}rem`,
							}}
						>
							{/* Encart carte : les trois premières places */}
							<div
								className="absolute inset-x-0 top-0 rounded-xl bg-[#253c59]/6 dark:bg-[#f7ebd3]/8"
								style={{ height: `${PACK_SIZE * ROW}rem` }}
							/>
							<p
								className={`absolute inset-x-0 flex items-center px-3 text-xs font-bold tracking-widest uppercase ${INK_SOFT}`}
								style={{
									top: `${PACK_SIZE * ROW}rem`,
									height: `${PACK_GAP}rem`,
								}}
							>
								Plus bas dans la page
							</p>
							{rows.map((name, index) => {
								const you = name === "Votre entreprise";
								return (
									<div
										key={name}
										className="absolute inset-x-0 p-1 transition-[top] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
										style={{
											top: `${index * ROW + (index >= PACK_SIZE ? PACK_GAP : 0)}rem`,
											height: `${ROW}rem`,
										}}
									>
										<div
											className={cn(
												"flex h-full items-center gap-3 rounded-lg px-2 text-sm transition-colors duration-500",
												you &&
													"bg-[#f2b45a] text-[#1b314a] shadow-[3px_3px_0_#253c59] dark:shadow-[3px_3px_0_#0d1a29]",
											)}
										>
											{index < PACK_SIZE ? (
												<MapPin
													className={cn(
														"size-4 shrink-0",
														you
															? "text-[#1b314a]"
															: "text-[#c5221f] dark:text-[#f28b82]",
													)}
												/>
											) : (
												<span className="w-4 shrink-0 text-center text-xs font-bold tabular-nums opacity-60">
													{index + 1}
												</span>
											)}
											<span
												className={cn(
													"min-w-0 flex-1 truncate font-bold",
													!you && INK,
												)}
											>
												{name}
											</span>
											{you ? (
												<span className="flex">
													{[0, 1, 2, 3, 4].map((star) => (
														<Star
															key={star}
															className={cn(
																"size-3",
																hasReviews ? "fill-current" : "opacity-30",
															)}
														/>
													))}
												</span>
											) : (
												<Placeholder className="w-14" />
											)}
										</div>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</VisualFrame>
	);
}

const VISUALS: Record<VisualName, () => ReactNode> = {
	"price-ladder": () => <PriceLadder />,
	"quote-checker": () => <QuoteChecker />,
	"booking-flow": () => <BookingFlow />,
	"profile-completer": () => <ProfileCompleter />,
	"excel-self-check": () => <ExcelSelfCheck />,
	"local-ranking": () => <LocalRanking />,
};

/** Visuel nommé dans le Markdown ; rien si le nom est inconnu */
export function BlogVisual({ name }: { name: string }) {
	const render = VISUALS[name as VisualName];
	return render ? render() : null;
}
