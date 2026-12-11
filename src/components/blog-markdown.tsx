import { Link } from "@tanstack/react-router";
import {
	AlertTriangle,
	ArrowUpRight,
	Blocks,
	Building2,
	CalendarCheck,
	Camera,
	Check,
	Code2,
	Globe,
	Info,
	Lightbulb,
	type LucideIcon,
	Search,
	Sheet,
	Star,
	Store,
	User,
	Wrench,
	X,
} from "lucide-react";
import {
	Children,
	cloneElement,
	isValidElement,
	type ReactElement,
	type ReactNode,
	useId,
	useRef,
	useState,
} from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { parseCards, parseCompare, slugify } from "#/lib/blog";
import { cn } from "#/lib/utils";
import { BlogVisual } from "./blog-visuals";
import { IconDot, SHADOW_CARD } from "./flyer";

// Corps d'un article de blog : Markdown rendu avec la typographie du site
// (titres Fraunces, puces jaunes, encadrés à liseré jaune). Les liens
// internes (« /tarifs ») passent par le routeur. Le style global
// `a { color }` est hors layer : la couleur des liens est portée par un span.
//
// Blocs visuels disponibles dans le Markdown :
// - `## 1. Intertitre` : grand chiffre en contour (articles en liste) ;
// - `> [!TIP]`, `> [!WARNING]`, `> [!IMPORTANT]`, `> [!NOTE]` : encadrés ;
// - ```cards : grille de cartes, « Titre | Texte | picto | Le bon choix si… » ;
// - ```compare : comparatif « gauche | droite », en-têtes en première ligne ;
// - ```visual : mini-démo nommée (voir blog-visuals.tsx).

const INK = "text-[#253c59] dark:text-[#f7ebd3]";
const INK_SOFT = "text-[#253c59]/80 dark:text-[#f7ebd3]/80";
const LINK =
	"text-[#253c59] underline decoration-[#f2b45a] decoration-2 underline-offset-4 transition-colors hover:text-[#8c5a12] dark:text-[#f7ebd3] dark:hover:text-[#f2b45a]";

/** Texte brut des enfants d'un titre, pour son ancre */
function textOf(children: ReactNode): string {
	return Children.toArray(children)
		.map((child) => {
			if (typeof child === "string" || typeof child === "number")
				return String(child);
			if (isValidElement<{ children?: ReactNode }>(child))
				return textOf(child.props.children);
			return "";
		})
		.join("");
}

/** Pictos utilisables dans un bloc ```cards (troisième colonne) */
const CARD_ICONS: Record<string, LucideIcon> = {
	wrench: Wrench,
	user: User,
	building: Building2,
	sheet: Sheet,
	blocks: Blocks,
	code: Code2,
	store: Store,
	globe: Globe,
	calendar: CalendarCheck,
	search: Search,
	star: Star,
	camera: Camera,
};

function CardHead({
	icon,
	index,
	title,
	text,
}: {
	icon?: string;
	index: number;
	title: string;
	text: string;
}) {
	const Icon = (icon && CARD_ICONS[icon]) || undefined;
	return (
		<>
			{Icon ? (
				<IconDot>
					<Icon />
				</IconDot>
			) : (
				<span className="display-title text-3xl font-bold text-transparent [-webkit-text-stroke:1.5px_#e3a13f]">
					{String(index + 1).padStart(2, "0")}
				</span>
			)}
			<span className={`display-title text-xl leading-snug font-bold ${INK}`}>
				{title}
			</span>
			{text && (
				<span className={`text-base leading-relaxed font-medium ${INK_SOFT}`}>
					{text}
				</span>
			)}
		</>
	);
}

/**
 * Cartes avec verdict (« Le bon choix si… ») : en onglets, une seule option
 * affichée à la fois pour gagner de la hauteur. Tous les panneaux restent
 * dans le HTML (lus par Google), les inactifs sont invisibles.
 */
