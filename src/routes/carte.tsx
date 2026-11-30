import { createFileRoute, Link } from "@tanstack/react-router";
import {
	ArrowUpRight,
	CalendarDays,
	FileText,
	Mail,
	MapPin,
	Phone,
	Star,
	UserPlus,
} from "lucide-react";
import { useState } from "react";
import { QuoteDialog } from "#/components/contact-actions";
import { IconLinkedIn } from "#/components/icons/linkedin";
import { OrbitAvatar } from "#/components/orbit-avatar";
import { ThemeToggle } from "#/components/theme-toggle";
import { siteConfig } from "#/config";
import { WORKS } from "#/data/works";
import { trackEvent } from "#/lib/analytics";
import { bookingUrl, openBooking } from "#/lib/booking";
import { cn } from "#/lib/utils";

// Page ouverte par le QR code (et le tag NFC) des cartes de visite : la
// personne vient de me rencontrer, elle veut me rappeler, prendre rendez-vous
// ou garder mon contact. Pensée mobile d'abord, sans intro ni animation.
// noindex : elle ne doit pas concurrencer l'accueil dans Google, et toutes ses
// visites viennent d'un scan (suivi GA via les utm_* du QR et les événements
// « carte_* »). Le QR code reste valable à vie : on modifie la page, pas les
// cartes.

const PATH = "/carte";
const SOURCE = "carte";
const TITLE = `${siteConfig.name} — Carte de visite`;
const DESCRIPTION = `${siteConfig.name} (${siteConfig.alias}), développeur web freelance à ${siteConfig.local.city} : appeler, prendre rendez-vous ou enregistrer le contact.`;

/** Trois réalisations montrées sur la carte (libellés de src/data/works.ts) */
const SHOWCASE = ["Le Poudrier de Fleur", "La Classe de Fleur", "Fnac Darty"];
const WORKS_SHOWN = SHOWCASE.flatMap((label) => {
	const work = WORKS.find((item) => item.label === label);
	return work ? [work] : [];
});

const SERVICES = [
	"Sites vitrines",
	"Restaurants et salons",
	"Prise de RDV en ligne",
	"Fiche Google",
	"Applications web",
];

const TEXT = "text-[#4a6a8a] dark:text-[#a1adbc]";
const STRONG = "text-[#253c59] dark:text-white";
const PANEL =
	"rounded-3xl border border-[#d2c4a4]/70 bg-[#faf5ec]/90 backdrop-blur-sm dark:border-[#1c2a3a] dark:bg-[#121e2a]/90";
const BIG_BUTTON =
	"flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left font-semibold transition-[transform,background-color] active:scale-[0.98]";
const SMALL_BUTTON =
	"flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#253c59]/15 bg-white/60 py-3.5 text-xs font-semibold transition-colors hover:bg-[#253c59]/5 active:scale-[0.98] dark:border-white/15 dark:bg-transparent dark:hover:bg-white/10";

export const Route = createFileRoute("/carte")({
	head: () => ({
		meta: [
			{ title: TITLE },
			{ name: "description", content: DESCRIPTION },
			{ name: "robots", content: "noindex, follow" },
			{ property: "og:title", content: TITLE },
			{ property: "og:description", content: DESCRIPTION },
			{ property: "og:type", content: "profile" },
			{ property: "og:url", content: `${siteConfig.url}${PATH}` },
			{ property: "og:locale", content: "fr_FR" },
			{ property: "og:image", content: siteConfig.ogImage },
		],
		links: [{ rel: "canonical", href: `${siteConfig.url}${PATH}` }],
	}),
	component: CartePage,
});

