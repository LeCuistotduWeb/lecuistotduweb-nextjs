import {
	Camera,
	Check,
	Clock,
	Globe,
	ListChecks,
	MapPin,
	MessageSquareText,
	Minus,
	Plus,
	Star,
	Tag,
} from "lucide-react";
import { type ReactNode, useId, useState } from "react";
import type { PhoneScreen } from "#/data/local-pages";
import { FORMULAS, OPTIONS, PLANS } from "#/data/pricing";
import type { VisualName } from "#/lib/blog";
import { cn } from "#/lib/utils";
import { INK, INK_SOFT, KICKER } from "./flyer";
import { PhoneMockup } from "./local-showcase";

// Visuels et mini-démos insérés dans les articles du blog pour casser le
// texte. Dans le Markdown : un bloc de code de langage `visual` qui contient
// le nom du visuel, par exemple
//
// ```visual
// price-simulator
// ```
//
// Les montants viennent de src/data/pricing.ts : aucun chiffre inventé.

const euros = (n: number) =>
	`${new Intl.NumberFormat("fr-FR").format(n).replace(/ /g, " ")} €`;

/** Cadre commun : sur-titre « Démo » ou « Exemple », titre, contenu, légende */
function VisualFrame({
	kicker,
	title,
	caption,
	children,
}: {
	kicker: string;
	title: string;
	caption?: ReactNode;
	children: ReactNode;
}) {
	return (
		<figure className="not-prose my-12 flex flex-col gap-6 rounded-3xl bg-white p-5 shadow-[6px_8px_0_#253c59] sm:p-8 dark:bg-[#1b314a] dark:shadow-[6px_8px_0_#0d1a29]">
			<div className="flex flex-col gap-1.5">
				<p className={cn("flex items-center gap-2", KICKER)}>
					<span className="size-2 rounded-full bg-[#f2b45a]" />
					{kicker}
				</p>
				<p
					className={`display-title text-2xl leading-snug font-bold text-balance ${INK}`}
				>
					{title}
				</p>
			</div>
			{children}
			{caption && (
				<figcaption
					className={`border-t border-[#253c59]/10 pt-4 text-sm leading-relaxed font-medium dark:border-[#f7ebd3]/10 ${INK_SOFT}`}
				>
					{caption}
				</figcaption>
			)}
		</figure>
	);
}

/** Bouton à bascule en pilule (choix d'une formule, d'une étape…) */
function Choice({
	active,
	onClick,
	children,
	className,
}: {
	active: boolean;
	onClick: () => void;
	children: ReactNode;
	className?: string;
}) {
	return (
		<button
			type="button"
			aria-pressed={active}
			onClick={onClick}
			className={cn(
				"cursor-pointer rounded-2xl border-2 px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3a13f]",
				active
					? "border-[#253c59] bg-[#253c59] text-[#f7ebd3] dark:border-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a]"
					: "border-[#253c59]/15 text-[#253c59] hover:border-[#253c59]/40 dark:border-[#f7ebd3]/20 dark:text-[#f7ebd3] dark:hover:border-[#f7ebd3]/50",
				className,
			)}
		>
			{children}
		</button>
	);
}

/** Case à cocher stylée */
function CheckRow({
	checked,
	onChange,
	children,
	aside,
	disabled,
}: {
	checked: boolean;
	onChange: (checked: boolean) => void;
	children: ReactNode;
	aside?: ReactNode;
	disabled?: boolean;
}) {
	return (
		<label
			className={cn(
				"flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors",
				disabled
					? "cursor-default"
					: "cursor-pointer hover:bg-[#f7ebd3]/60 dark:hover:bg-[#253c59]",
			)}
		>
			<input
				type="checkbox"
				checked={checked}
				disabled={disabled}
				onChange={(event) => onChange(event.target.checked)}
				className="peer sr-only"
			/>
			<span
				aria-hidden="true"
				className={cn(
					"flex size-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#e3a13f]",
					checked
						? "border-[#253c59] bg-[#253c59] text-[#f2b45a] dark:border-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a]"
						: "border-[#253c59]/30 dark:border-[#f7ebd3]/40",
				)}
			>
				{checked && <Check className="size-4" />}
			</span>
			<span className={`flex-1 font-semibold ${INK}`}>{children}</span>
			{aside}
		</label>
	);
}

/* ------------------------------------------------------------------ */
/* Simulateur de budget (article « Combien coûte un site… »)          */
/* ------------------------------------------------------------------ */

const price = (label: string) => {
	const line = OPTIONS.find((option) => option.label === label);
	const value = line?.price.match(/^(\d[\d\s]*) €$/)?.[1];
	return value ? Number(value.replace(/\s/g, "")) : 0;
};

const EXTRA_PAGE = price("Page supplémentaire");
const PAID_OPTIONS = [
	{
		id: "booking",
		label: "Réservation ou prise de rendez-vous en ligne",
		price: price("Module de réservation / prise de rendez-vous en ligne"),
	},
	{
		id: "menu",
		label: "Carte, menu ou tarifs modifiables par vous",
		price: price("Carte, menu ou tarifs modifiables par vos soins"),
	},
	{
		id: "google",
		label: "Fiche Google Business Profile optimisée",
		price: price(
			"Création et optimisation de la fiche Google Business Profile",
		),
	},
];

