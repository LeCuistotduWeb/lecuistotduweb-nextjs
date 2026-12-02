import { Check, ChefHat, ChevronDown, GraduationCap } from "lucide-react";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { EARLIER_CAREER, EXPERIENCES } from "#/data/experiences";
import { FORMATIONS } from "#/data/formations";
import { Reveal, useScrollProgress } from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { INK, INK_SOFT, OCHRE } from "./flyer";

// Frise du parcours (page À propos), en cartes du flyer.
// - Desktop : frise horizontale épinglée. La section est haute, son contenu
//   reste à l'écran et le scroll vertical fait glisser la frise de gauche à
//   droite (`--scroll-progress`, mode « pin »), de la plus ancienne étape à la
//   plus récente ; le trait part du milieu de l'écran et finit plein.
// - Mobile : frise verticale dont le trait suit la lecture (mode « follow »).
// - Animations réduites (desktop) : frise horizontale à faire défiler.
// Les formations sont intégrées à la frise (badge « Formation »). Le premier
// métier forme un prologue à part : carte bleu nuit, relié au reste par un
// trait en pointillés (avant le web), le trait plein ne commençant qu'après.
// Une seule étape est dépliée (missions visibles), les autres sont repliées :
// - desktop : l'étape active suit la progression du scroll ;
// - mobile : accordéon au toucher (déplier au scroll ferait sauter la page) ;
// - animations réduites (desktop) : tout est déplié.

/** Hauteur de scroll consacrée à chaque étape (desktop) */
const SCROLL_PER_ITEM = "40svh";

/** Largeur d'une étape (desktop), espace avec la suivante compris */
const ITEM_WIDTH = "md:w-[24rem]";

type Step = {
	kind: "experience" | "formation";
	/** Entreprise ou école */
	place: string;
	title: string;
	period: string;
	description?: string[];
};

const startYear = (period: string) => Number(period.match(/\d{4}/)?.[0] ?? 0);

/**
 * Étapes du parcours, de la plus récente à la plus ancienne : chaque formation
 * est placée avant la première expérience qui a commencé la même année ou plus
 * tôt.
 */
const STEPS: Step[] = (() => {
	const steps: Step[] = EXPERIENCES.map((xp) => ({
		kind: "experience",
		place: xp.company,
		title: xp.title,
		period: xp.period,
		description: xp.description,
	}));
	for (const f of FORMATIONS) {
		const index = steps.findIndex(
			(step) =>
				step.kind === "experience" &&
				startYear(step.period) <= startYear(f.period),
		);
		const step: Step = {
			kind: "formation",
			place: f.school,
			title: f.title,
			period: f.period,
			description: f.description,
		};
		if (index === -1) steps.push(step);
		else steps.splice(index, 0, step);
	}
	return steps;
})();

/** Pastille ronde posée sur le trait */
function Dot({
	kind,
	className,
}: {
	kind: Step["kind"] | "before";
	className?: string;
}) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"flex size-8 items-center justify-center rounded-full border-2 bg-[#faf5ec] dark:bg-[#121e2a]",
				kind === "experience" ? "border-[#e3a13f]" : "border-[#e4b962]",
				className,
			)}
		>
			{kind === "experience" && (
				<span className="size-3.5 rounded-full bg-[#e3a13f]" />
			)}
			{kind === "formation" && (
				<GraduationCap className="size-4.5 text-[#b8902e] dark:text-[#e4b962]" />
			)}
			{kind === "before" && (
				<ChefHat className="size-4.5 text-[#b8902e] dark:text-[#e4b962]" />
			)}
		</span>
	);
}

/** Bloc qui se déplie / se replie en douceur (grille 0fr → 1fr) */
function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
	return (
		<div
			className={cn(
				"grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none",
				open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
			)}
		>
			<div className="min-h-0 overflow-hidden">{children}</div>
		</div>
	);
}

/**
 * En-tête de carte : simple bloc, ou bouton qui déplie la carte (mobile,
 * quand il y a quelque chose à déplier).
 */
