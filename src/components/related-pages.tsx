import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { trackEvent } from "#/lib/analytics";
import { getRelatedLinks, type ServiceLink } from "#/lib/navigation";
import { Reveal } from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { IconDot, KICKER, SectionHeading, SHADOW_CARD } from "./flyer";

// Maillage interne en bas des pages locales, avec les briques du style flyer
// (sur-titre numéroté, titre empilé, cartes à ombre franche) : une page
// métier renvoie aux deux autres métiers et aux zones, une page de zone aux
// métiers et aux deux autres zones.

function RelatedLink({
	link,
	from,
	delay,
}: {
	link: ServiceLink;
	from: string;
	delay: number;
}) {
	const Icon = link.icon;
	return (
		<Reveal as="li" variant="rise" delay={delay}>
			<Link
				to={link.to}
				onClick={() => trackEvent("click_related_page", { from, to: link.to })}
				className={cn(
					"group flex h-full items-center gap-4 p-5 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#253c59] dark:focus-visible:outline-[#f7ebd3]",
					SHADOW_CARD,
				)}
			>
				<IconDot>
					<Icon />
				</IconDot>
				<span className="flex min-w-0 flex-1 flex-col gap-1">
					<span className="text-lg leading-snug font-semibold text-[#253c59] dark:text-[#f7ebd3]">
						{link.label}
					</span>
					<span className="text-sm font-medium leading-relaxed text-[#253c59]/75 dark:text-[#f7ebd3]/75">
						{link.text}
					</span>
				</span>
				<span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#253c59]/25 transition-[background-color,border-color,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-[#f2b45a] group-hover:bg-[#f2b45a] dark:border-[#f7ebd3]/30">
					<ArrowUpRight
						aria-hidden="true"
						className="size-4 text-[#253c59] transition-colors group-hover:text-[#1b314a] dark:text-[#f7ebd3]"
					/>
				</span>
			</Link>
		</Reveal>
	);
}

export function RelatedPages({
	path,
	number = "04",
}: {
	path: string;
	/** Numéro du sur-titre, à la suite des sections de la page */
	number?: string;
}) {
	const { kind, metiers, zones } = getRelatedLinks(path);
	const groups =
		kind === "metier"
			? [
					{ id: "metiers", label: "Autres métiers", items: metiers },
					{ id: "zones", label: "Près de chez vous", items: zones },
				]
			: [
					{ id: "metiers", label: "Par métier", items: metiers },
					{ id: "zones", label: "Autres zones", items: zones },
				];

	return (
		<section
			aria-labelledby="related-title"
			className="flex flex-col gap-10 pt-20 md:gap-12 md:pt-28"
		>
			<SectionHeading
				id="related-title"
				number={number}
				kicker="Aller plus loin"
				title={
					kind === "metier"
						? ["Vous êtes aussi…", "dans un autre métier ?"]
						: ["Votre métier,", "votre ville."]
				}
				intro={
					kind === "metier"
						? "Le même soin pour chaque activité, à Vernon, à Évreux et partout dans l'Eure."
						: "Un site adapté à votre activité, où que vous soyez dans l'Eure."
				}
			/>
			<div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
				{groups.map((group) => (
					<nav key={group.id} aria-labelledby={`related-${group.id}`}>
						<p id={`related-${group.id}`} className={cn("pb-4", KICKER)}>
							{group.label}
						</p>
						<ul className="grid gap-5">
							{group.items.map((link, index) => (
								<RelatedLink
									key={link.to}
									link={link}
									from={path}
									delay={index * 100}
								/>
							))}
						</ul>
					</nav>
				))}
			</div>
		</section>
	);
}
