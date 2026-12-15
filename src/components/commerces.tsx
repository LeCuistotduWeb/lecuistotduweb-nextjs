import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	FileSpreadsheet,
	LifeBuoy,
	type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { EXCEL_APP } from "#/data/excel-app";
import { getLocalPage } from "#/data/local-pages";
import { trackEvent } from "#/lib/analytics";
import { requestContactTopic } from "#/lib/contact";
import { METIER_LINKS, type ServiceLink } from "#/lib/navigation";
import { Reveal } from "#/lib/scroll-animations/react";
import { IconDot } from "./flyer";
import { PhoneMockup } from "./local-showcase";

// Parcours « Commerces et entreprises » de l'accueil : sites par métier avec un
// aperçu du site type, puis projet sur mesure et maintenance. Aucun prix ici :
// ils restent sur /tarifs.

const PATH = "commerces";

// Le style global `a { color }` n'est pas dans un layer : la couleur du texte
// des liens est portée par un <span> interne.

function SubHeading({ id, children }: { id: string; children: ReactNode }) {
	return (
		<div className="flex flex-col gap-3">
			<h3
				id={id}
				className="display-title text-2xl font-bold leading-tight text-[#253c59] md:text-3xl dark:text-[#f7ebd3]"
			>
				{children}
			</h3>
			<span aria-hidden="true" className="h-1 w-12 rounded-full bg-[#f2b45a]" />
		</div>
	);
}

