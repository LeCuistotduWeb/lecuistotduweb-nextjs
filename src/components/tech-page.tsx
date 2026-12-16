import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useState } from "react";
import { WORKS, type Work } from "#/data/works";
import { trackEvent } from "#/lib/analytics";
import { JOB_TOPIC } from "#/lib/contact";
import { useStartScrollAnimations } from "#/lib/scroll-animations/react";
import { ContactDialog } from "./contact-dialog";
import { RenfortCard } from "./equipes";
import {
	Bar,
	FlyerCta,
	INK_SOFT,
	Kicker,
	SectionHeading,
	StackedTitle,
} from "./flyer";
import { ProjectDetailsDialog } from "./project-details-dialog";
import { WorkCard } from "./realisations-page";
import { LocalFooter, SiteHeader } from "./site-chrome";
import { StackBand } from "./stack-band";

// Page des équipes tech et des ESN (CDI, CDD, freelance ou régie), tenue à
// l'écart de l'accueil, qui s'adresse aux entreprises clientes : l'offre de
// renfort, la stack, les projets en entreprise et le CV.

const PATH = "/developpeur-react-node";
const WIDTH = "max-w-7xl";

const CONTRACTS = ["CDI", "CDD", "Freelance", "Régie via ESN"];

const COMPANY_WORKS = WORKS.filter((work) => work.kind === "entreprise");

function HeroActions({ source }: { source: string }) {
	const [contactOpen, setContactOpen] = useState(false);
	return (
		<div className="flex flex-wrap gap-3">
			<button
				type="button"
				aria-haspopup="dialog"
				onClick={() => {
					setContactOpen(true);
					trackEvent("open_contact_dialog", { source });
				}}
				className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f2b45a] px-5 py-2.5 font-semibold whitespace-nowrap shadow-lg shadow-[#e3a13f]/30 transition-colors hover:bg-[#e9a440]"
			>
				<MessageCircle aria-hidden="true" className="size-4 text-[#1b314a]" />
				<span className="text-[#1b314a]">Planifier un échange</span>
			</button>
			<ContactDialog
				open={contactOpen}
				onOpenChange={setContactOpen}
				source={source}
				topic={JOB_TOPIC}
			/>
			<Link
				to="/cv"
				onClick={() => trackEvent("click_cv", { from: PATH })}
				className="group inline-flex items-center gap-2 rounded-full border border-[#253c59]/25 bg-[#faf5ec]/60 px-5 py-2.5 font-semibold whitespace-nowrap transition-colors hover:bg-[#253c59]/5 dark:border-white/25 dark:bg-transparent dark:hover:bg-white/10"
			>
				<span className="text-[#253c59] dark:text-white">Voir mon CV</span>
				<ArrowUpRight
					aria-hidden="true"
					className="size-4 text-[#253c59] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-white"
				/>
			</Link>
		</div>
	);
}

export function TechPage() {
	useStartScrollAnimations(true);
	const [details, setDetails] = useState<Work | null>(null);

	function openDetails(work: Work) {
		setDetails(work);
		trackEvent("open_project_details", { project: work.label, page: PATH });
	}

	return (
		<div className="flex min-h-dvh flex-col">
			<SiteHeader className={WIDTH} stickyContact={false} />

			<main
				className={`mx-auto flex w-full ${WIDTH} flex-1 flex-col gap-20 px-4 pb-24 md:gap-28`}
			>
				<header className="grid gap-8 pt-10 md:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
					<div className="flex flex-col gap-4">
						<Kicker instant>Équipes tech · ESN</Kicker>
						<StackedTitle
							as="h1"
							instant
							lines={["Développeur fullstack,", "React / Node.js."]}
							className="text-[2.6rem] leading-[1.02] sm:text-5xl md:text-6xl lg:text-7xl"
						/>
						<Bar />
					</div>
					<div className="flex flex-col gap-6">
						<p
							className={`text-lg font-medium leading-relaxed md:text-xl ${INK_SOFT}`}
						>
							Développeur web depuis 2017, de la startup au grand groupe. Je
							rejoins votre équipe pour faire avancer votre produit, sur site à
							Paris ou Rouen, ou à distance.
						</p>
						<ul
							aria-label="Contrats possibles"
							className="flex flex-wrap gap-2"
						>
							{CONTRACTS.map((contract) => (
								<li
									key={contract}
									className="rounded-full bg-[#1b314a] px-4 py-1.5 text-sm font-semibold text-[#f2b45a]"
								>
									{contract}
								</li>
							))}
						</ul>
						<HeroActions source={`${PATH}-hero`} />
					</div>
				</header>

				<RenfortCard />

				<StackBand />

				<section
					aria-labelledby="tech-projets"
					className="flex flex-col gap-10"
				>
					<SectionHeading
						id="tech-projets"
						kicker="En entreprise"
						title="Des produits à fort trafic."
						intro="Marketplace, sites institutionnels, e-commerce : les projets menés au sein des équipes produit."
					/>
					<ul className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-20 lg:gap-x-16 md:pb-32 md:[&>li:nth-child(even)]:[transform:translateY(8rem)]">
						{COMPANY_WORKS.map((work, position) => (
							<WorkCard
								key={work.label}
								work={work}
								index={position}
								delay={(position % 2) * 120}
								onOpen={() => openDetails(work)}
							/>
						))}
					</ul>
				</section>

				<FlyerCta
					id="tech-cta-title"
					className="mt-0 md:mt-0"
					title={["Un poste ou une mission,", "parlons-en."]}
					text="Un premier échange de 30 minutes pour faire le point sur votre besoin, votre équipe et votre stack."
				>
					<HeroActions source={`${PATH}-cta`} />
				</FlyerCta>
			</main>

			<LocalFooter className="max-w-7xl" />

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
