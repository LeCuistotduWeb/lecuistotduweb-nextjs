import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
	WORK_AUDIENCES,
	WORK_KINDS,
	FEATURED_WORKS as WORKS,
	type Work,
} from "#/data/works";
import { trackEvent } from "#/lib/analytics";
import {
	RevealWords,
	useActiveStep,
	useParallax,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { ProjectDetailsDialog } from "./project-details-dialog";

// Chapitre Projets en récit au scroll : un écran d'ordinateur reste épinglé à
// droite et affiche le projet lu à gauche. Tout le texte est dans le HTML
// serveur. En mobile, chaque projet a son image et les projets s'empilent au
// scroll : chacun vient glisser par-dessus le précédent.
// Seuls les projets mis en avant y figurent ; la liste complète est sur
// /realisations.

const TEXT = "text-[#4a6a8a] dark:text-[#a1adbc]";
const STRONG = "text-[#253c59] dark:text-white";
const pad = (n: number) => String(n).padStart(2, "0");
// Mobile : hauteur où les projets empilés collent (sous la barre de navigation)
const STACK_TOP = 80;
// Mobile : décalage entre projets empilés, pour voir dépasser le haut des
// précédents (effet de pile)
const STACK_PEEK = 14;

function Laptop({
	active,
	mounted,
	onOpen,
}: {
	active: number;
	mounted: Set<number>;
	onOpen: () => void;
}) {
	return (
		<div className="relative w-full select-none">
			<div
				aria-hidden="true"
				className="absolute -inset-10 -z-10 rounded-[4rem] bg-[#e3a13f]/15 blur-3xl"
			/>
			{/* L'écran ouvre la popup du projet affiché */}
			<button
				type="button"
				onClick={onOpen}
				aria-label={`Voir le projet ${WORKS[active].label}`}
				className="group/screen relative block aspect-video w-full cursor-pointer overflow-hidden rounded-t-2xl border-[10px] border-b-[14px] border-[#253c59] bg-[#1c2a3a] shadow-2xl shadow-[#253c59]/30 outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#e3a13f] dark:border-[#0d1520]"
			>
				{WORKS.map((work, i) =>
					mounted.has(i) ? (
						<img
							key={work.src}
							src={work.src}
							srcSet={work.srcSet}
							sizes="(min-width: 1536px) 900px, 60vw"
							alt=""
							decoding="async"
							className={cn(
								"absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-700 ease-out",
								i === active
									? "scale-100 opacity-100 group-hover/screen:scale-[1.02]"
									: "scale-[1.04] opacity-0",
							)}
						/>
					) : null,
				)}
				<span
					aria-hidden="true"
					className="absolute inset-0 flex items-center justify-center bg-[#253c59]/0 transition-colors duration-500 group-hover/screen:bg-[#253c59]/35 group-focus-visible/screen:bg-[#253c59]/35"
				>
					<span className="inline-flex translate-y-2 items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-[#253c59] opacity-0 shadow-lg transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/screen:translate-y-0 group-hover/screen:opacity-100 group-focus-visible/screen:translate-y-0 group-focus-visible/screen:opacity-100">
						<Maximize2 className="size-4" />
						Voir le projet
					</span>
				</span>
			</button>
			<div
				aria-hidden="true"
				className="relative -mx-[6%] h-4 rounded-b-2xl bg-[linear-gradient(#c9d3de,#93a3b5)] shadow-xl dark:bg-[linear-gradient(#3a4c60,#1c2a3a)]"
			>
				<div className="absolute top-0 left-1/2 h-1.5 w-1/6 -translate-x-1/2 rounded-b-lg bg-[#253c59]/25" />
			</div>
		</div>
	);
}

/** Lien vers la page de toutes les réalisations, sous le carrousel. */
function AllProjectsButton({ className }: { className?: string }) {
	return (
		<Link
			to="/realisations"
			onClick={() => trackEvent("click_all_projects")}
			className={cn(
				"group inline-flex w-fit shrink-0 items-center gap-3 text-sm font-semibold",
				className,
			)}
		>
			<span
				className={`underline-offset-4 decoration-[#e3a13f] group-hover:underline ${STRONG}`}
			>
				Voir toutes les réalisations
			</span>
			<span className="flex size-10 items-center justify-center rounded-full border border-[#253c59]/25 transition-[background-color,border-color,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-[#e3a13f] group-hover:bg-[#e3a13f] dark:border-white/25">
				<ArrowUpRight
					aria-hidden="true"
					className="size-4 text-[#253c59] transition-colors group-hover:text-white dark:text-white"
				/>
			</span>
		</Link>
	);
}

function ProjectButtons({
	work,
	onDetails,
}: {
	work: Work;
	onDetails: () => void;
}) {
	return (
		// Mobile : masqués, « Voir le projet » est sur l'image et le lien du
		// site est dans la popup
		<div className="flex flex-wrap gap-3 max-md:hidden">
			<button
				type="button"
				onClick={onDetails}
				className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#253c59] px-5 py-2.5 font-semibold text-white transition-colors hover:bg-[#1c2d44] dark:bg-white dark:text-[#253c59] dark:hover:bg-[#e8eef5]"
			>
				<Maximize2 aria-hidden="true" className="size-4" />
				Voir le projet
				<span className="sr-only"> {work.label}</span>
			</button>
			{work.details.url && (
				<a
					href={work.details.url}
					target="_blank"
					rel="noopener noreferrer"
					onClick={() =>
						trackEvent("click_project_site", { project: work.label })
					}
					className="group inline-flex items-center gap-1.5 rounded-full border border-[#253c59]/25 px-5 py-2.5 font-semibold transition-colors hover:bg-[#253c59]/5 dark:border-white/25 dark:hover:bg-white/10"
				>
					<span className={STRONG}>Voir le site</span>
					<ArrowUpRight aria-hidden="true" className={`size-4 ${STRONG}`} />
				</a>
			)}
		</div>
	);
}

export function ProjectsStory() {
	const { active, register } = useActiveStep(WORKS.length);
	// Projets du récit, pour y faire défiler depuis les points
	const items = useRef<(HTMLElement | null)[]>([]);
	const current = Math.max(active, 0);
	const parallax = useParallax<HTMLDivElement>(0.04);
	const [details, setDetails] = useState<Work | null>(null);
	// Images montées au fil du récit (projet lu + suivant) : pas de
	// téléchargement de toutes les captures au chargement de l'accueil.
	const [mounted, setMounted] = useState(() => new Set([0, 1]));

	// Mobile : chaque projet colle en haut de l'écran pendant que le suivant
	// glisse par-dessus. Un projet plus haut que l'écran colle seulement une
	// fois son bas visible (top négatif), pour qu'aucun bouton ne reste caché.
	useEffect(() => {
		const mobile = window.matchMedia("(max-width: 767px)");
		const place = () => {
			items.current.forEach((el, index) => {
				if (!el) return;
				const top = STACK_TOP + index * STACK_PEEK;
				el.style.top = mobile.matches
					? `${Math.min(top, window.innerHeight - el.offsetHeight - 16)}px`
					: "";
			});
		};
		place();
		const observer = new ResizeObserver(place);
		for (const el of items.current) if (el) observer.observe(el);
		window.addEventListener("resize", place);
		mobile.addEventListener("change", place);
		return () => {
			observer.disconnect();
			window.removeEventListener("resize", place);
			mobile.removeEventListener("change", place);
		};
	}, []);

	useEffect(() => {
		setMounted((prev) => {
			const next = Math.min(current + 1, WORKS.length - 1);
			if (prev.has(current) && prev.has(next)) return prev;
			return new Set(prev).add(current).add(next);
		});
		if (active >= 0) {
			trackEvent("view_project", {
				project: WORKS[active].label,
				method: "scroll",
			});
		}
	}, [active, current]);

	function openDetails(work: Work) {
		setDetails(work);
		trackEvent("open_project_details", { project: work.label });
	}

	return (
		<div className="col-span-full grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-x-12 lg:gap-x-20">
			<div className="flex min-w-0 flex-col">
				<ol className="flex flex-col">
					{WORKS.map((work, index) => (
						<li
							key={work.label}
							ref={(el) => {
								register(index)(el);
								items.current[index] = el;
							}}
							className={cn(
								"flex flex-col justify-center gap-4 py-10 transition-opacity duration-500 md:min-h-[85svh] md:py-0",
								// Mobile : feuillets empilés (top calculé, voir l'effet plus haut)
								"max-md:sticky max-md:-mx-4 max-md:rounded-3xl max-md:bg-[var(--bg-base)] max-md:px-4 max-md:py-8 max-md:not-first:shadow-[0_-18px_36px_-22px_rgba(37,60,89,0.55)] max-md:dark:not-first:shadow-[0_-18px_36px_-18px_rgba(0,0,0,0.6)]",
								current === index ? "md:opacity-100" : "md:opacity-30",
							)}
						>
							<p
								className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold ${TEXT}`}
							>
								{work.audience && (
									<span className="rounded-full bg-[#253c59] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a]">
										{WORK_AUDIENCES[work.audience]}
									</span>
								)}
								<span>
									<span className="text-[#8c5a12] dark:text-[#f2b45a]">
										{WORK_KINDS[work.kind]}
									</span>
									{work.details.period && (
										<span className="tabular-nums">
											{" "}
											· {work.details.period}
										</span>
									)}
								</span>
							</p>
							<RevealWords
								as="h3"
								text={work.label}
								className={`display-title text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl ${STRONG}`}
							/>
							<p
								className={`max-w-xl text-lg font-medium leading-relaxed md:text-xl ${TEXT}`}
							>
								{work.description}
							</p>
							{work.details.stack && (
								<ul className="hidden flex-wrap gap-2 md:flex">
									{work.details.stack.map((tech) => (
										<li
											key={tech}
											className="rounded-full border border-[#d2c4a4] px-3 py-1 text-xs font-semibold text-[#4a6a8a] dark:border-[#253c59] dark:text-[#a1adbc]"
										>
											{tech}
										</li>
									))}
								</ul>
							)}
							{/* Mobile : image par projet, qui ouvre la popup ; le bouton
							    « Voir le projet » est posé dessus */}
							<button
								type="button"
								onClick={() => openDetails(work)}
								className="relative block cursor-pointer overflow-hidden rounded-xl border border-[#d2c4a4] md:hidden dark:border-[#253c59]"
							>
								<img
									src={work.src}
									srcSet={work.srcSet}
									sizes="100vw"
									alt=""
									loading="lazy"
									decoding="async"
									width={640}
									height={360}
									className="aspect-video w-full object-cover"
								/>
								<span className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-[#253c59] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#253c59]/30 dark:bg-white dark:text-[#253c59]">
									<Maximize2 aria-hidden="true" className="size-4" />
									Voir le projet
									<span className="sr-only"> {work.label}</span>
								</span>
							</button>
							<ProjectButtons work={work} onDetails={() => openDetails(work)} />
						</li>
					))}
				</ol>
			</div>

			<div className="hidden md:block">
				<div className="sticky top-0 flex h-svh flex-col items-center justify-center gap-8">
					<div ref={parallax} className="w-full">
						<Laptop
							active={current}
							mounted={mounted}
							onOpen={() => openDetails(WORKS[current])}
						/>
					</div>
					{/* Barre du carrousel, alignée sur l'écran : points et compteur à
					    gauche, lien vers toutes les réalisations à droite */}
					<div className="flex w-full items-center justify-between gap-6">
						<div className="flex min-w-0 items-center gap-4">
							{/* Points : suivent le projet lu au scroll */}
							<div className="-ml-1.5 flex shrink-0 items-center">
								{WORKS.map((work, index) => (
									<button
										key={work.label}
										type="button"
										aria-label={`Projet ${index + 1} : ${work.label}`}
										aria-current={index === current ? "true" : undefined}
										onClick={() =>
											items.current[index]?.scrollIntoView({
												behavior: window.matchMedia(
													"(prefers-reduced-motion: reduce)",
												).matches
													? "instant"
													: "smooth",
												block: "center",
											})
										}
										className="group/dot cursor-pointer p-1.5"
									>
										<span
											className={cn(
												"block h-2 rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
												index === current
													? "w-8 bg-[#e3a13f]"
													: "w-2 bg-[#253c59]/25 group-hover/dot:bg-[#253c59]/50 dark:bg-white/25 dark:group-hover/dot:bg-white/50",
											)}
										/>
									</button>
								))}
							</div>
							<p
								className={`truncate text-sm font-semibold tabular-nums ${TEXT}`}
							>
								<span className="text-[#e3a13f]">{pad(current + 1)}</span> /{" "}
								{pad(WORKS.length)} · {WORKS[current].label}
							</p>
						</div>
						<AllProjectsButton />
					</div>
				</div>
			</div>

			{/* Mobile : pas de carrousel épinglé, le lien suit le dernier projet */}
			<AllProjectsButton className="mb-10 text-base md:hidden" />

			{details && (
				<ProjectDetailsDialog
					work={details}
					open={details !== null}
					onOpenChange={(open) => {
						if (!open) setDetails(null);
					}}
				/>
			)}
		</div>
	);
}
