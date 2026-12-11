import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Clock, ListOrdered } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "#/config";
import { trackEvent } from "#/lib/analytics";
import {
	BLOG_PATH,
	BLOG_POSTS,
	type BlogPost,
	formatDate,
	postPath,
} from "#/lib/blog";
import {
	Reveal,
	useStartScrollAnimations,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { PostRows } from "./blog-index-page";
import { BlogMarkdown } from "./blog-markdown";
import { ContactButtons } from "./contact-actions";
import { Bar, FlyerCta, INK, INK_SOFT, KICKER, SectionHeading } from "./flyer";
import { LocalFooter, SiteHeader } from "./site-chrome";

// Page d'un article : fil d'Ariane, en-tête (catégorie, titre, auteur, date,
// temps de lecture), corps Markdown avec sommaire épinglé à droite (replié
// au-dessus du texte en mobile), page service liée, autres articles et carte
// d'appel. Une barre de progression jaune suit la lecture.

const WIDTH = "max-w-7xl";

/** Barre de progression de lecture, en haut de l'écran */
function ReadingProgress({
	target,
}: {
	target: React.RefObject<HTMLElement | null>;
}) {
	const bar = useRef<HTMLDivElement>(null);
	useEffect(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			const element = target.current;
			if (!element || !bar.current) return;
			const { top, height } = element.getBoundingClientRect();
			const total = height - window.innerHeight;
			const progress = total > 0 ? Math.min(1, Math.max(0, -top / total)) : 1;
			bar.current.style.transform = `scaleX(${progress})`;
		};
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, [target]);
	return (
		<div
			aria-hidden="true"
			ref={bar}
			className="fixed inset-x-0 top-0 z-50 h-1 origin-left scale-x-0 bg-[#f2b45a]"
		/>
	);
}

/** Intertitre lu en ce moment, pour le sommaire */
function useActiveHeading(headings: BlogPost["headings"]) {
	const [active, setActive] = useState<string | undefined>();
	useEffect(() => {
		const elements = headings
			.map(({ id }) => document.getElementById(id))
			.filter((element): element is HTMLElement => element !== null);
		if (!elements.length) return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) setActive(entry.target.id);
				}
			},
			{ rootMargin: "0px 0px -70% 0px" },
		);
		for (const element of elements) observer.observe(element);
		return () => observer.disconnect();
	}, [headings]);
	return active;
}

function TableOfContents({
	post,
	active,
}: {
	post: BlogPost;
	active?: string;
}) {
	return (
		<ol className="flex flex-col border-l-2 border-[#253c59]/12 dark:border-[#f7ebd3]/12">
			{post.headings.map(({ id, text }) => (
				<li key={id}>
					<a
						href={`#${id}`}
						aria-current={active === id ? "location" : undefined}
						className={cn(
							"group -ml-0.5 block border-l-2 py-1.5 pl-4 text-sm leading-snug font-semibold transition-colors",
							active === id
								? "border-[#f2b45a]"
								: "border-transparent hover:border-[#253c59]/30 dark:hover:border-[#f7ebd3]/30",
						)}
					>
						<span
							className={cn(
								"transition-colors",
								active === id
									? "text-[#8c5a12] dark:text-[#f2b45a]"
									: "text-[#253c59]/70 group-hover:text-[#253c59] dark:text-[#f7ebd3]/70 dark:group-hover:text-[#f7ebd3]",
							)}
						>
							{text}
						</span>
					</a>
				</li>
			))}
		</ol>
	);
}

function Breadcrumb({ post }: { post: BlogPost }) {
	const crumb = `font-semibold underline-offset-4 hover:underline ${INK_SOFT}`;
	return (
		<nav aria-label="Fil d'Ariane" className="pt-6 md:pt-10">
			<ol className="flex flex-wrap items-center gap-1.5 text-sm">
				<li>
					<Link to="/" className="group">
						<span className={crumb}>Accueil</span>
					</Link>
				</li>
				<ChevronRight aria-hidden="true" className="size-4 text-[#c98a2e]" />
				<li>
					<Link to={BLOG_PATH} className="group">
						<span className={crumb}>Blog</span>
					</Link>
				</li>
				<ChevronRight aria-hidden="true" className="size-4 text-[#c98a2e]" />
				<li
					aria-current="page"
					className="max-w-[20ch] truncate font-semibold text-[#8c5a12] sm:max-w-none dark:text-[#f2b45a]"
				>
					{post.title}
				</li>
			</ol>
		</nav>
	);
}