function CardHeader({
	open,
	onToggle,
	light,
	children,
}: {
	open: boolean;
	onToggle?: () => void;
	light?: boolean;
	children: ReactNode;
}) {
	if (!onToggle) return <div className="flex flex-col gap-3">{children}</div>;
	return (
		<button
			type="button"
			aria-expanded={open}
			onClick={onToggle}
			className="flex w-full cursor-pointer items-start justify-between gap-3 text-left"
		>
			<span className="flex flex-col gap-3">{children}</span>
			<ChevronDown
				aria-hidden="true"
				className={cn(
					"mt-1 size-5 shrink-0 transition-transform duration-300",
					light ? "text-[#f2b45a]" : "text-[#c98a2e] dark:text-[#f2b45a]",
					open && "rotate-180",
				)}
			/>
		</button>
	);
}

function StepCard({
	step,
	open,
	current,
	onToggle,
}: {
	step: Step;
	open: boolean;
	/** Étape active au scroll (desktop) : liseré jaune autour de la carte */
	current?: boolean;
	onToggle?: () => void;
}) {
	const formation = step.kind === "formation";
	const lines = step.description?.slice(0, 2) ?? [];
	return (
		<Reveal
			as="article"
			variant="rise"
			className={cn(
				"flex flex-col rounded-2xl border border-[#253c59]/8 max-md:border-t-[6px] md:border-l-[6px] p-5 transition-shadow duration-500 md:p-6 dark:border-[#f7ebd3]/8",
				open && lines.length > 0
					? "shadow-[0_18px_40px_-18px_rgba(37,60,89,0.5)]"
					: "shadow-[0_10px_30px_-18px_rgba(37,60,89,0.35)]",
				"ring-[#f2b45a]/70",
				current && "ring-2",
				formation
					? "bg-[#fffaf0] max-md:border-t-[#e4b962] md:border-l-[#e4b962] dark:bg-[#21395a] dark:max-md:border-t-[#e4b962] dark:md:border-l-[#e4b962]"
					: "bg-white max-md:border-t-[#f2b45a] md:border-l-[#f2b45a] dark:bg-[#253c59] dark:max-md:border-t-[#f2b45a] dark:md:border-l-[#f2b45a]",
			)}
		>
			<CardHeader
				open={open}
				onToggle={lines.length > 0 ? onToggle : undefined}
			>
				<span className="flex flex-wrap items-center gap-2">
					<span className="rounded-full bg-[#f7ebd3] px-3 py-1 text-xs font-bold tabular-nums text-[#8c5a12] dark:bg-[#1b314a] dark:text-[#f2b45a]">
						{step.period}
					</span>
					{formation && (
						<span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4b962] px-2.5 py-0.5 text-xs font-semibold text-[#8a6a1f] dark:text-[#e4b962]">
							<GraduationCap aria-hidden="true" className="size-3.5" />
							Formation
						</span>
					)}
				</span>
				<span className="flex flex-col gap-1">
					<h3
						className={cn(
							"display-title text-xl font-bold leading-tight md:text-2xl",
							INK,
						)}
					>
						{step.title}
					</h3>
					<span className={cn("text-sm font-semibold", OCHRE)}>
						{step.place}
					</span>
				</span>
			</CardHeader>
			{lines.length > 0 && (
				<Collapse open={open}>
					<ul className="flex flex-col gap-2 pt-4">
						{lines.map((line) => (
							<li
								key={line}
								className={cn("flex gap-2 text-sm leading-relaxed", INK_SOFT)}
							>
								<Check
									aria-hidden="true"
									className="mt-0.5 size-4 shrink-0 text-[#c98a2e] dark:text-[#f2b45a]"
								/>
								{line}
							</li>
						))}
					</ul>
				</Collapse>
			)}
		</Reveal>
	);
}

