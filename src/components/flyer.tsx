import type { ReactNode } from "react";
import { Reveal, RevealWords } from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";

// Briques du style « flyer » communes à l'accueil et aux pages autonomes :
// sur-titre numéroté, titre empilé bleu nuit / ocre, trait jaune, carte
// d'appel blanche à liseré jaune et pastilles décoratives.

export const INK = "text-[#253c59] dark:text-[#f7ebd3]";
export const INK_SOFT = "text-[#253c59]/80 dark:text-[#f7ebd3]/80";
export const OCHRE = "text-[#a86d1a] dark:text-[#f2b45a]";
export const KICKER =
	"text-xs font-bold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]";

export const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * Coupe une accroche en deux lignes (bleu nuit puis ocre) après la première
 * virgule ou le premier point : « Votre développeur web, / à deux pas. ».
 */
export function splitTitle(text: string): [string, string?] {
	const match = text.match(/^(.+?[,.])\s+(.+)$/);
	return match ? [match[1], match[2]] : [text];
}

/** « 01 —— Mes valeurs » */
export function Kicker({
	number,
	children,
	instant,
	className,
}: {
	number?: string;
	children: ReactNode;
	instant?: boolean;
	className?: string;
}) {
	return (
		<Reveal
			as="p"
			variant="fade"
			instant={instant}
			className={cn("flex items-center gap-2", KICKER, className)}
		>
			{number && (
				<>
					<span className="tabular-nums text-[#c98a2e] dark:text-[#f2b45a]">
						{number}
					</span>
					<span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
				</>
			)}
			{children}
		</Reveal>
	);
}

/** Trait jaune sous les titres */
export function Bar({ className }: { className?: string }) {
	return (
		<Reveal
			aria-hidden="true"
			variant="fade"
			delay={300}
			className={cn("h-1.5 w-16 rounded-full bg-[#f2b45a] md:w-20", className)}
		/>
	);
}

/** Titre empilé : première ligne bleu nuit, seconde (facultative) en ocre */
export function StackedTitle({
	as: Tag = "h2",
	id,
	lines,
	instant,
	delay = 100,
	className,
}: {
	as?: "h1" | "h2" | "span";
	id?: string;
	lines: [string, string?];
	instant?: boolean;
	delay?: number;
	className?: string;
}) {
	const [first, second] = lines;
	return (
		<Tag
			id={id}
			className={cn(
				"display-title flex flex-col font-bold leading-[1.05] tracking-tight text-balance",
				className,
			)}
		>
			<RevealWords
				as="span"
				instant={instant}
				text={first}
				delay={delay}
				className={INK}
			/>
			{second && (
				<RevealWords
					as="span"
					instant={instant}
					text={second}
					delay={delay + 200}
					className={OCHRE}
				/>
			)}
		</Tag>
	);
}

/** En-tête de section : sur-titre numéroté, titre empilé, trait, chapô */
export function SectionHeading({
	number,
	kicker,
	title,
	id,
	intro,
	className,
}: {
	number?: string;
	kicker?: string;
	title: string | [string, string?];
	id?: string;
	intro?: ReactNode;
	className?: string;
}) {
	return (
		<div data-reveal-group="" className={cn("flex flex-col gap-3", className)}>
			{kicker && <Kicker number={number}>{kicker}</Kicker>}
			<StackedTitle
				id={id}
				lines={typeof title === "string" ? [title] : title}
				className="max-w-3xl text-4xl md:text-5xl"
			/>
			<Bar />
			{intro && (
				<Reveal
					as="p"
					variant="rise"
					delay={350}
					className={cn(
						"mt-2 max-w-2xl text-lg font-medium leading-relaxed",
						INK_SOFT,
					)}
				>
					{intro}
				</Reveal>
			)}
		</div>
	);
}

/** Pastilles et anneaux jaunes semés autour d'un bloc */
export function Confetti({ className }: { className?: string }) {
	return (
		<div
			aria-hidden="true"
			className={cn("pointer-events-none absolute inset-0 -z-10", className)}
		>
			<span className="absolute top-[8%] right-[6%] size-10 rounded-full border-[3px] border-[#f2b45a]/70" />
			<span className="absolute top-[22%] right-[14%] size-3 rounded-full bg-[#f2b45a]/80" />
			<span className="absolute bottom-[10%] left-[2%] size-6 rounded-full border-2 border-[#253c59]/25 dark:border-[#f7ebd3]/30" />
		</div>
	);
}

/** Carte d'appel finale : blanche, liseré jaune, titre empilé */
export function FlyerCta({
	id,
	title,
	text,
	children,
	className,
}: {
	id: string;
	title: [string, string?];
	text: ReactNode;
	children: ReactNode;
	className?: string;
}) {
	return (
		<Reveal variant="scale" className={cn("mt-20 md:mt-28", className)}>
			<section
				aria-labelledby={id}
				className="relative isolate overflow-hidden rounded-3xl border-[#f2b45a] bg-white max-md:border-t-[6px] md:border-l-[6px] p-8 shadow-[0_10px_30px_-18px_rgba(37,60,89,0.35)] md:p-14 dark:bg-[#253c59]"
			>
				<span
					aria-hidden="true"
					className="absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-[#f7ebd3] dark:bg-[#1b314a]"
				/>
				<span
					aria-hidden="true"
					className="absolute top-8 right-10 size-9 rounded-full border-[3px] border-[#f2b45a]"
				/>
				<span
					aria-hidden="true"
					className="absolute right-28 bottom-12 size-3 rounded-full bg-[#f2b45a]"
				/>
				<div className="flex flex-col gap-6">
					<h2
						id={id}
						className="display-title flex flex-col text-4xl font-bold leading-[1.05] text-balance md:text-6xl"
					>
						<span className={INK}>{title[0]}</span>
						{title[1] && <span className={OCHRE}>{title[1]}</span>}
					</h2>
					<p
						className={cn(
							"max-w-2xl text-lg font-medium leading-relaxed",
							INK_SOFT,
						)}
					>
						{text}
					</p>
					{children}
				</div>
			</section>
		</Reveal>
	);
}

/** Pastille ronde bleu nuit (jaune en sombre) qui porte un picto */
export function IconDot({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"flex size-10 shrink-0 items-center justify-center rounded-full bg-[#253c59] text-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a] [&_svg]:size-5",
				className,
			)}
		>
			{children}
		</span>
	);
}

/** Carte blanche à ombre portée franche bleu nuit (passions, points clés) */
export const SHADOW_CARD =
	"rounded-2xl bg-white shadow-[6px_8px_0_#253c59] dark:bg-[#253c59] dark:shadow-[6px_8px_0_#132438]";
