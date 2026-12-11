import { Link } from "@tanstack/react-router";
import {
	ArrowDown,
	ArrowRight,
	ArrowUpRight,
	BarChart3,
	Boxes,
	CalendarDays,
	Check,
	FileText,
	Minus,
	Plus,
	ShoppingCart,
	Users,
	X,
} from "lucide-react";
import { EXCEL_APP, EXCEL_APP_FAQ, EXCEL_APP_OPTIONS } from "#/data/excel-app";
import { WORKS } from "#/data/works";
import { trackEvent } from "#/lib/analytics";
import {
	Reveal,
	useStartScrollAnimations,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { BentoCard } from "./bento-card";
import { ContactButtons } from "./contact-actions";
import {
	Bar,
	FlyerCta,
	IconDot,
	INK,
	INK_SOFT,
	KICKER,
	SectionHeading,
	SHADOW_CARD,
	StackedTitle,
} from "./flyer";
import { ProcessTimeline } from "./process-timeline";
import { LocalFooter, SiteHeader } from "./site-chrome";
import { SpreadsheetDemo } from "./spreadsheet-demo";

// Page d'atterrissage « Transformer un fichier Excel ou CSV en application » :
// accroche, démo en direct (le visiteur dépose son fichier et le voit en mini
// application), comparatif tableur / application, exemples, méthode et FAQ.
// Style flyer, comme les pages locales.

const WIDTH = "max-w-[110rem] md:px-8 lg:px-12";
const RULE = "border-t border-[#253c59]/12 dark:border-[#f7ebd3]/12";

const COMPARISON: [string, string][] = [
	[
		"Plusieurs versions du fichier circulent par e-mail.",
		"Une seule source de données, toujours à jour.",
	],
	[
		"Une formule effacée par erreur, et tout est faux.",
		"Une saisie guidée et des calculs protégés.",
	],
	[
		"Illisible sur un téléphone.",
		"Pensée pour le mobile, utilisable sur le terrain.",
	],
	[
		"Tout le monde voit et modifie tout.",
		"Un compte et des droits pour chaque utilisateur.",
	],
	[
		"Les tableaux de bord se refont à la main.",
		"Des statistiques calculées en temps réel.",
	],
	[
		"Personne ne sait qui a changé quoi.",
		"Un historique de chaque modification.",
	],
];

const USES = [
	{
		icon: Boxes,
		title: "Suivi de stock",
		text: "Entrées, sorties et alertes quand un produit vient à manquer.",
	},
	{
		icon: Users,
		title: "Fichier clients",
		text: "Coordonnées, historique des échanges et clients à relancer.",
	},
	{
		icon: ShoppingCart,
		title: "Suivi de commandes",
		text: "De la prise de commande à la livraison, avec le statut de chacune.",
	},
	{
		icon: FileText,
		title: "Devis et tarifs",
		text: "Vos grilles de prix deviennent un calculateur de devis fiable.",
	},
	{
		icon: CalendarDays,
		title: "Planning",
		text: "Équipes, chantiers ou réservations, visibles par tous en temps réel.",
	},
	{
		icon: BarChart3,
		title: "Tableaux de bord",
		text: "Chiffre d'affaires, marges et indicateurs, sans copier-coller.",
	},
];

const STEPS = [
	{
		title: "On définit vos besoins",
		text: "Vous me montrez votre fichier et votre façon de travailler : qui saisit, qui consulte, et ce qui vous fait perdre du temps.",
	},
	{
		title: "Vous recevez un devis",
		text: "Fonctionnalités, délais et prix : clair et sans engagement.",
	},
	{
		title: "Je développe l'application",
		text: "Avec un aperçu en ligne tout au long du projet, pour la tester avec vos vraies données.",
	},
	{
		title: "On importe vos données",
		text: "Votre fichier est repris dans l'application, et l'export Excel reste possible à tout moment.",
	},
];

function MoreLink({
	to,
	label,
	event,
}: {
	to: "/tarifs" | "/realisations";
	label: string;
	event: string;
}) {
	return (
		<Link
			to={to}
			onClick={() => trackEvent(event, { from: EXCEL_APP.path })}
			className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold whitespace-nowrap"
		>
			<span
				className={`underline-offset-4 decoration-[#f2b45a] group-hover:underline ${INK}`}
			>
				{label}
			</span>
			<span className="flex size-10 items-center justify-center rounded-full border border-[#253c59]/25 transition-[background-color,border-color,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-[#f2b45a] group-hover:bg-[#f2b45a] dark:border-[#f7ebd3]/30">
				<ArrowUpRight
					aria-hidden="true"
					className="size-4 text-[#253c59] transition-colors group-hover:text-[#1b314a] dark:text-[#f7ebd3]"
				/>
			</span>
		</Link>
	);
}

/** Illustration de l'en-tête : un tableur qui devient une application */
const SHEET_ROWS = [0, 1, 2, 3, 4, 5, 6, 7, 8];

function SheetToApp() {
	const columns = ["A", "B", "C", "D"];
	return (
		<div
			aria-hidden="true"
			className="relative mx-auto aspect-[5/4] w-full max-w-[34rem] select-none"
		>
			{/* Le tableur, en arrière-plan */}
			<div className="absolute top-0 left-0 w-[68%] -rotate-6 overflow-hidden rounded-2xl bg-white shadow-[6px_8px_0_#253c59] ring-1 ring-[#253c59]/10 dark:bg-[#f7ebd3] dark:shadow-[6px_8px_0_#0d1a29]">
				<div className="flex items-center gap-2 bg-[#e9e3d6] px-3 py-2 text-[0.6rem] font-bold text-[#253c59]/70">
					<span className="rounded bg-white px-1.5 py-0.5">commandes.xlsx</span>
				</div>
				<div className="grid grid-cols-[1.5rem_repeat(4,minmax(0,1fr))] text-[0.55rem] font-semibold text-[#253c59]/55">
					<span className="border-r border-b border-[#253c59]/10 bg-[#f4f1ea]" />
					{columns.map((column) => (
						<span
							key={column}
							className="border-r border-b border-[#253c59]/10 bg-[#f4f1ea] py-1 text-center"
						>
							{column}
						</span>
					))}
					{SHEET_ROWS.map((row) => (
						<span key={row} className="contents">
							<span className="border-r border-b border-[#253c59]/10 bg-[#f4f1ea] py-1.5 text-center">
								{row + 1}
							</span>
							{columns.map((column, c) => (
								<span
									key={column}
									className={cn(
										"flex items-center border-r border-b border-[#253c59]/10 px-1.5",
										row === 3 &&
											c === 2 &&
											"bg-[#f2b45a]/25 ring-2 ring-[#f2b45a] ring-inset",
									)}
								>
									<span
										className="h-1.5 rounded-full bg-[#253c59]/20"
										style={{ width: `${35 + ((row * 7 + c * 13) % 55)}%` }}
									/>
								</span>
							))}
						</span>
					))}
				</div>
			</div>

			{/* Flèche de transformation */}
			<span className="absolute top-[52%] left-[24%] z-20 flex size-14 items-center justify-center rounded-full bg-[#f2b45a] text-[#1b314a] shadow-lg shadow-[#e3a13f]/40">
				<ArrowRight className="size-6" />
			</span>

			{/* L'application, au premier plan */}
			<div className="absolute right-0 bottom-0 z-10 w-[66%] rotate-3 animate-[hero-float_6s_ease-in-out_infinite] overflow-hidden rounded-2xl bg-[#faf5ec] shadow-[8px_10px_0_#253c59] ring-1 ring-[#253c59]/10 motion-reduce:animate-none dark:bg-[#1b314a] dark:shadow-[8px_10px_0_#0d1a29] dark:ring-white/10">
				<div className="flex items-center gap-1.5 bg-[#1b314a] px-3 py-2 dark:bg-[#132438]">
					<span className="size-2 rounded-full bg-[#f25353]" />
					<span className="size-2 rounded-full bg-[#f2b45a]" />
					<span className="ml-2 text-[0.6rem] font-semibold text-[#f7ebd3]">
						Commandes
					</span>
				</div>
				<div className="flex flex-col gap-2.5 p-3">
					<div className="grid grid-cols-3 gap-2">
						{[
							["Commandes", "128"],
							["CA", "8 450"],
							["À livrer", "12"],
						].map(([label, value], index) => (
							<div
								key={label}
								className={cn(
									"rounded-lg px-2 py-1.5",
									index === 0
										? "bg-[#253c59] text-[#f2b45a]"
										: "bg-white text-[#253c59] dark:bg-[#253c59] dark:text-[#f7ebd3]",
								)}
							>
								<p className="text-[0.5rem] font-semibold opacity-70">
									{label}
								</p>
								<p className="display-title text-sm font-bold">{value}</p>
							</div>
						))}
					</div>
					<div className="flex h-16 items-end gap-1.5 rounded-lg bg-white p-2 dark:bg-[#253c59]">
						{[45, 70, 38, 88, 60, 100, 74].map((height, index) => (
							<span
								key={height}
								className={cn(
									"flex-1 rounded-t",
									index === 5
										? "bg-[#f2b45a]"
										: "bg-[#253c59]/80 dark:bg-[#f7ebd3]/60",
								)}
								style={{ height: `${height}%` }}
							/>
						))}
					</div>
					{["Livrée", "En préparation", "À facturer"].map((status, index) => (
						<div
							key={status}
							className="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 dark:bg-[#253c59]"
						>
							<span className="size-5 shrink-0 rounded-full bg-[#f7ebd3] dark:bg-[#1b314a]" />
							<span className="h-1.5 flex-1 rounded-full bg-[#253c59]/15 dark:bg-[#f7ebd3]/20" />
							<span
								className={cn(
									"rounded-full px-1.5 py-0.5 text-[0.5rem] font-bold",
									index === 0
										? "bg-[#253c59] text-[#f7ebd3] dark:bg-[#f7ebd3] dark:text-[#1b314a]"
										: index === 1
											? "bg-[#f2b45a] text-[#1b314a]"
											: "bg-[#f25353]/15 text-[#b42318] dark:text-[#ffb4a8]",
								)}
							>
								{status}
							</span>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

function Hero() {
	return (
		<div className="grid items-center gap-12 py-10 md:min-h-[calc(100svh-7rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
			<header className="flex flex-col gap-6 py-6 md:py-10">
				<Reveal
					instant
					as="p"
					variant="fade"
					className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#1b314a] px-3.5 py-1.5 text-sm font-semibold text-[#f7ebd3]"
				>
					<span className="font-mono text-xs text-[#f2b45a]">.xlsx · .csv</span>
					Application web sur mesure
				</Reveal>
				<h1 className="flex flex-col gap-4">
					<Reveal
						instant
						as="span"
						variant="fade"
						delay={100}
						className="text-sm font-bold uppercase tracking-widest text-[#8c5a12] md:text-base dark:text-[#f2b45a]"
					>
						Transformer un fichier Excel ou CSV en application
					</Reveal>
					<StackedTitle
						as="span"
						instant
						lines={["Votre tableur,", "en vraie application."]}
						delay={200}
						className="max-w-3xl text-[2.5rem] leading-[1.02] sm:text-5xl lg:text-6xl 2xl:text-7xl"
					/>
				</h1>
				<Bar className="-mt-2" />
				<Reveal
					instant
					delay={450}
					className={`flex max-w-2xl flex-col gap-4 text-lg font-medium leading-relaxed ${INK_SOFT}`}
				>
					<p>
						Un fichier qui grossit, des versions qui circulent par e-mail, des
						formules que personne n'ose toucher : à partir d'un certain point,
						le tableur freine votre activité.
					</p>
					<p>
						Je transforme vos fichiers .xlsx et .csv en applications web simples
						et sur mesure. Toute l'équipe consulte, recherche et modifie les
						mêmes données, depuis un ordinateur ou un téléphone.
					</p>
				</Reveal>
				<Reveal instant delay={600} className="flex flex-col gap-4">
					<ContactButtons source={EXCEL_APP.path} />
					<a
						href="#demo"
						className={`group inline-flex w-fit items-center gap-2 font-semibold underline decoration-[#f2b45a] decoration-2 underline-offset-4 ${INK}`}
					>
						<ArrowDown
							aria-hidden="true"
							className="size-4 text-[#c98a2e] transition-transform group-hover:translate-y-0.5 dark:text-[#f2b45a]"
						/>
						Voir la démo interactive
					</a>
				</Reveal>
			</header>
			<Reveal instant variant="scale" delay={300} className="px-2 pb-6 md:px-6">
				<SheetToApp />
			</Reveal>
		</div>
	);
}

export function ExcelAppPage() {
	useStartScrollAnimations(true);
	const vdi = WORKS.find((work) => work.label === "Mon VDI Assistant");

	return (
		<div className="flex min-h-dvh flex-col">
			<SiteHeader className={WIDTH} />

			<main className={`mx-auto flex w-full ${WIDTH} flex-1 flex-col px-4`}>
				<Hero />

				{/* Démo en direct */}
				<section
					id="demo"
					aria-labelledby="demo-title"
					className="flex scroll-mt-24 flex-col gap-10 pt-16 md:gap-12 md:pt-20"
				>
					<SectionHeading
						id="demo-title"
						number="01"
						kicker="Démo interactive"
						title={["Une démo vaut mieux", "qu'un long discours."]}
						intro="Voici des tableurs typiques transformés en mini application : indicateurs, recherche, tri, fiches et graphique. Vous pouvez même modifier les cellules et exporter le résultat."
					/>
					<Reveal variant="rise" delay={200}>
						<SpreadsheetDemo />
					</Reveal>
					<Reveal
						as="p"
						delay={100}
						className={`max-w-3xl border-l-[6px] border-[#f2b45a] pl-6 text-lg leading-relaxed font-semibold md:text-xl ${INK}`}
					>
						Ce n'est qu'un avant-goût. Votre application sur mesure ira bien
						plus loin : comptes utilisateurs, saisie à plusieurs, formulaires
						guidés, calculs métier et historique des modifications.
					</Reveal>
				</section>

				{/* Comparatif */}
				<section
					aria-labelledby="compare-title"
					className="flex flex-col gap-10 pt-20 md:gap-12 md:pt-28"
				>
					<SectionHeading
						id="compare-title"
						number="02"
						kicker="Pourquoi changer"
						title={["Le tableur a ses limites,", "votre activité non."]}
						intro="Excel est parfait pour démarrer. Quand plusieurs personnes s'en servent chaque jour, une application vous fait gagner du temps et évite les erreurs."
					/>
					<Reveal delay={150}>
						<div className="grid overflow-hidden rounded-3xl md:grid-cols-2">
							<div className="flex flex-col bg-white/70 p-6 md:p-10 dark:bg-[#253c59]/40">
								<p className={cn("pb-4", KICKER)}>Avec un fichier Excel</p>
								<ul>
									{COMPARISON.map(([before], index) => (
										<li
											key={before}
											className={cn(
												"flex items-start gap-3 py-4 text-lg font-medium",
												index > 0 && RULE,
												INK_SOFT,
											)}
										>
											<span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f25353]/12 text-[#d63b3b] dark:text-[#ff9b8f]">
												<X aria-hidden="true" className="size-4" />
											</span>
											{before}
										</li>
									))}
								</ul>
							</div>
							<div className="flex flex-col bg-[#1b314a] p-6 md:p-10 dark:bg-[#132438]">
								<p className={cn("pb-4", KICKER, "text-[#f2b45a]")}>
									Avec votre application
								</p>
								<ul>
									{COMPARISON.map(([, after], index) => (
										<li
											key={after}
											className={cn(
												"flex items-start gap-3 py-4 text-lg font-semibold text-[#f7ebd3]",
												index > 0 && "border-t border-[#f7ebd3]/12",
											)}
										>
											<span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f2b45a] text-[#1b314a]">
												<Check aria-hidden="true" className="size-4" />
											</span>
											{after}
										</li>
									))}
								</ul>
							</div>
						</div>
					</Reveal>
				</section>

				{/* Exemples */}
				<section
					aria-labelledby="uses-title"
					className="flex flex-col gap-10 pt-20 md:gap-12 md:pt-28"
				>
					<SectionHeading
						id="uses-title"
						number="03"
						kicker="Exemples"
						title={["Un fichier,", "une application."]}
						intro="Chaque application part de votre fichier et de votre façon de travailler. Voici ce que l'on transforme le plus souvent."
					/>
					<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{USES.map(({ icon: Icon, title, text }, index) => (
							<Reveal
								as="li"
								key={title}
								delay={(index % 3) * 100}
								className={cn("flex items-start gap-4 p-5 md:p-6", SHADOW_CARD)}
							>
								<IconDot>
									<Icon />
								</IconDot>
								<span className="flex flex-col gap-1">
									<span
										className={`display-title text-xl leading-snug font-bold ${INK}`}
									>
										{title}
									</span>
									<span className={`font-medium leading-relaxed ${INK_SOFT}`}>
										{text}
									</span>
								</span>
							</Reveal>
						))}
					</ul>

					{vdi && (
						<Reveal delay={150}>
							<Link
								to="/realisations"
								onClick={() =>
									trackEvent("click_all_projects", { from: EXCEL_APP.path })
								}
								className="group grid items-center gap-8 rounded-3xl bg-white p-6 shadow-[0_10px_30px_-18px_rgba(37,60,89,0.35)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12 md:p-10 dark:bg-[#253c59]"
							>
								<span className="block overflow-hidden rounded-2xl shadow-[6px_8px_0_#253c59] ring-1 ring-[#253c59]/10 dark:shadow-[6px_8px_0_#0d1a29] dark:ring-white/10">
									<img
										src={vdi.src}
										srcSet={vdi.srcSet}
										sizes="(min-width: 768px) 40vw, 100vw"
										alt="Aperçu de Mon VDI Assistant"
										width={640}
										height={400}
										loading="lazy"
										decoding="async"
										className="aspect-[16/10] w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
									/>
								</span>
								<span className="flex flex-col gap-4">
									<span className={KICKER}>Réalisation</span>
									<span className={`display-title text-3xl font-bold ${INK}`}>
										Mon VDI Assistant
									</span>
									<span
										className={`text-lg font-medium leading-relaxed ${INK_SOFT}`}
									>
										Un SaaS que j'ai conçu pour les vendeurs à domicile :
										clients, produits, stock, commandes et statistiques réunis
										dans un seul outil. Le catalogue de produits s'importe
										directement depuis un fichier CSV.
									</span>
									<span
										className={`inline-flex items-center gap-2 font-semibold underline decoration-[#f2b45a] underline-offset-4 ${INK}`}
									>
										Voir les réalisations
										<ArrowUpRight
											aria-hidden="true"
											className="size-4 transition-transform group-hover:rotate-45"
										/>
									</span>
								</span>
							</Link>
						</Reveal>
					)}
				</section>

				{/* Excel, no-code ou sur mesure */}
				<section
					aria-labelledby="options-title"
					className="flex flex-col gap-10 pt-20 md:gap-12 md:pt-28"
				>
					<SectionHeading
						id="options-title"
						number="04"
						kicker="Comparatif"
						title={["Excel, no-code", "ou sur mesure ?"]}
						intro="Remplacer Excel par un logiciel ne veut pas forcément dire du sur-mesure. Voici les trois options, avec leurs forces et leurs limites."
					/>
					<ul className="grid gap-6 lg:grid-cols-3">
						{EXCEL_APP_OPTIONS.map((option, index) => (
							<Reveal
								as="li"
								key={option.name}
								delay={index * 120}
								className={cn(
									"flex flex-col gap-6 p-6 md:p-8",
									option.featured
										? "rounded-2xl bg-[#1b314a] shadow-[6px_8px_0_#f2b45a] dark:bg-[#132438]"
										: SHADOW_CARD,
								)}
							>
								<div className="flex flex-col gap-1.5">
									<p
										className={cn(
											KICKER,
											option.featured && "text-[#f2b45a] dark:text-[#f2b45a]",
										)}
									>
										{option.examples}
									</p>
									<h3
										className={cn(
											"display-title text-2xl leading-tight font-bold md:text-3xl",
											option.featured ? "text-[#f7ebd3]" : INK,
										)}
									>
										{option.name}
									</h3>
								</div>
								<ul className="flex flex-col gap-3">
									{option.pros.map((pro) => (
										<li
											key={pro}
											className={cn(
												"flex items-start gap-3 font-medium leading-relaxed",
												option.featured ? "text-[#f7ebd3]" : INK_SOFT,
											)}
										>
											<span
												className={cn(
													"mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full",
													option.featured
														? "bg-[#f2b45a] text-[#1b314a]"
														: "bg-[#253c59] text-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a]",
												)}
											>
												<Check aria-hidden="true" className="size-3.5" />
											</span>
											<span>
												<span className="sr-only">Avantage : </span>
												{pro}
											</span>
										</li>
									))}
									{option.cons.map((con) => (
										<li
											key={con}
											className={cn(
												"flex items-start gap-3 font-medium leading-relaxed",
												option.featured ? "text-[#f7ebd3]/75" : INK_SOFT,
											)}
										>
											<span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f25353]/12 text-[#d63b3b] dark:text-[#ff9b8f]">
												<Minus aria-hidden="true" className="size-3.5" />
											</span>
											<span>
												<span className="sr-only">Limite : </span>
												{con}
											</span>
										</li>
									))}
								</ul>
								<p
									className={cn(
										"mt-auto border-t pt-5 font-semibold leading-relaxed",
										option.featured
											? "border-[#f7ebd3]/15 text-[#f7ebd3]"
											: `border-[#253c59]/12 dark:border-[#f7ebd3]/12 ${INK}`,
									)}
								>
									<span
										className={
											option.featured
												? "text-[#f2b45a]"
												: "text-[#8c5a12] dark:text-[#f2b45a]"
										}
									>
										Le bon choix si
									</span>{" "}
									{option.verdict}
								</p>
							</Reveal>
						))}
					</ul>
					<Reveal
						as="p"
						delay={100}
						className={`max-w-3xl border-l-[6px] border-[#f2b45a] pl-6 text-lg leading-relaxed font-semibold md:text-xl ${INK}`}
					>
						Vous hésitez ? Lors du premier échange, je vous dis franchement si
						un outil no-code suffit à votre besoin.
					</Reveal>
				</section>

				{/* Méthode */}
				<section
					aria-labelledby="method-title"
					className="flex flex-col gap-6 pt-20 md:pt-28"
				>
					<div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
						<SectionHeading
							id="method-title"
							number="05"
							kicker="Méthode"
							title={["De votre fichier", "à votre application."]}
						/>
						<Reveal delay={300}>
							<MoreLink
								to="/tarifs"
								label="Voir les tarifs"
								event="click_pricing"
							/>
						</Reveal>
					</div>
					<ProcessTimeline steps={STEPS} animated />
				</section>

				{/* FAQ */}
				<section
					aria-labelledby="faq-title"
					className="grid gap-10 pt-20 md:pt-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20"
				>
					<SectionHeading
						id="faq-title"
						number="06"
						kicker="FAQ"
						title="Questions fréquentes"
					/>
					<Reveal delay={200} className="min-w-0">
						<BentoCard as="div" accent className="px-6 py-2 md:px-8">
							{EXCEL_APP_FAQ.map(({ question, answer }, index) => (
								<details
									key={question}
									className={cn("group py-6", index > 0 && RULE)}
								>
									<summary
										className={`flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold md:text-xl ${INK}`}
									>
										<h3>{question}</h3>
										<Plus
											aria-hidden="true"
											className="mt-1 size-5 shrink-0 text-[#c98a2e] transition-transform duration-300 group-open:rotate-45 dark:text-[#f2b45a]"
										/>
									</summary>
									<p
										className={`mt-4 max-w-2xl font-medium leading-relaxed ${INK_SOFT}`}
									>
										{answer}
									</p>
								</details>
							))}
						</BentoCard>
					</Reveal>
				</section>

				<FlyerCta
					id="excel-cta-title"
					title={["Parlons de", "votre fichier."]}
					text="Rencontrons-nous à Vernon ou à Paris, ou échangeons en visioconférence, où que vous soyez en France. Montrez-moi votre tableur : vous recevrez ensuite un devis clair, sans engagement."
					className="mb-4"
				>
					<ContactButtons source={`${EXCEL_APP.path}-bottom`} />
				</FlyerCta>
			</main>

			<LocalFooter wide />
		</div>
	);
}