function PostHeader({ post }: { post: BlogPost }) {
	return (
		<header className="flex max-w-4xl flex-col gap-6 pt-8 pb-12 md:pt-12 md:pb-16">
			<Reveal
				instant
				as="p"
				variant="fade"
				className="inline-flex w-fit items-center rounded-full bg-[#1b314a] px-3.5 py-1.5 text-sm font-semibold text-[#f7ebd3]"
			>
				{post.category}
			</Reveal>
			<Reveal
				instant
				as="h1"
				variant="rise"
				delay={100}
				className={`display-title text-[2.5rem] leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl ${INK}`}
			>
				{post.title}
			</Reveal>
			<Bar className="-mt-1" />
			<Reveal
				instant
				as="p"
				delay={250}
				className={`max-w-3xl text-xl leading-relaxed font-medium ${INK_SOFT}`}
			>
				{post.description}
			</Reveal>
			<Reveal
				instant
				delay={350}
				className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold"
			>
				<Link to="/a-propos" className="group flex items-center gap-2.5">
					<img
						src="/lcdw-avatar-300.webp"
						alt=""
						width={40}
						height={40}
						className="size-10 rounded-full bg-[#e6d3ae] ring-2 ring-[#e3a13f]/25"
					/>
					<span className="flex flex-col leading-tight">
						<span className={`underline-offset-4 group-hover:underline ${INK}`}>
							{siteConfig.name}
						</span>
						<span className="text-xs font-medium text-[#253c59]/65 dark:text-[#f7ebd3]/65">
							Développeur web à {siteConfig.local.city}
						</span>
					</span>
				</Link>
				<span
					aria-hidden="true"
					className="h-8 w-px bg-[#253c59]/15 dark:bg-[#f7ebd3]/15"
				/>
				<span className={INK_SOFT}>
					<time dateTime={post.date}>{formatDate(post.date)}</time>
					{post.updated && (
						<>
							{" "}
							· mis à jour le{" "}
							<time dateTime={post.updated}>{formatDate(post.updated)}</time>
						</>
					)}
				</span>
				<span className={`inline-flex items-center gap-1.5 ${INK_SOFT}`}>
					<Clock
						aria-hidden="true"
						className="size-4 text-[#c98a2e] dark:text-[#f2b45a]"
					/>
					{post.readingTime} min de lecture
				</span>
			</Reveal>
		</header>
	);
}

/** Page service liée, en fin d'article */
function ServiceCard({ post }: { post: BlogPost }) {
	if (!post.service) return null;
	const { to, label } = post.service;
	return (
		<Reveal className="mt-14">
			<Link
				to={to}
				onClick={() =>
					trackEvent("click_related_service", { to, from: postPath(post.slug) })
				}
				className="group relative isolate flex items-center justify-between gap-6 overflow-hidden rounded-2xl bg-[#1b314a] p-6 shadow-[6px_8px_0_#f2b45a] md:p-8 dark:bg-[#132438]"
			>
				<span
					aria-hidden="true"
					className="absolute -top-12 -right-12 -z-10 size-40 rounded-full bg-[#253c59]"
				/>
				<span className="flex flex-col gap-2">
					<span className={cn(KICKER, "text-[#f2b45a] dark:text-[#f2b45a]")}>
						Pour aller plus loin
					</span>
					<span className="display-title text-2xl leading-snug font-bold text-[#f7ebd3] md:text-3xl">
						{label}
					</span>
				</span>
				<span
					aria-hidden="true"
					className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#f2b45a] transition-transform duration-300 group-hover:translate-x-1"
				>
					<ArrowRight className="size-5 text-[#1b314a]" />
				</span>
			</Link>
		</Reveal>
	);
}