function CartePage() {
	const [quoteOpen, setQuoteOpen] = useState(false);
	const { phone, email, local } = siteConfig;
	const track = (action: string) => trackEvent(`carte_${action}`);

	return (
		<main className="min-h-svh px-4 pt-6 pb-24">
			<div className="mx-auto flex w-full max-w-md flex-col gap-4">
				{/* Identité */}
				<section
					className={cn(PANEL, "flex flex-col items-center p-6 text-center")}
				>
					<OrbitAvatar size={150} text="LE CUISTOT DU WEB" repeat={2} />
					<p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#b52f2f] dark:text-[#ff7a7a]">
						Ravi de vous avoir rencontré
					</p>
					<h1
						className={cn(
							"display-title mt-2 text-3xl font-bold leading-tight",
							STRONG,
						)}
					>
						{siteConfig.name}
					</h1>
					<p className={cn("mt-1 font-semibold", STRONG)}>
						Développeur web freelance
					</p>
					<p
						className={cn(
							"mt-1 inline-flex items-center gap-1 text-sm font-medium",
							TEXT,
						)}
					>
						<MapPin aria-hidden="true" className="size-4" />
						{local.city} ({local.postalCode.slice(0, 2)}), {local.department}
					</p>
					<p className={cn("mt-4 leading-relaxed font-medium", TEXT)}>
						Je crée des sites internet qui amènent des clients aux restaurants,
						salons et TPE/PME de la région, et des applications web sur mesure.
					</p>
				</section>

				{/* Actions principales */}
				<section aria-label="Me contacter" className="flex flex-col gap-3">
					<a
						href={`tel:${phone.e164}`}
						onClick={() => track("appeler")}
						className={cn(
							BIG_BUTTON,
							"bg-[#d93a3a] shadow-lg shadow-[#f25353]/30 hover:bg-[#c93434]",
						)}
					>
						<Phone aria-hidden="true" className="size-6 shrink-0 text-white" />
						<span className="flex flex-col">
							<span className="text-lg text-white">Appeler</span>
							<span className="text-sm font-medium text-white/85">
								{phone.display}
							</span>
						</span>
					</a>
					{bookingUrl && (
						<a
							href={bookingUrl}
							target="_blank"
							rel="noopener noreferrer"
							onClick={(event) => openBooking(event, SOURCE)}
							className={cn(
								BIG_BUTTON,
								"bg-[#253c59] hover:bg-[#1c2d44] dark:bg-white dark:hover:bg-[#e8eef5]",
							)}
						>
							<CalendarDays
								aria-hidden="true"
								className="size-6 shrink-0 text-white dark:text-[#253c59]"
							/>
							<span className="flex flex-col">
								<span className="text-lg text-white dark:text-[#253c59]">
									Prendre rendez-vous
								</span>
								<span className="text-sm font-medium text-white/80 dark:text-[#4a6a8a]">
									30 min, gratuit, en visio ou sur place
								</span>
							</span>
						</a>
					)}
					<a
						href="/gaetan-boyron.vcf"
						download="gaetan-boyron.vcf"
						onClick={() => track("enregistrer_contact")}
						className={cn(
							BIG_BUTTON,
							"border-2 border-[#253c59]/20 bg-white/70 hover:bg-white dark:border-white/20 dark:bg-transparent dark:hover:bg-white/10",
						)}
					>
						<UserPlus
							aria-hidden="true"
							className={cn("size-6 shrink-0", STRONG)}
						/>
						<span className="flex flex-col">
							<span className={cn("text-lg", STRONG)}>
								Enregistrer mon contact
							</span>
							<span className={cn("text-sm font-medium", TEXT)}>
								Ajoute ma fiche à vos contacts
							</span>
						</span>
					</a>

					<div className="grid grid-cols-3 gap-3">
						<a
							href={`mailto:${email}`}
							onClick={() => track("email")}
							className={SMALL_BUTTON}
						>
							<Mail aria-hidden="true" className={cn("size-5", STRONG)} />
							<span className={STRONG}>E-mail</span>
						</a>
						<button
							type="button"
							aria-haspopup="dialog"
							onClick={() => {
								setQuoteOpen(true);
								track("devis");
							}}
							className={SMALL_BUTTON}
						>
							<FileText aria-hidden="true" className={cn("size-5", STRONG)} />
							<span className={STRONG}>Devis</span>
						</button>
						<a
							href={siteConfig.social.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							onClick={() => track("linkedin")}
							className={SMALL_BUTTON}
						>
							<IconLinkedIn className={cn("size-5", STRONG)} />
							<span className={STRONG}>LinkedIn</span>
						</a>
					</div>
				</section>

				{/* Ce que je fais */}
				<section className={cn(PANEL, "p-6")}>
					<h2 className={cn("display-title text-xl font-bold", STRONG)}>
						Ce que je fais
					</h2>
					<ul className="mt-3 flex flex-wrap gap-2">
						{SERVICES.map((service) => (
							<li
								key={service}
								className="rounded-full bg-[#253c59]/8 px-3 py-1.5 text-sm font-semibold text-[#253c59] dark:bg-white/10 dark:text-white"
							>
								{service}
							</li>
						))}
					</ul>
				</section>

				{/* Réalisations */}
				<section className={cn(PANEL, "p-6")}>
					<h2 className={cn("display-title text-xl font-bold", STRONG)}>
						Quelques réalisations
					</h2>
					<ul className="mt-4 flex flex-col gap-4">
						{WORKS_SHOWN.map((work) => {
							const href = work.details.url ?? "/realisations";
							const external = href.startsWith("http");
							return (
								<li key={work.label}>
									<a
										href={href}
										{...(external && {
											target: "_blank",
											rel: "noopener noreferrer",
										})}
										onClick={() =>
											trackEvent("carte_realisation", { projet: work.label })
										}
										className="group flex items-center gap-4"
									>
										<img
											src={work.src.replace("-1280.webp", "-640.webp")}
											alt=""
											width={112}
											height={70}
											loading="lazy"
											className="h-[70px] w-28 shrink-0 rounded-xl object-cover shadow-sm"
										/>
										<span className="flex min-w-0 flex-col">
											<span
												className={cn(
													"inline-flex items-center gap-1 font-bold group-hover:underline",
													STRONG,
												)}
											>
												{work.label}
												<ArrowUpRight
													aria-hidden="true"
													className="size-4 shrink-0 text-[#b52f2f] dark:text-[#ff7a7a]"
												/>
											</span>
											<span className={cn("text-sm leading-snug", TEXT)}>
												{work.description}
											</span>
										</span>
									</a>
								</li>
							);
						})}
					</ul>
					<Link
						to="/realisations"
						onClick={() => track("toutes_realisations")}
						className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold"
					>
						<span className="text-[#4a6a8a] underline underline-offset-4 dark:text-[#a1adbc]">
							Voir toutes les réalisations
						</span>
					</Link>
				</section>

				{/* Liens secondaires */}
				<nav
					aria-label="Aller plus loin"
					className="flex flex-col items-center gap-3 pt-2 text-sm font-semibold"
				>
					{local.googleReviewUrl && (
						<a
							href={local.googleReviewUrl}
							target="_blank"
							rel="noopener noreferrer"
							onClick={() => track("avis_google")}
							className="inline-flex items-center gap-1.5"
						>
							<Star
								aria-hidden="true"
								className="size-4 text-[#f2b45a]"
								fill="currentColor"
							/>
							<span className={cn("underline underline-offset-4", TEXT)}>
								Déjà client ? Laissez-moi un avis Google
							</span>
						</a>
					)}
					<Link
						to="/"
						onClick={() => track("site")}
						className="inline-flex items-center gap-1.5"
					>
						<span className={cn("underline underline-offset-4", TEXT)}>
							Visiter le site {siteConfig.shortUrl}
						</span>
					</Link>
				</nav>
			</div>

			<QuoteDialog
				open={quoteOpen}
				onOpenChange={setQuoteOpen}
				topic="Demande de devis (carte de visite)"
			/>
			<ThemeToggle />
		</main>
	);
}