function PriceSimulator() {
	const [formulaIndex, setFormulaIndex] = useState(0);
	const [options, setOptions] = useState<string[]>([]);
	const [pages, setPages] = useState(0);
	const [planIndex, setPlanIndex] = useState(
		Math.max(
			0,
			PLANS.findIndex((plan) => plan.highlighted),
		),
	);
	const formula = FORMULAS[formulaIndex];
	const plan = PLANS[planIndex];
	// L'Essentiel n'inclut pas ces options ; les autres formules les comprennent
	const included = formulaIndex > 0;
	const optionsTotal = included
		? 0
		: PAID_OPTIONS.filter((option) => options.includes(option.id)).reduce(
				(sum, option) => sum + option.price,
				0,
			);
	const creation = formula.from + optionsTotal + pages * EXTRA_PAGE;
	const firstYear = creation + plan.monthly * 12;

	return (
		<VisualFrame
			kicker="Simulateur"
			title="Estimez le budget de votre site"
			caption="Tarifs indicatifs « à partir de », TVA non applicable, hors nom de domaine. Le prix final est fixé sur devis, après un premier échange gratuit."
		>
			<div className="grid gap-3 sm:grid-cols-3">
				{FORMULAS.map((item, index) => (
					<Choice
						key={item.title}
						active={index === formulaIndex}
						onClick={() => setFormulaIndex(index)}
					>
						<span className="block text-sm font-bold">{item.title}</span>
						<span className="display-title block text-xl font-bold">
							dès {euros(item.from)}
						</span>
					</Choice>
				))}
			</div>

			<div className="flex flex-col gap-1">
				<p className={cn("px-3", KICKER)}>Options</p>
				{PAID_OPTIONS.map((option) => (
					<CheckRow
						key={option.id}
						disabled={included}
						checked={included || options.includes(option.id)}
						onChange={(checked) =>
							setOptions((current) =>
								checked
									? [...current, option.id]
									: current.filter((id) => id !== option.id),
							)
						}
						aside={
							<span
								className={cn(
									"shrink-0 text-sm font-bold tabular-nums",
									included ? "text-[#2f7a4a] dark:text-[#8fd4a8]" : INK_SOFT,
								)}
							>
								{included ? "inclus" : `+ ${euros(option.price)}`}
							</span>
						}
					>
						{option.label}
					</CheckRow>
				))}
				<div className="flex items-center gap-3 px-3 py-2.5">
					<span className={`flex-1 font-semibold ${INK}`}>
						Pages supplémentaires{" "}
						<span className={`text-sm font-medium ${INK_SOFT}`}>
							({euros(EXTRA_PAGE)} l'une)
						</span>
					</span>
					<span className="flex items-center gap-2">
						<button
							type="button"
							aria-label="Retirer une page"
							disabled={pages === 0}
							onClick={() => setPages((n) => Math.max(0, n - 1))}
							className="flex size-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#253c59]/20 text-[#253c59] disabled:cursor-default disabled:opacity-40 dark:border-[#f7ebd3]/30 dark:text-[#f7ebd3]"
						>
							<Minus className="size-4" />
						</button>
						<output
							aria-live="polite"
							className={`w-6 text-center font-bold tabular-nums ${INK}`}
						>
							{pages}
						</output>
						<button
							type="button"
							aria-label="Ajouter une page"
							disabled={pages === 10}
							onClick={() => setPages((n) => Math.min(10, n + 1))}
							className="flex size-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#253c59]/20 text-[#253c59] disabled:cursor-default disabled:opacity-40 dark:border-[#f7ebd3]/30 dark:text-[#f7ebd3]"
						>
							<Plus className="size-4" />
						</button>
					</span>
				</div>
			</div>

			<div className="flex flex-col gap-3">
				<p className={cn("px-3", KICKER)}>Après la mise en ligne</p>
				<div className="grid gap-3 sm:grid-cols-2">
					{PLANS.map((item, index) => (
						<Choice
							key={item.title}
							active={index === planIndex}
							onClick={() => setPlanIndex(index)}
						>
							<span className="block text-sm font-bold">{item.title}</span>
							<span className="display-title block text-xl font-bold">
								{euros(item.monthly)} / mois
							</span>
						</Choice>
					))}
				</div>
			</div>

			<dl
				aria-live="polite"
				className="grid gap-px overflow-hidden rounded-2xl bg-[#f2b45a] sm:grid-cols-3"
			>
				{[
					["Création", `dès ${euros(creation)}`],
					["Chaque mois", euros(plan.monthly)],
					["Première année", `dès ${euros(firstYear)}`],
				].map(([label, value], index) => (
					<div
						key={label}
						className={cn(
							"flex flex-col gap-1 px-5 py-4",
							index === 2
								? "bg-[#1b314a] text-[#f7ebd3] dark:bg-[#132438]"
								: "bg-[#faf5ec] text-[#253c59] dark:bg-[#253c59] dark:text-[#f7ebd3]",
						)}
					>
						<dt
							className={cn(
								"text-xs font-bold tracking-widest uppercase",
								index === 2 ? "text-[#f2b45a]" : "opacity-70",
							)}
						>
							{label}
						</dt>
						<dd className="display-title text-2xl font-bold tabular-nums">
							{value}
						</dd>
					</div>
				))}
			</dl>
		</VisualFrame>
	);
}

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

const VISUALS: Record<VisualName, () => ReactNode> = {
	"price-simulator": () => <PriceSimulator />,
	"booking-flow": () => <BookingFlow />,
	"profile-completer": () => <ProfileCompleter />,
	"excel-self-check": () => <ExcelSelfCheck />,
};

/** Visuel nommé dans le Markdown ; rien si le nom est inconnu */
export function BlogVisual({ name }: { name: string }) {
	const render = VISUALS[name as VisualName];
	return render ? render() : null;
}