export function BlogPostPage({ post }: { post: BlogPost }) {
	useStartScrollAnimations(true);
	const article = useRef<HTMLElement>(null);
	const active = useActiveHeading(post.headings);
	const others = BLOG_POSTS.filter((other) => other.slug !== post.slug);

	return (
		<div className="flex min-h-dvh flex-col">
			<ReadingProgress target={article} />
			<SiteHeader className={WIDTH} />

			<main className={`mx-auto flex w-full ${WIDTH} flex-1 flex-col px-4`}>
				<Breadcrumb post={post} />
				<PostHeader post={post} />

				<div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] xl:grid-cols-[minmax(0,1fr)_18rem] xl:gap-24">
					<article ref={article} className="max-w-[46rem] min-w-0">
						{post.headings.length > 1 && (
							<details
								className={`group mb-4 rounded-2xl bg-white p-5 lg:hidden dark:bg-[#253c59] ${INK}`}
							>
								<summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
									<span className="inline-flex items-center gap-2">
										<ListOrdered
											aria-hidden="true"
											className="size-5 text-[#c98a2e] dark:text-[#f2b45a]"
										/>
										Sommaire
									</span>
									<ChevronRight
										aria-hidden="true"
										className="size-5 transition-transform group-open:rotate-90"
									/>
								</summary>
								<div className="mt-4">
									<TableOfContents post={post} active={active} />
								</div>
							</details>
						)}
						<div className="[&>*:first-child]:mt-0 [&>p:first-child]:text-xl [&>p:first-child]:text-[#253c59] dark:[&>p:first-child]:text-[#f7ebd3]">
							<BlogMarkdown>{post.body}</BlogMarkdown>
						</div>
						<ServiceCard post={post} />
					</article>

					<aside aria-label="Sommaire" className="hidden lg:block">
						<div className="sticky top-28 flex flex-col gap-10">
							{post.headings.length > 1 && (
								<div className="flex flex-col gap-4">
									<p className={KICKER}>Sommaire</p>
									<TableOfContents post={post} active={active} />
								</div>
							)}
							<div className="flex flex-col gap-4 rounded-2xl border-l-[6px] border-[#f2b45a] bg-white p-5 dark:bg-[#253c59]">
								<p
									className={`display-title text-xl leading-snug font-bold ${INK}`}
								>
									Un projet en tête ?
								</p>
								<p
									className={`text-sm leading-relaxed font-medium ${INK_SOFT}`}
								>
									Le premier échange de 30 minutes est gratuit, sans engagement.
								</p>
								<Link
									to="/"
									hash="contact"
									onClick={() =>
										trackEvent("click_blog_contact", {
											from: postPath(post.slug),
										})
									}
									className="group inline-flex w-fit items-center gap-1.5 text-sm font-semibold"
								>
									<span className="text-[#8c5a12] underline-offset-4 group-hover:underline dark:text-[#f2b45a]">
										Me contacter
									</span>
									<ArrowRight
										aria-hidden="true"
										className="size-4 text-[#8c5a12] transition-transform group-hover:translate-x-0.5 dark:text-[#f2b45a]"
									/>
								</Link>
							</div>
						</div>
					</aside>
				</div>

				{others.length > 0 && (
					<section
						aria-labelledby="more-posts-title"
						className="flex flex-col gap-10 pt-24 md:pt-32"
					>
						<SectionHeading
							id="more-posts-title"
							kicker="Blog"
							title={["À lire aussi"]}
						/>
						<PostRows posts={others.slice(0, 3)} from={postPath(post.slug)} />
					</section>
				)}

				<FlyerCta
					id="post-cta-title"
					title={["Parlons de", "votre projet."]}
					text="Un premier échange de 30 minutes, gratuit et sans engagement. Rencontrons-nous à Vernon ou à Paris, ou échangeons en visioconférence."
					className="mb-4"
				>
					<ContactButtons source={postPath(post.slug)} />
				</FlyerCta>
			</main>

			<LocalFooter className={WIDTH} />
		</div>
	);
}
