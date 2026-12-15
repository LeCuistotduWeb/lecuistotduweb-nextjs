import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	CalendarDays,
	Check,
	Code2,
	LifeBuoy,
	type LucideIcon,
} from "lucide-react";
import { SECONDARY_OFFERS, STEPS } from "#/data/offers";
import { trackEvent } from "#/lib/analytics";
import { bookingUrl, openBooking } from "#/lib/booking";
import { requestContactTopic } from "#/lib/contact";
import { Reveal, useScrollProgress } from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { BentoCard } from "./bento-card";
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
