import {
	Reveal,
	RevealWords,
	useParallax,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import {
	getView,
	PARCOURS,
	PARCOURS_CONTENT,
	type ParcoursId,
} from "#/lib/views";

// En-tête de chapitre : libellé, accroche (mots révélés un à un) et contexte,
// qui flotte légèrement au scroll.
export function ViewIntro({
	view,
	className,
}: {
	view: ParcoursId;
	className?: string;
}) {
	const { headline, text } = PARCOURS_CONTENT[view];
	const parallax = useParallax<HTMLDivElement>(0.08);

	return (
		<div ref={parallax} className={cn("flex flex-col gap-3 px-1", className)}>
			<Reveal
				as="p"
				variant="fade"
				className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]"
			>
				<span className="tabular-nums text-[#c98a2e] dark:text-[#f2b45a]">
					{String(PARCOURS.indexOf(view) + 1).padStart(2, "0")}
				</span>
				<span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
				{getView(view).label}
			</Reveal>
			<RevealWords
				as="h2"
				id={`${view}-title`}
				text={headline}
				delay={100}
				className="display-title max-w-3xl text-4xl md:text-6xl font-bold leading-[1.05] tracking-tight text-[#253c59] dark:text-[#f7ebd3] text-balance"
			/>
			<Reveal
				aria-hidden="true"
				variant="fade"
				delay={300}
				className="h-1.5 w-16 rounded-full bg-[#f2b45a] md:w-20"
			/>
			<Reveal
				as="p"
				variant="rise"
				delay={450}
				className="max-w-2xl text-base md:text-lg font-medium leading-relaxed text-[#253c59]/80 dark:text-[#f7ebd3]/75"
			>
				{text()}
			</Reveal>
		</div>
	);
}