function MetierTile({ link }: { link: ServiceLink }) {
	const Icon = link.icon;
	const { showcase } = getLocalPage(link.to);
	if (showcase === "map") return null;
	return (
		<Link
			to={link.to}
			onClick={() =>
				trackEvent("click_home_service", { to: link.to, path: PATH })
			}
			className="group/tile flex h-full flex-col overflow-hidden rounded-2xl border border-[#253c59]/8 bg-white shadow-[0_10px_30px_-18px_rgba(37,60,89,0.35)] transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(37,60,89,0.5)] dark:border-[#f7ebd3]/8 dark:bg-[#253c59]"
		>
			{/* Aperçu du site type : le haut du téléphone dépasse du cadre */}
			<div className="relative h-64 overflow-hidden bg-[#f2b45a]/20 pt-8 dark:bg-[#1b314a]">
				<span
					aria-hidden="true"
					className="absolute -top-10 -right-10 size-32 rounded-full border-[3px] border-[#f2b45a]/50"
				/>
				<PhoneMockup
					screens={[showcase]}
					active={showcase}
					className="w-52 transition-transform duration-500 group-hover/tile:-translate-y-3"
				/>
				<span
					aria-hidden="true"
					className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-white to-transparent dark:from-[#253c59]"
				/>
			</div>
			<div className="flex flex-1 flex-col gap-2 p-6">
				<span className="flex items-center gap-3">
					<IconDot className="size-9 [&_svg]:size-4">
						<Icon />
					</IconDot>
					<span className="display-title text-xl font-bold text-[#253c59] dark:text-[#f7ebd3]">
						{link.label}
					</span>
				</span>
				<span className="text-sm font-medium leading-relaxed text-[#253c59]/75 dark:text-[#f7ebd3]/75">
					{link.text}
				</span>
				<span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold">
					<span className="text-[#8c5a12] dark:text-[#f2b45a]">
						Voir un exemple
					</span>
					<ArrowRight
						aria-hidden="true"
						className="size-4 text-[#8c5a12] transition-transform group-hover/tile:translate-x-0.5 dark:text-[#f2b45a]"
					/>
				</span>
			</div>
		</Link>
	);
}

/** Sites par métier, avec l'aperçu du site type, et lien vers les tarifs */
export function MetierTiles() {
	return (
		<section
			aria-labelledby="commerces-metiers"
			className="flex flex-col gap-8"
		>
			<div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
				<SubHeading id="commerces-metiers">
					Un site pensé pour votre métier
				</SubHeading>
				<Link
					to="/tarifs"
					onClick={() =>
						trackEvent("click_pricing", { from: "home", path: PATH })
					}
					className="group/link inline-flex w-fit items-center gap-1.5 font-semibold"
				>
					<span className="text-[#8c5a12] underline decoration-[#f2b45a] decoration-2 underline-offset-4 dark:text-[#f2b45a]">
						Voir les tarifs
					</span>
					<ArrowRight
						aria-hidden="true"
						className="size-4 text-[#8c5a12] transition-transform group-hover/link:translate-x-0.5 dark:text-[#f2b45a]"
					/>
				</Link>
			</div>
			<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
				{METIER_LINKS.map((link, index) => (
					<Reveal
						as="li"
						key={link.to}
						variant="rise"
						delay={index * 120}
						className="*:h-full"
					>
						<MetierTile link={link} />
					</Reveal>
				))}
			</ul>
		</section>
	);
}

function SmallOffer({
	icon: Icon,
	title,
	text,
	children,
}: {
	icon: LucideIcon;
	title: string;
	text: string;
	children: ReactNode;
}) {
	return (
		<article className="flex h-full flex-col gap-4 rounded-2xl border border-[#253c59]/8 bg-white p-6 shadow-[0_10px_30px_-18px_rgba(37,60,89,0.35)] max-md:border-t-[6px] max-md:border-t-[#f2b45a] md:border-l-[6px] md:border-l-[#f2b45a] md:p-8 dark:border-[#f7ebd3]/8 dark:bg-[#253c59] dark:max-md:border-t-[#f2b45a] dark:md:border-l-[#f2b45a]">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<span className="flex items-center gap-3">
					<IconDot>
						<Icon />
					</IconDot>
					<h4 className="display-title text-xl font-bold text-[#253c59] md:text-2xl dark:text-[#f7ebd3]">
						{title}
					</h4>
				</span>
			</div>
			<p className="font-medium leading-relaxed text-[#253c59]/80 dark:text-[#f7ebd3]/75">
				{text}
			</p>
			<div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
				{children}
			</div>
		</article>
	);
}

const LINK_TEXT = "text-[#8c5a12] dark:text-[#f2b45a]";
const LINK_ARROW =
	"size-4 text-[#8c5a12] transition-transform group-hover/link:translate-x-0.5 dark:text-[#f2b45a]";
const SOFT_LINK =
	"text-[#4a6a8a] underline-offset-4 group-hover/link:text-[#253c59] group-hover/link:underline dark:text-[#a1adbc] dark:group-hover/link:text-white";

function ContactLink({ topic }: { topic: string }) {
	return (
		<Link
			to="/"
			hash="contact"
			resetScroll={false}
			hashScrollIntoView={false}
			onClick={() => {
				trackEvent("click_offer_contact", { offer: topic, path: PATH });
				requestContactTopic(topic);
			}}
			className="group/link inline-flex w-fit items-center gap-1.5 text-sm font-semibold"
		>
			<span className={LINK_TEXT}>En parler</span>
			<ArrowRight aria-hidden="true" className={LINK_ARROW} />
		</Link>
	);
}

/** Projet sur mesure (dont l'application à partir d'un fichier Excel) */
export function CustomOffer() {
	return (
		<SmallOffer
			icon={FileSpreadsheet}
			title="Projet sur mesure"
			text="Un outil de gestion, une réservation ou un devis en ligne, ou votre fichier Excel transformé en application, pensés pour votre façon de travailler."
		>
			<Link
				to={EXCEL_APP.path}
				onClick={() =>
					trackEvent("click_home_service", { to: EXCEL_APP.path, path: PATH })
				}
				className="group/link inline-flex w-fit items-center gap-1.5 text-sm font-semibold"
			>
				<span className={LINK_TEXT}>Excel en application</span>
				<ArrowRight aria-hidden="true" className={LINK_ARROW} />
			</Link>
			<ContactLink topic="Projet sur mesure" />
		</SmallOffer>
	);
}

/** Maintenance du site, au mois */
export function MaintenanceOffer() {
	return (
		<SmallOffer
			icon={LifeBuoy}
			title="Maintenance"
			text="Hébergement, mises à jour, sauvegardes et une heure de petites modifications chaque mois, sans engagement. Votre site existant aussi, même sous WordPress."
		>
			<ContactLink topic="Maintenance et évolutions" />
			<Link
				to="/tarifs"
				hash="maintenance"
				onClick={() =>
					trackEvent("click_pricing", { from: "home", offer: "Maintenance" })
				}
				className="group/link inline-flex w-fit items-center gap-1.5 text-sm font-semibold"
			>
				<span className={SOFT_LINK}>Voir le détail</span>
			</Link>
		</SmallOffer>
	);
}
