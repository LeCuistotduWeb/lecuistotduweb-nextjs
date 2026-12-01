import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "#/config";
import { trackEvent } from "#/lib/analytics";
import { cn } from "#/lib/utils";
import { BentoCard } from "./bento-card";
import { INK, INK_SOFT, OCHRE } from "./flyer";

// Chapitre À propos de l'accueil : un résumé (photo, quelques lignes, repères)
// qui renvoie vers le haut de la page /a-propos (photo, valeurs, parcours).

const { local } = siteConfig;

const FACTS = [
	{ value: "8 ans", label: "d'expérience" },
	{ value: local.city, label: `${local.department} (27)` },
];

export function AboutTeaser() {
	return (
		<BentoCard
			accent
			className="grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12 md:p-12"
		>
			<div className="relative mx-auto">
				<span
					aria-hidden="true"
					className="absolute -inset-2.5 rounded-full border-[3px] border-[#f2b45a] md:-inset-3"
				/>
				<img
					src="/portrait-gaetan-boyron-400.webp"
					srcSet="/portrait-gaetan-boyron-400.webp 400w, /portrait-gaetan-boyron-800.webp 800w"
					sizes="(min-width: 768px) 240px, 176px"
					alt={`Portrait de ${siteConfig.name}, développeur web freelance à ${local.city}`}
					width={240}
					height={240}
					loading="lazy"
					className="size-44 rounded-full object-cover md:size-60"
				/>
			</div>

			<div className="flex flex-col gap-5">
				<p className="display-title flex flex-col text-3xl font-bold leading-tight md:text-4xl">
					<span className={INK}>{siteConfig.name},</span>
					<span className={OCHRE}>développeur web à {local.city}.</span>
				</p>
				<p
					className={cn(
						"max-w-2xl text-base font-medium leading-relaxed md:text-lg",
						INK_SOFT,
					)}
				>
					Développeur web depuis 2017, j'ai travaillé de la startup au grand
					groupe, et je mets aujourd'hui cette expérience au service des
					entreprises de Vernon et de l'Eure. J'accompagne aussi des équipes à
					Paris ou à distance.
				</p>
				<ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
					{FACTS.map(({ value, label }) => (
						<li
							key={value}
							className="flex flex-col items-center gap-0.5 rounded-2xl bg-[#1b314a] px-2 py-3 text-center sm:items-start sm:px-5 sm:text-left"
						>
							<span className="display-title text-base font-bold text-[#f7ebd3] sm:text-xl">
								{value}
							</span>
							<span className="text-xs font-semibold text-[#f7ebd3]/75">
								{label}
							</span>
						</li>
					))}
				</ul>
				<div className="pt-1">
					<Link
						to="/a-propos"
						onClick={() => trackEvent("click_about", { source: "home" })}
						className="group inline-flex items-center gap-2 rounded-full bg-[#253c59] px-5 py-2.5 text-sm font-semibold shadow-lg shadow-[#253c59]/20 transition-colors hover:bg-[#1c2f47] dark:bg-[#f2b45a] dark:hover:bg-[#e3a13f]"
					>
						<span className="text-white dark:text-[#1b314a]">
							En savoir plus sur moi
						</span>
						<ArrowRight
							aria-hidden="true"
							className="size-4 text-white transition-transform group-hover:translate-x-0.5 dark:text-[#1b314a]"
						/>
					</Link>
				</div>
			</div>
		</BentoCard>
	);
}
