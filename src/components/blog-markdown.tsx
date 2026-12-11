import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Children, isValidElement, type ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugify } from "#/lib/blog";
import { BlogVisual } from "./blog-visuals";

// Corps d'un article de blog : Markdown rendu avec la typographie du site
// (titres Fraunces, puces jaunes, encadrés à liseré jaune). Les liens
// internes (« /tarifs ») passent par le routeur. Le style global
// `a { color }` est hors layer : la couleur des liens est portée par un span.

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

const components: Components = {
	// Bloc ```visual : visuel ou mini-démo (voir blog-visuals.tsx)
	pre: ({ children }) => {
		const code = Children.only(children);
		if (
			isValidElement<{ className?: string; children?: ReactNode }>(code) &&
			code.props.className === "language-visual"
		)
			return <BlogVisual name={textOf(code.props.children).trim()} />;
		return <pre>{children}</pre>;
	},
	h2: ({ children }) => (
		<h2
			id={slugify(textOf(children))}
			className={`display-title mt-16 scroll-mt-28 text-3xl leading-tight font-bold tracking-tight text-balance after:mt-4 after:block after:h-1 after:w-12 after:rounded-full after:bg-[#f2b45a] md:text-4xl ${INK}`}
		>
			{children}
		</h2>
	),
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
	blockquote: ({ children }) => (
		<blockquote
			className={`mt-10 rounded-r-2xl border-l-[6px] border-[#f2b45a] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(37,60,89,0.35)] md:p-8 dark:bg-[#253c59] [&>p]:mt-0 [&>p]:text-xl [&>p]:font-semibold [&>p]:text-[#253c59] dark:[&>p]:text-[#f7ebd3]`}
		>
			{children}
		</blockquote>
	),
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
