import type { ReactNode } from "react";
import { Reveal } from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import type { ParcoursId } from "#/lib/views";
import { AboutTeaser } from "./about-teaser";
import { CustomOffer, MaintenanceOffer, MetierTiles } from "./commerces";
import { ContactCard } from "./contact-card";
import { HomeHero } from "./home-hero";
import { ProcessCard, SecondaryOffer } from "./offers";
import { ProjectsStory } from "./projects-story";
import { LocalFooter } from "./site-chrome";
import { StackBand } from "./stack-band";
import { ViewIntro } from "./view-intro";

const FULL = "col-span-1 sm:col-span-2 md:col-span-4";

// grid-flow-row-dense : à 2 colonnes, comble les trous laissés par une carte
// d'1 colonne suivie d'une carte plus large.
// Les grilles de cartes restent à largeur de lecture ; seuls les chapitres en
// récit au scroll (`wide`) occupent toute la largeur de l'écran.
const READABLE = "mx-auto w-full max-w-7xl";

function Grid({ children, wide }: { children: ReactNode; wide?: boolean }) {
	return (
		<div
			className={cn(
				"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 sm:grid-flow-row-dense",
				!wide && READABLE,
			)}
		>
			{children}
		</div>
	);
}

// Emplacement de grille révélé au scroll ; la carte qu'il contient prend
// toute sa hauteur.
function Item({
	className,
	delay,
	children,
}: {
	className: string;
	delay?: number;
	children: ReactNode;
}) {
	return (
		<Reveal delay={delay} className={cn("*:h-full", className)}>
			{children}
		</Reveal>
	);
}

function Chapter({
	id,
	className,
	wide,
	children,
}: {
	id: ParcoursId;
	className?: string;
	wide?: boolean;
	children: ReactNode;
}) {
	return (
		<section
			id={id}
			aria-labelledby={`${id}-title`}
			className={cn(
				"scroll-mt-4 sm:scroll-mt-20 flex flex-col gap-8 md:gap-12 pt-28 md:pt-44",
				className,
			)}
		>
			<ViewIntro view={id} className={wide ? undefined : READABLE} />
			<Grid wide={wide}>{children}</Grid>
		</section>
	);
}

export function Chapters() {
	return (
		<>
			<section
				id="accueil"
				aria-label="Présentation"
				className="scroll-mt-4 sm:scroll-mt-20"
			>
				<HomeHero />
			</section>

			<Chapter id="offre">
				<Item className={FULL}>
					<MetierTiles />
				</Item>
				<Item className="col-span-1 pt-8 sm:col-span-2 md:pt-12" delay={120}>
					<CustomOffer />
				</Item>
				<Item className="col-span-1 sm:col-span-2 md:pt-12" delay={240}>
					<MaintenanceOffer />
				</Item>
				{/* Provisoire : l'offre de renfort rejoint le parcours Équipes tech */}
				<Item className={cn(FULL, "pt-8")} delay={120}>
					<SecondaryOffer index={0} />
				</Item>
				<Item className={FULL} delay={120}>
					<ProcessCard />
				</Item>
			</Chapter>

			<Chapter id="projets" wide>
				{/* Pas de Reveal autour : l'écran épinglé (sticky) doit rester libre */}
				<ProjectsStory />
			</Chapter>

			<Chapter id="profil">
				<Item className={FULL}>
					<AboutTeaser />
				</Item>
				<StackBand />
			</Chapter>

			<Chapter id="contact" className="min-h-svh justify-center pb-16">
				<Item className={FULL}>
					<ContactCard />
				</Item>
			</Chapter>

			{/* Pied de page : nom, ville, contact (cohérence NAP) et zones
			    d'intervention (maillage vers les pages locales) */}
			<LocalFooter className="mt-24 max-w-7xl px-1 pb-4 sm:pb-4 md:px-1 lg:px-1" />
		</>
	);
}
