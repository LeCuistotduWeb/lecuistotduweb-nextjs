import { createFileRoute, Link } from "@tanstack/react-router";
import {
	ArrowRight,
	ArrowUpRight,
	CalendarDays,
	Code2,
	FileText,
	Globe,
	Mail,
	MapPin,
	Phone,
	RefreshCw,
	Search,
	ShoppingCart,
	Star,
	UserPlus,
	Wrench,
} from "lucide-react";
import { useState } from "react";
import { BentoCard } from "#/components/bento-card";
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
const SHOWCASE = ["Mon VDI Assistant", "La Classe de Fleur", "Fnac Darty"];
const WORKS_SHOWN = SHOWCASE.flatMap((label) => {
	const work = WORKS.find((item) => item.label === label);
	return work ? [work] : [];
});

/** Prestations, en pastilles au style du hero de l'accueil */
const SERVICES = [
	{ icon: Globe, label: "Site vitrine" },
	{ icon: Search, label: "SEO / GEO" },
	{ icon: ShoppingCart, label: "E-commerce" },
	{ icon: RefreshCw, label: "Refonte de site web" },
	{ icon: MapPin, label: "Fiche Google Business" },
	{ icon: Code2, label: "Application web sur mesure" },
	{ icon: Wrench, label: "Maintenance / Hébergement" },
];

const TEXT = "text-[#4a6a8a] dark:text-[#a1adbc]";
const STRONG = "text-[#253c59] dark:text-white";
const PILL =
	"inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-lg font-semibold transition-colors active:scale-[0.98] lg:w-auto lg:flex-auto lg:whitespace-nowrap lg:px-4 lg:py-3 lg:text-base";