function OptionTabs({ cards }: { cards: ReturnType<typeof parseCards> }) {
	const [active, setActive] = useState(0);
	const base = useId();
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);
	const select = (index: number) => {
		const next = (index + cards.length) % cards.length;
		setActive(next);
		tabs.current[next]?.focus();
	};
	return (
		<div
			className={cn(
				"my-10 grid gap-4 p-3 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:p-4",
				SHADOW_CARD,
			)}
		>
			<div
				role="tablist"
				aria-label="Options"
				aria-orientation="vertical"
				className="flex flex-col gap-2"
			>
				{cards.map(({ title, icon }, index) => {
					const Icon = (icon && CARD_ICONS[icon]) || undefined;
					const selected = index === active;
					return (
						<button
							key={title}
							ref={(element) => {
								tabs.current[index] = element;
							}}
							type="button"
							role="tab"
							id={`${base}-tab-${index}`}
							aria-selected={selected}
							aria-controls={`${base}-panel-${index}`}
							tabIndex={selected ? 0 : -1}
							onClick={() => setActive(index)}
							onKeyDown={(event) => {
								if (event.key === "ArrowDown" || event.key === "ArrowRight")
									select(index + 1);
								if (event.key === "ArrowUp" || event.key === "ArrowLeft")
									select(index - 1);
							}}
							className={cn(
								"flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3a13f]",
								selected
									? "bg-[#253c59] text-[#f7ebd3] dark:bg-[#f2b45a] dark:text-[#1b314a]"
									: "text-[#253c59] hover:bg-[#f7ebd3] dark:text-[#f7ebd3] dark:hover:bg-[#1b314a]",
							)}
						>
							{Icon && (
								<span
									aria-hidden="true"
									className={cn(
										"flex size-8 shrink-0 items-center justify-center rounded-full transition-colors",
										selected
											? "bg-[#f2b45a] text-[#1b314a] dark:bg-[#1b314a] dark:text-[#f2b45a]"
											: "bg-[#253c59] text-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a]",
									)}
								>
									<Icon className="size-4" />
								</span>
							)}
							<span className="leading-snug">{title}</span>
						</button>
					);
				})}
			</div>
			{/* Panneaux empilés dans la même cellule : le bloc garde la hauteur du
			    plus long, rien ne saute quand on change d'onglet */}
			<div className="grid px-2 pb-2 sm:border-l sm:border-[#253c59]/12 sm:py-2 sm:pl-6 dark:sm:border-[#f7ebd3]/12">
				{cards.map(({ title, text, verdict }, index) => (
					<div
						key={title}
						role="tabpanel"
						id={`${base}-panel-${index}`}
						aria-labelledby={`${base}-tab-${index}`}
						aria-hidden={index !== active}
						className={cn(
							"flex flex-col justify-center gap-4 [grid-area:1/1]",
							index !== active && "invisible",
						)}
					>
						<p className={`text-base leading-relaxed font-medium ${INK_SOFT}`}>
							{text}
						</p>
						{verdict && (
							<p className="flex flex-col gap-1.5 rounded-xl bg-[#f7ebd3] p-4 dark:bg-[#1b314a]">
								<span className="text-xs font-bold tracking-widest text-[#8c5a12] uppercase dark:text-[#f2b45a]">
									Le bon choix si
								</span>
								<span
									className={`text-base leading-relaxed font-semibold ${INK}`}
								>
									{verdict}
								</span>
							</p>
						)}
					</div>
				))}
			</div>
		</div>
	);
}

/**
 * Bloc ```cards : grille de cartes, ou onglets s'il y a des verdicts.
 */
function Cards({ source }: { source: string }) {
	const cards = parseCards(source);
	const withVerdicts = cards.some((card) => card.verdict);

	if (withVerdicts) return <OptionTabs cards={cards} />;

	return (
		<ul
			className={cn(
				"my-10 grid gap-5",
				cards.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2",
			)}
		>
			{cards.map(({ title, text, icon }, index) => (
				<li key={title} className={cn("flex flex-col gap-3 p-5", SHADOW_CARD)}>
					<CardHead icon={icon} index={index} title={title} text={text} />
				</li>
			))}
		</ul>
	);
}

