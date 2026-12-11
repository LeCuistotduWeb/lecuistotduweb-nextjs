import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	CalendarDays,
	Check,
	Code2,
	LifeBuoy,
	type LucideIcon,
	MapPin,
} from "lucide-react";
import { EXCEL_APP } from "#/data/excel-app";
import { FEATURED_OFFER, SECONDARY_OFFERS, STEPS } from "#/data/offers";
import { trackEvent } from "#/lib/analytics";
import { bookingUrl, openBooking } from "#/lib/booking";
import { requestContactTopic } from "#/lib/contact";
import { METIER_LINKS, type ServiceLink, ZONE_LINKS } from "#/lib/navigation";
import { Reveal, useScrollProgress } from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { BentoCard } from "./bento-card";
import { IconDot } from "./flyer";
import { Spotlight, trackSpotlight } from "./spotlight";

// Le style global `a { color }` n'est pas dans un layer : la couleur du texte
// des liens est portée par un <span> interne.

const SECONDARY_ICONS: LucideIcon[] = [Code2, LifeBuoy];

function ContactLink({ offer }: { offer: string }) {
	return (
		<Link
			to="/"
			hash="contact"
			resetScroll={false}
			hashScrollIntoView={false}
			onClick={() => {
				trackEvent("click_offer_contact", { offer });
				requestContactTopic(offer);
			}}
			className="group/link inline-flex w-fit items-center gap-1.5 text-sm font-semibold"
		>
			<span className="text-[#8c5a12] dark:text-[#f2b45a]">En parler</span>
			<ArrowRight
				aria-hidden="true"
				className="size-4 text-[#8c5a12] dark:text-[#f2b45a] transition-transform group-hover/link:translate-x-0.5"
			/>
		</Link>
	);
}

export function FeaturedOffer({ className }: { className?: string }) {
	return (
		<section
			aria-labelledby="offer-featured"
			onPointerMove={trackSpotlight}
			className={cn(
				"group relative isolate flex flex-col gap-6 overflow-hidden rounded-2xl bg-[#253c59] dark:bg-[#1b314a] dark:ring-1 dark:ring-[#f2b45a]/30 p-8 md:p-10 shadow-[8px_10px_0_#1b314a] dark:shadow-none",
				className,
			)}
		>
			<Spotlight color="rgba(227, 161, 63, 0.22)" />
			{/* Anneaux décoratifs du flyer */}
			<div
				aria-hidden="true"
				className="absolute -top-20 -right-20 -z-10 size-64 rounded-full bg-[#1b314a] dark:bg-[#253c59]"
			/>
			<span
				aria-hidden="true"
				className="absolute top-8 right-8 -z-10 size-8 rounded-full border-[3px] border-[#f2b45a]"
			/>
			<span
				aria-hidden="true"
				className="absolute top-24 right-20 -z-10 size-2.5 rounded-full bg-[#f2b45a]"
			/>

			<div className="flex flex-col gap-3">
				<span className="display-title text-lg font-bold tabular-nums text-[#f2b45a]">
					01
				</span>
				<h3
					id="offer-featured"
					className="display-title max-w-md text-3xl md:text-4xl font-bold leading-tight text-[#f7ebd3]"
				>
					{FEATURED_OFFER.title}
				</h3>
				<p className="max-w-md text-[#f7ebd3]/80 font-medium leading-relaxed">
					{FEATURED_OFFER.text}
				</p>
				<Link
					to={EXCEL_APP.path}
					onClick={() =>
						trackEvent("click_home_service", { to: EXCEL_APP.path })
					}
					className="group/link inline-flex w-fit items-center gap-1.5 text-sm font-semibold"
				>
					<span className="text-[#f2b45a] underline decoration-[#f2b45a]/40 underline-offset-4 group-hover/link:decoration-[#f2b45a]">
						Votre fichier Excel transformé en application
					</span>
					<ArrowRight
						aria-hidden="true"
						className="size-4 text-[#f2b45a] transition-transform group-hover/link:translate-x-0.5"
					/>
				</Link>
			</div>

			<ul className="flex flex-col gap-3">
				{FEATURED_OFFER.benefits.map((benefit, index) => (
					<Reveal
						as="li"
						key={benefit}
						variant="rise"
						delay={250 + index * 110}
						className="flex gap-3 text-[#f7ebd3]"
					>
						<span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#f2b45a]">
							<Check aria-hidden="true" className="size-3.5 text-[#1b314a]" />
						</span>
						{benefit}
					</Reveal>
				))}
			</ul>

			<div className="mt-auto flex flex-col gap-5 border-t border-[#f7ebd3]/15 pt-6">
				<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
					{FEATURED_OFFER.references && (
						<p className="text-sm text-[#f7ebd3]/70">
							Références :{" "}
							<span className="font-semibold text-[#f2b45a]">
								{FEATURED_OFFER.references}
							</span>
						</p>
					)}
					{FEATURED_OFFER.pricingHash && (
						<Link
							to="/tarifs"
							hash={FEATURED_OFFER.pricingHash}
							onClick={() =>
								trackEvent("click_pricing", {
									from: "offer",
									offer: FEATURED_OFFER.title,
								})
							}
							className="group/link inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold"
						>
							<span className="text-[#f7ebd3]/80 underline-offset-4 group-hover/link:text-[#f7ebd3] group-hover/link:underline">
								Voir les tarifs
							</span>
						</Link>
					)}
				</div>
				<div className="flex flex-wrap gap-3">
					{bookingUrl && (
						<a
							href={bookingUrl}
							target="_blank"
							rel="noopener noreferrer"
							onClick={(event) => openBooking(event, "offer")}
							className="inline-flex items-center gap-2 rounded-full bg-[#f2b45a] px-5 py-2.5 font-bold hover:bg-[#f7c97f] transition-colors"
						>
							<CalendarDays
								aria-hidden="true"
								className="size-4 text-[#1b314a]"
							/>
							<span className="text-[#1b314a]">Discutons de votre projet</span>
						</a>
					)}
					<Link
						to="/"
						hash="contact"
						resetScroll={false}
						hashScrollIntoView={false}
						onClick={() => {
							trackEvent("click_offer_contact", {
								offer: FEATURED_OFFER.title,
							});
							requestContactTopic(FEATURED_OFFER.title);
						}}
						className="inline-flex items-center gap-2 rounded-full border-2 border-[#f7ebd3]/40 px-5 py-2.5 font-semibold hover:border-[#f7ebd3] hover:bg-[#f7ebd3]/10 transition-colors"
					>
						<span className="text-[#f7ebd3]">Écrire un message</span>
					</Link>
				</div>
			</div>
		</section>
	);
}

