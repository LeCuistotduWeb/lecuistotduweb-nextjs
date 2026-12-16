import { ArrowUpRight, CalendarDays, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "#/config";
import { trackEvent } from "#/lib/analytics";
import { bookingUrl, openBooking } from "#/lib/booking";
import { cn } from "#/lib/utils";
import { BentoCard } from "./bento-card";
import { CardTitle } from "./card-title";
import { ContactForm } from "./contact-form";
import { FreelanceStatusBadge } from "./freelance-status-badge";

// Le style global `a { color }` n'est pas dans un layer : la couleur du texte
// des liens est donc portée par un <span> interne.
const secondaryClass =
	"inline-flex items-center gap-2 rounded-full bg-[#253c59] px-4 py-2 text-sm font-semibold hover:bg-[#1b314a] dark:bg-[#1b314a] dark:hover:bg-[#132438] transition-colors cursor-pointer";
const secondaryText = "text-[#f7ebd3]";

export function ContactCard({ className }: { className?: string }) {
	return (
		<BentoCard
			accent
			className={cn(
				"flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between p-4 md:*:p-6",
				className,
			)}
		>
			<div className="flex flex-col gap-3 lg:max-w-md">
				<CardTitle className="mb-0">Contact</CardTitle>
				<FreelanceStatusBadge />
				<p className="display-title flex flex-col text-2xl md:text-3xl font-bold leading-tight">
					<span className="text-[#253c59] dark:text-[#f7ebd3]">
						Un projet ou une mission&nbsp;?
					</span>
					<span className="text-[#a86d1a] dark:text-[#f2b45a]">
						Parlons-en ensemble.
					</span>
				</p>
				<p className="text-[#253c59]/80 dark:text-[#f7ebd3]/75 font-medium">
					Quelle que soit votre demande, quelques lignes suffisent pour
					démarrer.
				</p>
				<ContactChannels source="contact" className="pt-4" />
			</div>

			<div className="flex flex-col gap-4 lg:min-w-0 lg:flex-1 lg:max-w-lg">
				<ContactForm />
			</div>
		</BentoCard>
	);
}

/**
 * Moyens de contact directs : rendez-vous, réseaux et e-mail (avec copie).
 * Partagés par la carte Contact de l'accueil et la fenêtre de contact.
 */
export function ContactChannels({
	source,
	onBooking,
	className,
}: {
	source: string;
	/** Appelé à l'ouverture du calendrier (ex. fermer la fenêtre qui le contient) */
	onBooking?: () => void;
	className?: string;
}) {
	const [copied, setCopied] = useState(false);
	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(siteConfig.email);
			setCopied(true);
			trackEvent("copy_email", { source });
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// presse-papiers indisponible : le mailto reste accessible
		}
	}

	return (
		<div className={cn("flex flex-col gap-3", className)}>
			<div className="flex flex-wrap gap-2">
				{siteConfig.social.malt && (
					<a
						href={siteConfig.social.malt}
						target="_blank"
						rel="noopener noreferrer"
						onClick={() =>
							trackEvent("click_social", {
								platform: "malt",
								source,
							})
						}
						className={secondaryClass}
					>
						<span className={secondaryText}>Malt</span>
						<ArrowUpRight
							aria-hidden="true"
							className={cn("size-4", secondaryText)}
						/>
					</a>
				)}
				{bookingUrl && (
					<a
						href={bookingUrl}
						target="_blank"
						rel="noopener noreferrer"
						onClick={(event) => {
							openBooking(event, source);
							onBooking?.();
						}}
						className={secondaryClass}
					>
						<CalendarDays
							aria-hidden="true"
							className={cn("size-4", secondaryText)}
						/>
						<span className={secondaryText}>Prendre rendez-vous</span>
					</a>
				)}
				<a
					href={siteConfig.social.linkedin}
					target="_blank"
					rel="noopener noreferrer"
					onClick={() =>
						trackEvent("click_social", {
							platform: "linkedin",
							source,
						})
					}
					className={secondaryClass}
				>
					<span className={secondaryText}>LinkedIn</span>
					<ArrowUpRight
						aria-hidden="true"
						className={cn("size-4", secondaryText)}
					/>
				</a>
				<a
					href={siteConfig.social.github}
					target="_blank"
					rel="noopener noreferrer"
					onClick={() =>
						trackEvent("click_social", {
							platform: "github",
							source,
						})
					}
					className={secondaryClass}
				>
					<span className={secondaryText}>GitHub</span>
					<ArrowUpRight
						aria-hidden="true"
						className={cn("size-4", secondaryText)}
					/>
				</a>
			</div>
			<div className="flex items-center gap-2 rounded-xl border border-[#253c59]/10 dark:border-[#f7ebd3]/10 bg-[#f7ebd3] dark:bg-[#1b314a] p-2 pl-4">
				<Mail
					aria-hidden="true"
					className="size-4 shrink-0 text-[#8a7560] dark:text-[#a1adbc]"
				/>
				<a
					href={`mailto:${siteConfig.email}`}
					onClick={() => trackEvent("click_contact_email")}
					className="flex-1 min-w-0 truncate text-[15px] font-semibold sm:text-base"
				>
					<span className="text-[#253c59] dark:text-white">
						{siteConfig.email}
					</span>
				</a>
				<button
					type="button"
					onClick={handleCopy}
					aria-label={
						copied ? "Adresse e-mail copiée" : "Copier l'adresse e-mail"
					}
					className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-[#253c59] dark:text-white hover:bg-[#e6d3ae] dark:hover:bg-[#253c59] transition-colors cursor-pointer"
				>
					{copied ? (
						<Check aria-hidden="true" className="size-4" />
					) : (
						<Copy aria-hidden="true" className="size-4" />
					)}
				</button>
			</div>
		</div>
	);
}