// Boutons pleins et contrastés : rouge (appel), bleu nuit (RDV), blanc (devis, e-mail)
const PILL_PRIMARY = `${PILL} bg-[#d93a3a] shadow-lg shadow-[#f25353]/30 hover:bg-[#c93434]`;
const PILL_NAVY = `${PILL} bg-[#253c59] shadow-lg shadow-[#253c59]/25 hover:bg-[#1c2d44] dark:bg-white dark:hover:bg-[#e8eef5]`;
const PILL_LIGHT = `${PILL} border-2 border-[#253c59]/20 bg-white hover:bg-[#faf5ec] dark:border-white/25 dark:bg-transparent dark:hover:bg-white/10`;
const EYEBROW =
	"text-sm font-semibold uppercase tracking-widest text-[#b52f2f] dark:text-[#ff7a7a]";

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
		<main className="min-h-svh px-4 pt-8 pb-24 lg:px-8">
			<div className="mx-auto grid w-full max-w-md gap-5 lg:max-w-6xl lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-8">
				<div className="flex flex-col gap-5 lg:gap-8">
					{/* Identité, comme le hero de l'accueil */}
					<header className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
						<div className="relative">
							<div
								aria-hidden="true"
								className="absolute top-1/2 left-1/2 size-[110%] -translate-1/2 rounded-full bg-[radial-gradient(circle,#f2535333,transparent_65%)] blur-2xl"
							/>
							<OrbitAvatar
								size={200}
								text="LE CUISTOT DU WEB"
								repeat={2}
								className="relative lg:size-64!"
							/>
						</div>
						<div className="flex flex-col gap-3">
							<h1
								className={cn(
									"display-title text-5xl font-bold leading-[1.05] text-balance lg:text-7xl",
									STRONG,
								)}
							>
								{siteConfig.name}
							</h1>
							<p className={EYEBROW}>
								Développeur web freelance à {local.city}
							</p>
							<p
								className={cn(
									"whitespace-nowrap text-lg font-semibold leading-snug sm:text-2xl",
									STRONG,
								)}
							>
								Votre projet web, cuisiné sur mesure.
							</p>
						</div>
					</header>

					{/* Actions principales */}
					<section aria-label="Me contacter" className="flex flex-col gap-4">
						<div className="flex flex-col gap-3 lg:flex-row lg:flex-nowrap lg:gap-2">
							<a
								href={`tel:${phone.e164}`}
								onClick={() => track("appeler")}
								className={PILL_PRIMARY}
							>
								<Phone aria-hidden="true" className="size-5 text-white" />
								<span className="text-white lg:hidden">
									Appeler · {phone.display}
								</span>
								<span className="hidden text-white lg:inline">
									{phone.display}
								</span>
							</a>
							{bookingUrl && (
								<a
									href={bookingUrl}
									target="_blank"
									rel="noopener noreferrer"
									onClick={(event) => openBooking(event, SOURCE)}
									className={PILL_NAVY}
								>
									<CalendarDays
										aria-hidden="true"
										className="size-5 text-white dark:text-[#253c59]"
									/>
									<span className="text-white lg:hidden dark:text-[#253c59]">
										Prendre rendez-vous
									</span>
									<span className="hidden text-white lg:inline dark:text-[#253c59]">
										Rendez-vous
									</span>
								</a>
							)}
							<button
								type="button"
								aria-haspopup="dialog"
								onClick={() => {
									setQuoteOpen(true);
									track("devis");
								}}
								className={cn(PILL_LIGHT, "cursor-pointer")}
							>
								<FileText aria-hidden="true" className={cn("size-5", STRONG)} />
								<span className={cn("lg:hidden", STRONG)}>
									Demander un devis
								</span>
								<span className={cn("hidden lg:inline", STRONG)}>Devis</span>
							</button>
							<a
								href={`mailto:${email}`}
								onClick={() => track("email")}
								className={PILL_LIGHT}
							>
								<Mail aria-hidden="true" className={cn("size-5", STRONG)} />
								<span className={cn("lg:hidden", STRONG)}>
									Envoyer un e-mail
								</span>
								<span className={cn("hidden lg:inline", STRONG)}>E-mail</span>
							</a>
						</div>
						<div className="flex items-center justify-center gap-6 text-sm font-semibold lg:justify-start">
							<a
								href="/gaetan-boyron.vcf"
								download="gaetan-boyron.vcf"
								onClick={() => track("enregistrer_contact")}
								className="inline-flex items-center gap-1.5"
							>
								<UserPlus aria-hidden="true" className={cn("size-4", TEXT)} />
								<span
									className={cn("underline-offset-4 hover:underline", TEXT)}
								>
									Enregistrer mon contact
								</span>
							</a>
							<a
								href={siteConfig.social.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								onClick={() => track("linkedin")}
								className="inline-flex items-center gap-1.5"
							>
								<IconLinkedIn className={cn("size-4", TEXT)} />
								<span
									className={cn("underline-offset-4 hover:underline", TEXT)}
								>
									LinkedIn
								</span>
							</a>
						</div>
					</section>
				</div>

				<div className="flex flex-col gap-5">
					{/* Prestations */}
					<BentoCard className="p-6">
						<h2 className={EYEBROW}>Mes prestations</h2>
						<ul className="mt-4 flex flex-wrap gap-2">
							{SERVICES.map(({ icon: Icon, label }) => (
								<li
									key={label}
									className="flex items-center gap-2 rounded-full border border-[#d2c4a4] bg-[#faf5ec]/90 px-4 py-2 text-sm font-semibold text-[#253c59] dark:border-[#253c59] dark:bg-[#172231]/90 dark:text-white"
								>
									<Icon aria-hidden="true" className="size-4 text-[#f25353]" />
									{label}
								</li>
							))}
						</ul>
					</BentoCard>

					{/* Réalisations */}
					<BentoCard className="p-6">
						<h2 className={EYEBROW}>Quelques réalisations</h2>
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
												className="h-[70px] w-28 shrink-0 rounded-xl object-cover"
											/>
											<span className="flex min-w-0 flex-col">
												<span
													className={cn(
														"inline-flex items-center gap-1 font-bold",
														STRONG,
													)}
												>
													{work.label}
													<ArrowUpRight
														aria-hidden="true"
														className="size-4 shrink-0 text-[#b52f2f] transition-transform group-hover:translate-x-0.5 dark:text-[#ff7a7a]"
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
							className="group/link mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold"
						>
							<span className="text-[#4a6a8a] underline-offset-4 group-hover/link:text-[#253c59] group-hover/link:underline dark:text-[#a1adbc] dark:group-hover/link:text-white">
								Voir toutes les réalisations
							</span>
							<ArrowRight
								aria-hidden="true"
								className="size-4 text-[#b52f2f] transition-transform group-hover/link:translate-x-0.5 dark:text-[#ff7a7a]"
							/>
						</Link>
					</BentoCard>

					{/* Liens secondaires */}
					<nav
						aria-label="Aller plus loin"
						className="flex flex-col items-center gap-3 pt-1 text-sm font-semibold xl:flex-row xl:justify-center xl:gap-6"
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
									className="size-4 text-[#f25353]"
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