export function SecondaryOffer({
	index,
	className,
}: {
	index: number;
	className?: string;
}) {
	const { title, text, benefits, references, pricingHash } =
		SECONDARY_OFFERS[index];
	const Icon = SECONDARY_ICONS[index];
	return (
		<BentoCard
			accent
			onPointerMove={trackSpotlight}
			className={cn(
				"group relative isolate flex flex-col gap-4 overflow-hidden p-6 md:p-8",
				className,
			)}
		>
			<Spotlight color="rgba(227, 161, 63, 0.12)" />
			<div className="flex items-center gap-3">
				<span className="flex size-10 items-center justify-center rounded-full bg-[#253c59] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-[#f2b45a]">
					<Icon
						aria-hidden="true"
						className="size-5 text-[#f2b45a] dark:text-[#1b314a]"
					/>
				</span>
				<h3 className="display-title text-xl md:text-2xl font-bold text-[#253c59] dark:text-[#f7ebd3]">
					<span className="mr-2 tabular-nums text-[#c98a2e] dark:text-[#f2b45a]">
						{String(index + 2).padStart(2, "0")}
					</span>
					{title}
				</h3>
			</div>
			<p className="text-[#253c59]/80 dark:text-[#f7ebd3]/75 font-medium leading-relaxed">
				{text}
			</p>
			<ul className="flex flex-col gap-2 text-sm font-medium text-[#253c59] dark:text-[#f7ebd3]/90">
				{benefits.map((benefit, index) => (
					<Reveal
						as="li"
						key={benefit}
						variant="rise"
						delay={300 + index * 110}
						className="flex gap-2"
					>
						<Check
							aria-hidden="true"
							className="mt-0.5 size-4 shrink-0 text-[#c98a2e] dark:text-[#f2b45a]"
						/>
						{benefit}
					</Reveal>
				))}
			</ul>
			{references && (
				<p className="text-sm text-[#253c59]/70 dark:text-[#f7ebd3]/65">
					Références :{" "}
					<span className="font-semibold text-[#8c5a12] dark:text-[#f2b45a]">
						{references}
					</span>
				</p>
			)}
			<div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
				<ContactLink offer={title} />
				{pricingHash && (
					<Link
						to="/tarifs"
						hash={pricingHash}
						onClick={() =>
							trackEvent("click_pricing", { from: "offer", offer: title })
						}
						className="group/link inline-flex w-fit items-center gap-1.5 text-sm font-semibold"
					>
						<span className="text-[#4a6a8a] underline-offset-4 group-hover/link:text-[#253c59] group-hover/link:underline dark:text-[#a1adbc] dark:group-hover/link:text-white">
							Voir les tarifs
						</span>
					</Link>
				)}
			</div>
		</BentoCard>
	);
}