/** Prologue : le premier métier, en carte bleu nuit */
function PrologueCard({
	open,
	onToggle,
}: {
	open: boolean;
	onToggle?: () => void;
}) {
	const { title, period, jobs, description } = EARLIER_CAREER;
	return (
		<Reveal
			as="article"
			variant="rise"
			className="relative isolate flex flex-col overflow-hidden rounded-2xl bg-[#253c59] p-5 shadow-[6px_8px_0_#1b314a] md:p-6 dark:bg-[#132438] dark:shadow-none dark:ring-1 dark:ring-[#f2b45a]/40"
		>
			<span
				aria-hidden="true"
				className="absolute -top-14 -right-14 -z-10 size-36 rounded-full bg-[#1b314a] dark:bg-[#1b314a]"
			/>
			<CardHeader open={open} onToggle={onToggle} light>
				<span className="w-fit rounded-full bg-[#f2b45a] px-3 py-1 text-xs font-bold tabular-nums text-[#1b314a]">
					{period}
				</span>
				<h3 className="display-title text-2xl font-bold leading-tight text-[#f7ebd3]">
					{title}
				</h3>
			</CardHeader>
			<ul aria-label="Postes occupés" className="flex flex-wrap gap-2 pt-4">
				{jobs.map((job) => (
					<li
						key={job}
						className="rounded-full border border-[#f7ebd3]/25 px-3 py-1 text-xs font-semibold text-[#f7ebd3]"
					>
						{job}
					</li>
				))}
			</ul>
			<Collapse open={open}>
				<ul className="mt-4 flex flex-col gap-2 border-t border-[#f7ebd3]/15 pt-4">
					{description.map((line) => (
						<li
							key={line}
							className="flex gap-2 text-sm leading-relaxed text-[#f7ebd3]/80"
						>
							<span
								aria-hidden="true"
								className="mt-2 size-1.5 shrink-0 rounded-full bg-[#f2b45a]"
							/>
							{line}
						</li>
					))}
				</ul>
			</Collapse>
		</Reveal>
	);
}

/** Rang chronologique : 0 pour le prologue, puis de la plus ancienne étape à la plus récente */
const PROLOGUE = 0;
/** Étapes dans l'ordre chronologique (rang = index + 1, après le prologue) */
const CHRONO_STEPS = [...STEPS].reverse();
const COUNT = STEPS.length + 1;

/**
 * Étape active sur desktop, d'après la progression dans la section épinglée
 * (même calcul que le mode « pin » du moteur d'animations). `null` hors
 * desktop animé : mobile, ou animations réduites (tout déplié).
 */
function useDesktopActive() {
	const pin = useRef<HTMLDivElement | null>(null);
	const [desktop, setDesktop] = useState(false);
	const [active, setActive] = useState<number | null>(null);

	useEffect(() => {
		const wide = window.matchMedia("(min-width: 768px)");
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
		let frame = 0;

		function update() {
			frame = 0;
			const element = pin.current;
			if (!element) return;
			const rect = element.getBoundingClientRect();
			const vh = window.innerHeight;
			const progress = Math.min(
				1,
				Math.max(0, -rect.top / Math.max(1, rect.height - vh)),
			);
			setActive(Math.round(progress * (COUNT - 1)));
		}
		function onScroll() {
			if (!frame) frame = requestAnimationFrame(update);
		}
		function sync() {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			setDesktop(wide.matches);
			if (wide.matches && !reduced.matches) {
				window.addEventListener("scroll", onScroll, { passive: true });
				window.addEventListener("resize", onScroll, { passive: true });
				update();
			} else {
				setActive(null);
			}
		}

		sync();
		wide.addEventListener("change", sync);
		reduced.addEventListener("change", sync);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			wide.removeEventListener("change", sync);
			reduced.removeEventListener("change", sync);
		};
	}, []);

	return { pin, desktop, active };
}