function Compare({ source }: { source: string }) {
	const { left, right, rows } = parseCompare(source);
	return (
		<div className="my-10 grid overflow-hidden rounded-3xl md:grid-cols-2">
			<div className="flex flex-col bg-white p-6 md:p-8 dark:bg-[#253c59]/60">
				<p className="pb-3 text-xs font-bold tracking-widest text-[#8c5a12] uppercase dark:text-[#f2b45a]">
					{left}
				</p>
				<ul>
					{rows.map((row, index) => (
						<li
							key={row.left}
							className={cn(
								"flex items-start gap-3 py-3 text-base font-medium leading-relaxed",
								index > 0 &&
									"border-t border-[#253c59]/10 dark:border-[#f7ebd3]/10",
								INK_SOFT,
							)}
						>
							<span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f25353]/12 text-[#d63b3b] dark:text-[#ff9b8f]">
								<X aria-hidden="true" className="size-3.5" />
							</span>
							{row.left}
						</li>
					))}
				</ul>
			</div>
			<div className="flex flex-col bg-[#1b314a] p-6 md:p-8 dark:bg-[#132438]">
				<p className="pb-3 text-xs font-bold tracking-widest text-[#f2b45a] uppercase">
					{right}
				</p>
				<ul>
					{rows.map((row, index) => (
						<li
							key={row.right}
							className={cn(
								"flex items-start gap-3 py-3 text-base font-semibold leading-relaxed text-[#f7ebd3]",
								index > 0 && "border-t border-[#f7ebd3]/12",
							)}
						>
							<span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#f2b45a] text-[#1b314a]">
								<Check aria-hidden="true" className="size-3.5" />
							</span>
							{row.right}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

/** Encadrés `> [!TIP]`… : picto, libellé et couleur de liseré */
const ALERTS: Record<
	string,
	{ label: string; icon: LucideIcon; tone: string; iconTone: string }
> = {
	TIP: {
		label: "Bon à savoir",
		icon: Lightbulb,
		tone: "border-[#f2b45a] bg-[#f2b45a]/12 dark:bg-[#f2b45a]/10",
		iconTone: "bg-[#f2b45a] text-[#1b314a]",
	},
	NOTE: {
		label: "À noter",
		icon: Info,
		tone: "border-[#253c59] bg-[#253c59]/6 dark:border-[#f7ebd3]/60 dark:bg-[#f7ebd3]/8",
		iconTone:
			"bg-[#253c59] text-[#f2b45a] dark:bg-[#f7ebd3] dark:text-[#1b314a]",
	},
	IMPORTANT: {
		label: "À retenir",
		icon: Star,
		tone: "border-[#253c59] bg-[#253c59]/6 dark:border-[#f2b45a] dark:bg-[#f2b45a]/10",
		iconTone:
			"bg-[#253c59] text-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a]",
	},
	WARNING: {
		label: "Attention",
		icon: AlertTriangle,
		tone: "border-[#f25353] bg-[#f25353]/8 dark:bg-[#f25353]/12",
		iconTone: "bg-[#f25353] text-white",
	},
};

/** Repère `[!TIP]` en tête de citation : renvoie le type et le contenu nettoyé */
function readAlert(children: ReactNode) {
	const items = Children.toArray(children);
	const index = items.findIndex(isValidElement);
	const first = items[index] as ReactElement<{ children?: ReactNode }>;
	if (!first) return null;
	const [head, ...rest] = Children.toArray(first.props.children);
	const match = typeof head === "string" && head.match(/^\[!(\w+)\]\s*/);
	if (!match || !ALERTS[match[1]]) return null;
	const cleaned = cloneElement(first, {}, head.slice(match[0].length), ...rest);
	items[index] = cleaned;
	return { type: match[1], content: items };
}

const components: Components = {
	// Blocs de code « visual », « cards » et « compare » (voir plus haut)
	pre: ({ children }) => {
		const code = Children.only(children);
		if (!isValidElement<{ className?: string; children?: ReactNode }>(code))
			return <pre>{children}</pre>;
		const source = textOf(code.props.children).trim();
		switch (code.props.className) {
			case "language-visual":
				return <BlogVisual name={source} />;
			case "language-cards":
				return <Cards source={source} />;
			case "language-compare":
				return <Compare source={source} />;
			default:
				return <pre>{children}</pre>;
		}
	},
	h2: ({ children }) => {
		const text = textOf(children);
		const numbered = text.match(/^(\d+)\.\s+(.+)$/);
		return (
			<h2
				id={slugify(text)}
				className={`display-title mt-16 scroll-mt-28 text-3xl leading-tight font-bold tracking-tight text-balance after:mt-4 after:block after:h-1 after:w-12 after:rounded-full after:bg-[#f2b45a] md:text-4xl ${INK}`}
			>
				{numbered ? (
					<span className="flex items-baseline gap-4">
						<span
							aria-hidden="true"
							className="shrink-0 text-5xl text-transparent tabular-nums [-webkit-text-stroke:1.5px_#e3a13f] md:text-6xl"
						>
							{numbered[1].padStart(2, "0")}
						</span>
						<span>
							<span className="sr-only">{numbered[1]}. </span>
							{numbered[2]}
						</span>
					</span>
				) : (
					children
				)}
			</h2>
		);
	},
	h3: ({ children }) => (
		<h3
			className={`display-title mt-10 text-2xl leading-snug font-bold ${INK}`}
		>
			{children}
		</h3>
	),
	p: ({ children }) => (
		<p className={`mt-6 text-lg leading-relaxed font-medium ${INK_SOFT}`}>
			{children}
		</p>
	),
	strong: ({ children }) => (
		<strong className={`font-bold ${INK}`}>{children}</strong>
	),
	ul: ({ children }) => (
		<ul
			className={`mt-6 flex flex-col gap-3 text-lg leading-relaxed font-medium ${INK_SOFT} [&>li]:relative [&>li]:pl-8 [&>li]:before:absolute [&>li]:before:top-[0.6em] [&>li]:before:left-1.5 [&>li]:before:size-2.5 [&>li]:before:rounded-full [&>li]:before:bg-[#f2b45a]`}
		>
			{children}
		</ul>
	),
	ol: ({ children }) => (
		<ol
			className={`mt-6 flex flex-col gap-3 text-lg leading-relaxed font-medium ${INK_SOFT} [counter-reset:step] [&>li]:relative [&>li]:pl-11 [&>li]:[counter-increment:step] [&>li]:before:absolute [&>li]:before:top-0.5 [&>li]:before:left-0 [&>li]:before:flex [&>li]:before:size-7 [&>li]:before:items-center [&>li]:before:justify-center [&>li]:before:rounded-full [&>li]:before:bg-[#253c59] [&>li]:before:text-sm [&>li]:before:font-bold [&>li]:before:text-[#f2b45a] [&>li]:before:content-[counter(step)] dark:[&>li]:before:bg-[#f2b45a] dark:[&>li]:before:text-[#1b314a]`}
		>
			{children}
		</ol>
	),
	blockquote: ({ children }) => {
		const alert = readAlert(children);
		if (alert) {
			const { label, icon: Icon, tone, iconTone } = ALERTS[alert.type];
			return (
				<aside
					className={cn(
						"mt-8 flex gap-4 rounded-r-2xl border-l-[6px] p-5 md:p-6 [&_p]:mt-0 [&_p]:text-base",
						tone,
					)}
				>
					<span
						aria-hidden="true"
						className={cn(
							"flex size-9 shrink-0 items-center justify-center rounded-full",
							iconTone,
						)}
					>
						<Icon className="size-4.5" />
					</span>
					<div className="flex flex-col gap-1.5">
						<p
							className={`text-sm! font-bold tracking-widest uppercase ${INK}`}
						>
							{label}
						</p>
						{alert.content}
					</div>
				</aside>
			);
		}
		return (
			<blockquote
				className={`mt-10 rounded-r-2xl border-l-[6px] border-[#f2b45a] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(37,60,89,0.35)] md:p-8 dark:bg-[#253c59] [&>p]:mt-0 [&>p]:text-xl [&>p]:font-semibold [&>p]:text-[#253c59] dark:[&>p]:text-[#f7ebd3]`}
			>
				{children}
			</blockquote>
		);
	},
	a: ({ href = "", children }) =>
		href.startsWith("/") ? (
			<Link
				to={href.split("#")[0]}
				hash={href.split("#")[1]}
				className="font-semibold"
			>
				<span className={LINK}>{children}</span>
			</Link>
		) : (
			<a
				href={href}
				target="_blank"
				rel="noopener noreferrer"
				className="inline-flex items-baseline gap-0.5 font-semibold"
			>
				<span className={LINK}>{children}</span>
				<ArrowUpRight
					aria-hidden="true"
					className="size-3.5 self-center text-[#c98a2e] dark:text-[#f2b45a]"
				/>
			</a>
		),
	table: ({ children }) => (
		<div className="mt-8 overflow-x-auto rounded-2xl bg-white dark:bg-[#253c59]">
			<table className={`w-full text-left text-base ${INK_SOFT}`}>
				{children}
			</table>
		</div>
	),
	th: ({ children }) => (
		<th className={`border-b-2 border-[#f2b45a] px-4 py-3 font-bold ${INK}`}>
			{children}
		</th>
	),
	td: ({ children }) => (
		<td className="border-t border-[#253c59]/10 px-4 py-3 dark:border-[#f7ebd3]/10">
			{children}
		</td>
	),
	hr: () => (
		<hr className="my-12 border-t-2 border-[#253c59]/12 dark:border-[#f7ebd3]/12" />
	),
};

export function BlogMarkdown({ children }: { children: string }) {
	return (
		<Markdown remarkPlugins={[remarkGfm]} components={components}>
			{children}
		</Markdown>
	);
}