export function ProcessCard({ className }: { className?: string }) {
	const progress = useScrollProgress<HTMLOListElement>();
	return (
		<BentoCard className={cn("flex flex-col gap-8 p-6 md:p-10", className)}>
			<div className="flex flex-col gap-2">
				<h3 className="display-title text-2xl md:text-3xl font-bold text-[#253c59] dark:text-[#f7ebd3]">
					Votre projet, étape par étape
				</h3>
				<span
					aria-hidden="true"
					className="h-1 w-12 rounded-full bg-[#f2b45a]"
				/>
			</div>
			<ol
				ref={progress}
				className="relative grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6"
			>
				{/* Frise reliant les étapes, qui se dessine au scroll (à partir de
				    2 colonnes ; sur mobile, chaque étape porte son segment) */}
				<div
					aria-hidden="true"
					className="absolute top-7 right-[16.66%] left-[16.66%] hidden h-0.5 rounded-full bg-[#d2c4a4] sm:block dark:bg-[#253c59]"
				>
					<div className="absolute inset-0 origin-left scale-x-[var(--scroll-progress,1)] bg-linear-to-r from-[#253c59] to-[#f2b45a]" />
				</div>
				{STEPS.map((step, i) => {
					return (
						<Reveal
							as="li"
							key={step.title}
							variant="rise"
							delay={i * 180}
							className="group relative flex gap-5 sm:flex-col sm:items-center sm:gap-4 sm:text-center"
						>
							{i < STEPS.length - 1 && (
								<span
									aria-hidden="true"
									className="absolute top-14 -bottom-8 left-[1.6875rem] w-0.5 rounded-full bg-linear-to-b from-[#253c59]/60 to-[#f2b45a]/70 sm:hidden"
								/>
							)}
							<span className="display-title relative flex size-14 shrink-0 items-center justify-center rounded-full bg-[#253c59] text-2xl font-bold tabular-nums text-[#f2b45a] ring-6 ring-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-[#f2b45a] dark:text-[#1b314a] dark:ring-[#253c59]">
								{i + 1}
							</span>
							<div className="flex flex-col gap-1.5 pt-2 sm:max-w-64 sm:pt-0">
								<p className="display-title text-lg md:text-xl font-bold text-[#253c59] dark:text-[#f7ebd3]">
									{step.title}
								</p>
								<p className="font-medium text-[#253c59]/75 dark:text-[#f7ebd3]/75 leading-relaxed">
									{step.text}
								</p>
							</div>
						</Reveal>
					);
				})}
			</ol>
			<div className="flex flex-col items-start gap-4 border-t border-[#d2c4a4] pt-6 dark:border-[#253c59] sm:flex-row sm:items-center sm:justify-between">
				<p className="text-sm font-medium text-[#4a6a8a] dark:text-[#a1adbc]">
					Sur devis, selon votre besoin.
				</p>
				{bookingUrl && (
					<a
						href={bookingUrl}
						target="_blank"
						rel="noopener noreferrer"
						onClick={(event) => openBooking(event, "process")}
						className="group/link inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#253c59] px-3 py-2.5 text-sm font-semibold transition-colors min-[360px]:gap-2 min-[360px]:px-4 min-[360px]:text-base sm:px-5 hover:bg-[#1c2d44] dark:bg-white dark:hover:bg-[#e8eef5]"
					>
						<CalendarDays
							aria-hidden="true"
							className="size-4 shrink-0 text-white dark:text-[#253c59]"
						/>
						<span className="text-white dark:text-[#253c59]">
							Réserver un rendez-vous
						</span>
						<ArrowRight
							aria-hidden="true"
							className="size-4 shrink-0 text-white transition-transform group-hover/link:translate-x-0.5 dark:text-[#253c59]"
						/>
					</a>
				)}
			</div>
		</BentoCard>
	);
}

