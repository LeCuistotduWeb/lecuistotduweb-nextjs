import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";
import { trackEvent } from "#/lib/analytics";
import { BLOG_POSTS, type BlogPost, formatDate, postPath } from "#/lib/blog";
import {
	Reveal,
	useStartScrollAnimations,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { ContactButtons } from "./contact-actions";
import {
	Bar,
	FlyerCta,
	INK,
	INK_SOFT,
	KICKER,
	pad2,
	SectionHeading,
	StackedTitle,
} from "./flyer";
import { LocalFooter, SiteHeader } from "./site-chrome";

// Accueil du blog : accroche avec pile de fiches (les derniers articles en
// éventail), article à la une sur carte bleu nuit, puis la liste des autres
// articles en lignes numérotées, comme les métiers de l'accueil.

const WIDTH = "max-w-7xl";

function Meta({ post, onDark = false }: { post: BlogPost; onDark?: boolean }) {
	return (
		<span
			className={cn(
				"flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold",
				onDark ? "text-[#f7ebd3]/70" : INK_SOFT,
			)}
		>
			<time dateTime={post.date}>{formatDate(post.date)}</time>
			<span aria-hidden="true">·</span>
			<span className="inline-flex items-center gap-1.5">
				<Clock
					aria-hidden="true"
					className={cn(
						"size-4",
						onDark ? "text-[#f2b45a]" : "text-[#c98a2e] dark:text-[#f2b45a]",
					)}
				/>
				{post.readingTime} min
			</span>
		</span>
	);
}

/** Pile de fiches en éventail : les trois derniers articles (décoratif) */
const FAN = [
	"-rotate-6 -translate-x-6 translate-y-6",
	"rotate-2 translate-x-4",
	"rotate-[9deg] translate-x-14 -translate-y-6",
];

function PostFan() {
	const posts = BLOG_POSTS.slice(0, 3).reverse();
	return (
		<div
			aria-hidden="true"
			className="relative mx-auto grid aspect-[5/4] w-full max-w-[30rem] place-items-center select-none"
		>
			{posts.map((post, index) => {
				const front = index === posts.length - 1;
				return (
					<div
						key={post.slug}
						className={cn(
							"col-start-1 row-start-1 flex w-[78%] flex-col gap-3 rounded-2xl p-6 ring-1 ring-[#253c59]/10",
							FAN[index + 3 - posts.length],
							front
								? "animate-[hero-float_6s_ease-in-out_infinite] bg-[#1b314a] shadow-[8px_10px_0_#f2b45a] motion-reduce:animate-none dark:bg-[#132438]"
								: "bg-white shadow-[6px_8px_0_#253c59] dark:bg-[#253c59] dark:shadow-[6px_8px_0_#0d1a29]",
						)}
					>
						{front ? (
							<>
								<span
									className={cn(KICKER, "text-[#f2b45a] dark:text-[#f2b45a]")}
								>
									{post.category}
								</span>
								<span className="display-title text-xl leading-snug font-bold text-[#f7ebd3]">
									{post.title}
								</span>
							</>
						) : (
							// Fiches de l'arrière-plan : sans texte, qui serait coupé
							<>
								<span className="h-2 w-1/3 rounded-full bg-[#f2b45a]/60" />
								<span className="h-3 w-4/5 rounded-full bg-[#253c59]/25 dark:bg-[#f7ebd3]/30" />
							</>
						)}
						<span className="flex flex-col gap-1.5 pt-1">
							{[92, 78, 54].map((width) => (
								<span
									key={width}
									className={cn(
										"h-1.5 rounded-full",
										front
											? "bg-[#f7ebd3]/20"
											: "bg-[#253c59]/12 dark:bg-[#f7ebd3]/20",
									)}
									style={{ width: `${width}%` }}
								/>
							))}
						</span>
					</div>
				);
			})}
		</div>
	);
}

/** Article à la une : grande carte bleu nuit */
function FeaturedPost({ post }: { post: BlogPost }) {
	return (
		<Reveal variant="rise">
			<Link
				to={postPath(post.slug)}
				onClick={() =>
					trackEvent("click_blog_post", { to: post.slug, from: "featured" })
				}
				className="group relative isolate flex flex-col gap-6 overflow-hidden rounded-3xl bg-[#1b314a] p-8 shadow-[8px_10px_0_#f2b45a] md:p-12 dark:bg-[#132438]"
			>
				<span
					aria-hidden="true"
					className="absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-[#253c59] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
				/>
				<span
					aria-hidden="true"
					className="absolute top-10 right-12 -z-10 size-9 rounded-full border-[3px] border-[#f2b45a]"
				/>
				<span className="flex flex-wrap items-center gap-3">
					<span className="rounded-full bg-[#f2b45a] px-3 py-1 text-xs font-bold tracking-widest text-[#1b314a] uppercase">
						À la une
					</span>
					<span className={cn(KICKER, "text-[#f2b45a] dark:text-[#f2b45a]")}>
						{post.category}
					</span>
				</span>
				<span className="display-title max-w-3xl text-3xl leading-[1.1] font-bold text-balance text-[#f7ebd3] md:text-5xl">
					{post.title}
				</span>
				<span className="max-w-2xl text-lg leading-relaxed font-medium text-[#f7ebd3]/80">
					{post.description}
				</span>
				<span className="flex flex-wrap items-center justify-between gap-6 border-t border-[#f7ebd3]/15 pt-6">
					<Meta post={post} onDark />
					<span className="inline-flex items-center gap-3 font-semibold">
						<span className="text-[#f7ebd3] underline decoration-[#f2b45a] decoration-2 underline-offset-4">
							Lire l'article
						</span>
						<span className="flex size-11 items-center justify-center rounded-full bg-[#f2b45a] transition-transform duration-300 group-hover:translate-x-1">
							<ArrowRight
								aria-hidden="true"
								className="size-5 text-[#1b314a]"
							/>
						</span>
					</span>
				</span>
			</Link>
		</Reveal>
	);
}

/** Liste d'articles en lignes numérotées (accueil du blog, « À lire aussi ») */
export function PostRows({
	posts,
	from,
	offset = 0,
}: {
	posts: BlogPost[];
	from: string;
	/** Décalage de la numérotation (l'article à la une est le 01) */
	offset?: number;
}) {
	return (
		<ul className="flex flex-col border-b border-[#253c59]/15 dark:border-[#f7ebd3]/15">
			{posts.map((post, index) => (
				<Reveal as="li" key={post.slug} variant="rise" delay={index * 120}>
					<Link
						to={postPath(post.slug)}
						onClick={() =>
							trackEvent("click_blog_post", { to: post.slug, from })
						}
						className="group/row grid grid-cols-[1fr_auto] items-center gap-6 border-t border-[#253c59]/15 py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#253c59] md:grid-cols-[6rem_1fr_auto] md:gap-10 md:py-10 dark:border-[#f7ebd3]/15 dark:focus-visible:outline-[#f7ebd3]"
					>
						<span
							aria-hidden="true"
							className="display-title hidden text-6xl font-bold text-transparent tabular-nums transition-colors duration-300 [-webkit-text-stroke:1.5px_#e3a13f] group-hover/row:text-[#f2b45a] md:block"
						>
							{pad2(index + 1 + offset)}
						</span>
						<span className="flex flex-col gap-2.5 transition-transform duration-300 group-hover/row:translate-x-1">
							<span className={KICKER}>{post.category}</span>
							<span
								className={`display-title text-2xl leading-snug font-bold text-balance transition-colors group-hover/row:text-[#8c5a12] md:text-3xl dark:group-hover/row:text-[#f2b45a] ${INK}`}
							>
								{post.title}
							</span>
							<span
								className={`max-w-2xl text-base leading-relaxed font-medium ${INK_SOFT}`}
							>
								{post.description}
							</span>
							<Meta post={post} />
						</span>
						<span
							aria-hidden="true"
							className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-[#253c59]/20 transition-colors duration-300 group-hover/row:border-[#253c59] group-hover/row:bg-[#253c59] md:size-12 dark:border-[#f7ebd3]/25 dark:group-hover/row:border-[#f2b45a] dark:group-hover/row:bg-[#f2b45a]"
						>
							<ArrowRight className="size-4 -rotate-45 text-[#253c59] transition-[rotate,color] duration-300 group-hover/row:rotate-0 group-hover/row:text-[#f2b45a] dark:text-[#f7ebd3] dark:group-hover/row:text-[#1b314a]" />
						</span>
					</Link>
				</Reveal>
			))}
		</ul>
	);
}

export function BlogIndexPage() {
	useStartScrollAnimations(true);
	const [featured, ...others] = BLOG_POSTS;

	return (
		<div className="flex min-h-dvh flex-col">
			<SiteHeader className={WIDTH} />

			<main className={`mx-auto flex w-full ${WIDTH} flex-1 flex-col px-4`}>
				<div className="grid items-center gap-12 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
					<header className="flex flex-col gap-6 py-6 md:py-10">
						<Reveal
							instant
							as="p"
							variant="fade"
							className="inline-flex w-fit items-center rounded-full bg-[#1b314a] px-3.5 py-1.5 text-sm font-semibold text-[#f7ebd3]"
						>
							Le blog
						</Reveal>
						<h1 className="flex flex-col gap-4">
							<Reveal
								instant
								as="span"
								variant="fade"
								delay={100}
								className="text-sm font-bold tracking-widest text-[#8c5a12] uppercase md:text-base dark:text-[#f2b45a]"
							>
								Conseils web pour les TPE et les commerces
							</Reveal>
							<StackedTitle
								as="span"
								instant
								lines={["Des conseils concrets,", "sans jargon."]}
								delay={200}
								className="max-w-3xl text-[2.5rem] leading-[1.02] sm:text-5xl lg:text-6xl"
							/>
						</h1>
						<Bar className="-mt-2" />
						<Reveal
							instant
							as="p"
							delay={450}
							className={`max-w-2xl text-lg leading-relaxed font-medium ${INK_SOFT}`}
						>
							Prix d'un site, fiche Google, application sur mesure : je réponds
							ici aux questions que me posent les commerçants, les artisans et
							les TPE de Vernon et d'ailleurs.
						</Reveal>
					</header>
					<Reveal instant variant="scale" delay={300} className="px-6 pb-6">
						<PostFan />
					</Reveal>
				</div>

				{featured && (
					<section aria-label="Article à la une" className="pt-6 md:pt-10">
						<FeaturedPost post={featured} />
					</section>
				)}

				{others.length > 0 && (
					<section
						aria-labelledby="all-posts-title"
						className="flex flex-col gap-10 pt-20 md:pt-28"
					>
						<SectionHeading
							id="all-posts-title"
							kicker="Articles"
							title={["Tous les articles"]}
						/>
						<PostRows posts={others} from="/blog" offset={1} />
					</section>
				)}

				<FlyerCta
					id="blog-cta-title"
					title={["Une question", "sur votre projet ?"]}
					text="Posez-la-moi directement lors d'un premier échange de 30 minutes, gratuit et sans engagement. Rencontrons-nous à Vernon ou à Paris, ou échangeons en visioconférence."
					className="mb-4"
				>
					<ContactButtons source="/blog" />
				</FlyerCta>
			</main>

			<LocalFooter className={WIDTH} />
		</div>
	);
}