export function ExperienceTimeline() {
	const progressRef = useScrollProgress<HTMLDivElement>("pin");
	const follow = useScrollProgress<HTMLSpanElement>("follow");
	const { pin, desktop, active } = useDesktopActive();
	const pinRef = useCallback(
		(element: HTMLDivElement | null) => {
			pin.current = element;
			progressRef(element);
		},
		[pin, progressRef],
	);

	// Mobile : une carte ouverte à la fois, la plus récente au départ
	const [mobileOpen, setMobileOpen] = useState<number | null>(
		CHRONO_STEPS.length,
	);
	const isOpen = (rank: number) =>
		desktop ? active === null || active === rank : mobileOpen === rank;
	const toggle = (rank: number) =>
		desktop
			? undefined
			: () => setMobileOpen((open) => (open === rank ? null : rank));

	return (
		<div
			ref={pinRef}
			className="relative col-span-full md:h-(--pin-height) motion-reduce:md:h-auto"
			style={
				{
					"--pin-height": `calc(${STEPS.length + 1} * ${SCROLL_PER_ITEM} + 100svh)`,
				} as React.CSSProperties
			}
		>
			{/* Desktop : pleine largeur d'écran, au-delà des marges de la page */}
			<div className="md:sticky md:top-0 md:mx-[calc(50%-50vw)] md:flex md:h-svh md:flex-col md:justify-center md:overflow-hidden motion-reduce:md:static motion-reduce:md:mx-0 motion-reduce:md:h-auto motion-reduce:md:overflow-x-auto">
				{/* Mobile : le prologue ouvre la frise, relié à la suite par des
				    pointillés */}
				<div className="relative pb-12 pl-10 md:hidden">
					<span
						aria-hidden="true"
						className="absolute top-8 bottom-0 left-3 -translate-x-1/2 border-l-2 border-dashed border-[#253c59]/25 dark:border-white/25"
					/>
					<Dot kind="before" className="absolute top-8 left-3 -translate-1/2" />
					<PrologueCard open={isOpen(PROLOGUE)} onToggle={toggle(PROLOGUE)} />
				</div>
				<ol
					aria-label="Parcours : expériences et formations"
					className={cn(
						"relative flex flex-col gap-6 py-2 pl-10",
						// Hauteur réservée pour la carte la plus haute une fois dépliée :
						// la frise ne bouge pas verticalement quand une carte se déplie
						"md:min-h-[27rem]",
						// Ordre chronologique, de gauche à droite (desktop) et de haut en bas
						"md:w-max md:flex-row md:items-start md:gap-0 md:px-[8vw] md:py-0 md:will-change-transform md:[translate:calc((100vw-100%)*var(--scroll-progress,0))_0]",
						"motion-reduce:md:[translate:none]",
					)}
				>
					{/* Mobile : trait vertical qui suit la lecture */}
					<span
						ref={follow}
						aria-hidden="true"
						className="absolute top-0 bottom-0 left-3 w-px bg-[#253c59]/15 md:hidden dark:bg-white/15"
					>
						<span className="absolute inset-0 origin-top scale-y-[var(--scroll-progress,1)] bg-linear-to-b from-[#e3a13f] to-[#e4b962]" />
					</span>
					{/* Desktop : trait horizontal, plein à la fin de la course. Il
					    commence après le prologue (8vw de marge + une étape) et se
					    remplit depuis le milieu de l'écran. */}
					<span
						aria-hidden="true"
						className="absolute top-4 right-0 left-[calc(8vw+24rem)] hidden h-px bg-[#253c59]/15 md:block dark:bg-white/15"
					>
						<span className="absolute inset-y-0 left-0 w-[calc(42vw-24rem+var(--scroll-progress,0)*(100%-42vw+24rem))] max-w-full bg-linear-to-r from-[#e4b962] to-[#e3a13f]" />
					</span>

					{/* Desktop : le prologue ouvre la frise, sur un trait en pointillés */}
					<li
						className={cn(
							"relative hidden md:flex md:shrink-0 md:flex-col md:gap-5 md:pr-6",
							ITEM_WIDTH,
						)}
					>
						<span
							aria-hidden="true"
							className="absolute top-4 right-0 -left-[8vw] -translate-y-px border-t-2 border-dashed border-[#253c59]/25 dark:border-white/25"
						/>
						<Dot kind="before" className="relative" />
						<PrologueCard open={isOpen(PROLOGUE)} />
					</li>
					{CHRONO_STEPS.map((step, index) => (
						<li
							key={`${step.place}-${step.period}`}
							className={cn(
								"relative md:flex md:shrink-0 md:flex-col md:gap-5 md:pr-6",
								ITEM_WIDTH,
							)}
						>
							<Dot
								kind={step.kind}
								className="absolute top-8 -left-7 -translate-1/2 md:static md:translate-0"
							/>
							<StepCard
								step={step}
								open={isOpen(index + 1)}
								current={desktop && active === index + 1}
								onToggle={toggle(index + 1)}
							/>
						</li>
					))}
				</ol>
			</div>
		</div>
	);
}