function ZoneLink({ link, text }: { link: ServiceLink; text?: string }) {
	return (
		<Link
			to={link.to}
			onClick={() => trackEvent("click_home_zone", { to: link.to })}
			className="group/link font-semibold"
		>
			<span className="text-[#253c59] underline decoration-[#f2b45a] decoration-2 underline-offset-4 group-hover/link:text-[#8c5a12] dark:text-[#f7ebd3] dark:group-hover/link:text-[#f2b45a]">
				{text ?? link.label}
			</span>
		</Link>
	);
}

/**
 * Sites par métier (liste de liens vers les pages métier) et zones
 * d'intervention (liens vers les pages locales). Volontairement sans carte :
 * un bandeau ouvert sur le fond crème casse la suite de cartes de l'offre.
 */
export function ServicesCard({ className }: { className?: string }) {
	const [vernon, evreux, eure] = ZONE_LINKS;
	return (
		<section
			aria-labelledby="offer-metiers"
			className={cn(
				"grid grid-cols-1 gap-8 py-12 md:grid-cols-12 md:gap-10 md:py-20",
				className,
			)}
		>
			<div className="flex flex-col gap-6 md:col-span-5 md:pr-6">
				<div className="flex flex-col gap-3">
					<h3
						id="offer-metiers"
						className="display-title max-w-sm text-3xl md:text-[2.75rem] font-bold leading-[1.05] text-[#253c59] dark:text-[#f7ebd3]"
					>
						Un site pensé pour votre métier
					</h3>
					<span
						aria-hidden="true"
						className="h-1 w-12 rounded-full bg-[#f2b45a]"
					/>
				</div>
				<p className="flex items-start gap-2 text-sm font-medium leading-relaxed text-[#253c59]/80 md:text-base dark:text-[#f7ebd3]/80">
					<MapPin
						aria-hidden="true"
						className="mt-0.5 size-4 shrink-0 text-[#c98a2e] md:mt-1 dark:text-[#f2b45a]"
					/>
					<span>
						Rencontrons-nous à <ZoneLink link={vernon} /> ou à Paris, ou
						échangeons en visioconférence, que vous soyez à{" "}
						<ZoneLink link={evreux} />, dans{" "}
						<ZoneLink link={eure} text="le reste de l'Eure" /> ou ailleurs en
						France.
					</span>
				</p>
			</div>
			<ul className="flex flex-col border-b border-[#253c59]/15 md:col-span-7 dark:border-[#f7ebd3]/15">
				{METIER_LINKS.map((link, index) => {
					const Icon = link.icon;
					return (
						<Reveal as="li" key={link.to} variant="rise" delay={index * 120}>
							<Link
								to={link.to}
								onClick={() =>
									trackEvent("click_home_service", { to: link.to })
								}
								className="group/row grid grid-cols-[auto_1fr_auto] items-center gap-4 border-t border-[#253c59]/15 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#253c59] sm:gap-6 md:py-7 dark:border-[#f7ebd3]/15 dark:focus-visible:outline-[#f7ebd3]"
							>
								<IconDot className="transition-transform duration-300 group-hover/row:-rotate-6 group-hover/row:scale-110 sm:size-12 sm:[&_svg]:size-6">
									<Icon />
								</IconDot>
								<span className="flex flex-col gap-1 transition-transform duration-300 group-hover/row:translate-x-1">
									<span className="display-title text-xl md:text-2xl font-bold text-[#253c59] transition-colors group-hover/row:text-[#8c5a12] dark:text-[#f7ebd3] dark:group-hover/row:text-[#f2b45a]">
										{link.label}
									</span>
									<span className="text-sm font-medium leading-relaxed text-[#253c59]/75 md:text-base dark:text-[#f7ebd3]/75">
										{link.text}
									</span>
								</span>
								<span
									aria-hidden="true"
									className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-[#253c59]/20 transition-colors duration-300 group-hover/row:border-[#253c59] group-hover/row:bg-[#253c59] md:size-11 dark:border-[#f7ebd3]/25 dark:group-hover/row:border-[#f2b45a] dark:group-hover/row:bg-[#f2b45a]"
								>
									<ArrowRight className="size-4 -rotate-45 text-[#253c59] transition-[rotate,color] duration-300 group-hover/row:rotate-0 group-hover/row:text-[#f2b45a] dark:text-[#f7ebd3] dark:group-hover/row:text-[#1b314a]" />
								</span>
							</Link>
						</Reveal>
					);
				})}
			</ul>
		</section>
	);
}
