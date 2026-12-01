import { createFileRoute, Link } from "@tanstack/react-router";
import {
	ArrowRight,
	ArrowUpRight,
	CalendarDays,
	Code2,
	FileText,
	Gift,
	Globe,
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
// Style du flyer (comme l'accueil) mais sans composant Reveal : la page
// s'affiche d'un bloc, sans animation.

const PATH = "/carte";
const SOURCE = "carte";
const TITLE = `${siteConfig.name} — Carte de visite`;
const DESCRIPTION = `${siteConfig.name} (${siteConfig.alias}), développeur web indépendant à ${siteConfig.local.city} : appeler, prendre rendez-vous ou enregistrer le contact.`;

/** Trois réalisations montrées sur la carte (libellés de src/data/works.ts) */
const SHOWCASE = ["Mon VDI Assistant", "La Classe de Fleur", "Fnac Darty"];
const WORKS_SHOWN = SHOWCASE.flatMap((label) => {
	const work = WORKS.find((item) => item.label === label);
	return work ? [work] : [];
});

/** Prestations, en pastilles au style du hero de l'accueil */
const SERVICES = [
	{ icon: Globe, label: "Site vitrine" },
	{ icon: Search, label: "Référencement SEO / GEO" },
	{ icon: ShoppingCart, label: "E-commerce" },
	{ icon: RefreshCw, label: "Refonte de site web" },
	{ icon: MapPin, label: "Fiche Google Business" },
	{ icon: Code2, label: "Application web sur mesure" },
	{ icon: Wrench, label: "Maintenance / Hébergement" },
];

const TEXT = "text-[#253c59]/75 dark:text-[#f7ebd3]/75";
const STRONG = "text-[#253c59] dark:text-[#f7ebd3]";
const PILL =
	"inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-lg font-bold transition-[background-color,translate,box-shadow] active:translate-y-1 lg:whitespace-nowrap lg:px-4 lg:py-3 lg:text-base";
// Trois boutons pleins à ombre franche, comme le hero : appel, RDV, devis
const PILL_BLUE = `${PILL} bg-[#1b314a] shadow-[0_5px_0_#f2b45a] hover:bg-[#253c59] active:shadow-[0_1px_0_#f2b45a] dark:bg-[#132438]`;
const PILL_WHITE = `${PILL} border-2 border-[#253c59] bg-white shadow-[0_5px_0_#253c59] hover:bg-[#faf5ec] active:shadow-[0_1px_0_#253c59] dark:border-[#f7ebd3] dark:shadow-[0_5px_0_#0d1a29]`;
const PILL_YELLOW = `${PILL} bg-[#f2b45a] shadow-[0_5px_0_#253c59] hover:bg-[#f7c97f] active:shadow-[0_1px_0_#253c59] dark:shadow-[0_5px_0_#0d1a29]`;
const KICKER =
	"flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]";

/** Sur-titre numéroté « 01 —— Mes prestations », comme les sections du site */
function CardTitle({ number, children }: { number: string; children: string }) {
	return (
		<h2 className={KICKER}>
			<span
				aria-hidden="true"
				className="tabular-nums text-[#c98a2e] dark:text-[#f2b45a]"
			>
				{number}
			</span>
			<span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
			{children}
		</h2>
	);
}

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
	const { phone, local } = siteConfig;
	const track = (action: string) => trackEvent(`carte_${action}`);
	// Événement GA4 recommandé, à marquer comme événement clé : chaque prise de
	// contact venue d'une carte de visite (voir docs/A-CONFIGURER.md)
	const lead = (method: string) =>
		trackEvent("generate_lead", { method, source: SOURCE });

	return (
		<main className="min-h-svh px-4 pt-8 pb-24 lg:px-8">
			<div className="mx-auto grid w-full max-w-md gap-5 lg:max-w-6xl lg:grid-cols-2 lg:items-center lg:gap-16">
				<div className="flex flex-col gap-5 lg:gap-6">
					{/* Identité, comme le hero de l'accueil */}
					<header className="relative flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-0"
						>
							<span className="absolute top-2 left-[6%] size-5 rounded-full border-2 border-[#253c59]/30 lg:top-24 lg:left-[44%] dark:border-[#f7ebd3]/40" />
							<span className="absolute top-6 right-[10%] size-3 rounded-full bg-[#f2b45a] lg:right-[38%]" />
							<span className="absolute top-36 right-[4%] size-8 rounded-full border-[3px] border-[#f2b45a] lg:right-[30%]" />
						</div>
						<div className="relative">
							<OrbitAvatar
								size={200}
								text="LE CUISTOT DU WEB"
								repeat={2}
								className="relative lg:size-52!"
							/>
						</div>
						<div className="flex flex-col items-center gap-3 lg:items-start">
							<p className={KICKER}>
								Développeur web indépendant à {local.city}
							</p>
							<h1
								className={cn(
									"display-title text-5xl font-bold leading-[1.02] text-balance lg:text-6xl",
									STRONG,
								)}
							>
								{siteConfig.name}
							</h1>
							<p className="display-title flex flex-col text-2xl font-bold leading-tight sm:text-3xl">
								<span className={STRONG}>Votre projet web,</span>
								<span className="text-[#a86d1a] dark:text-[#f2b45a]">
									cuisiné sur mesure.
								</span>
							</p>
							<span
								aria-hidden="true"
								className="h-1.5 w-16 rounded-full bg-[#f2b45a] md:w-20"
							/>
						</div>
					</header>

					{/* Offre d'accroche (sans prix) : les boutons RDV et Devis suivent */}
					<BentoCard
						accent
						className="flex items-start gap-4 px-5 py-4 text-left"
					>
						<span
							aria-hidden="true"
							className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#253c59] dark:bg-[#f2b45a]"
						>
							<Gift className="size-5 text-[#f2b45a] dark:text-[#1b314a]" />
						</span>
						<p className={cn("text-base leading-relaxed", STRONG)}>
							<strong className="font-bold">Premier échange offert :</strong>{" "}
							<span className={TEXT}>
								<br className="sm:hidden" />
								je regarde votre site et votre fiche Google, et je vous dis ce
								qui peut être amélioré.
							</span>
						</p>
					</BentoCard>

					{/* Actions principales */}
					<section aria-label="Me contacter" className="flex flex-col gap-5">
						<div className="flex flex-col gap-4 lg:grid lg:grid-cols-2">
							<a
								href={`tel:${phone.e164}`}
								onClick={() => {
									track("appeler");
									lead("appel");
								}}
								className={PILL_BLUE}
							>
								<Phone aria-hidden="true" className="size-5 text-[#f2b45a]" />
								<span className="text-[#f7ebd3]">
									Appeler · {phone.display}
								</span>
							</a>
							{bookingUrl && (
								<a
									href={bookingUrl}
									target="_blank"
									rel="noopener noreferrer"
									onClick={(event) => {
										lead("rdv");
										openBooking(event, SOURCE);
									}}
									className={PILL_WHITE}
								>
									<CalendarDays
										aria-hidden="true"
										className="size-5 text-[#253c59]"
									/>
									<span className="text-[#253c59]">Prendre rendez-vous</span>
								</a>
							)}
							<button
								type="button"
								aria-haspopup="dialog"
								onClick={() => {
									setQuoteOpen(true);
									track("devis");
									lead("devis");
								}}
								className={cn(PILL_YELLOW, "cursor-pointer lg:col-span-2")}
							>
								<FileText
									aria-hidden="true"
									className="size-5 text-[#1b314a]"
								/>
								<span className="text-[#1b314a]">Demander votre devis</span>
							</button>
						</div>
						<div className="flex items-center justify-center gap-6 text-sm font-semibold lg:justify-start">
							<a
								href="/gaetan-boyron.vcf"
								download="gaetan-boyron.vcf"
								onClick={() => {
									track("enregistrer_contact");
									lead("vcard");
								}}
								className="inline-flex items-center gap-1.5"
							>
								<UserPlus aria-hidden="true" className={cn("size-4", TEXT)} />
								<span
									className={cn("underline-offset-4 hover:underline", TEXT)}
								>
									Enregistrer mon contact
								</span>
							</a>
						</div>
					</section>
				</div>

				<div className="flex flex-col gap-5">
					{/* Prestations */}
					<div className="rounded-2xl bg-white p-6 shadow-[6px_8px_0_#253c59] lg:p-6 dark:bg-[#253c59] dark:shadow-[6px_8px_0_#132438]">
						<CardTitle number="01">Mes prestations</CardTitle>
						<ul className="mt-5 grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2">
							{SERVICES.map(({ icon: Icon, label }) => (
								<li
									key={label}
									className={cn(
										"flex items-center gap-2.5 text-[15px] font-semibold sm:last:odd:col-span-2 lg:text-sm xl:text-[15px]",
										STRONG,
									)}
								>
									<span
										aria-hidden="true"
										className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#253c59] dark:bg-[#f2b45a]"
									>
										<Icon className="size-4 text-[#f2b45a] dark:text-[#1b314a]" />
									</span>
									{label}
								</li>
							))}
						</ul>
					</div>

					{/* Réalisations */}
					<BentoCard accent className="p-6">
						<CardTitle number="02">Quelques réalisations</CardTitle>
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
												className="h-[70px] w-28 shrink-0 rounded-xl object-cover shadow-[3px_4px_0_#253c59] dark:shadow-[3px_4px_0_#0d1a29]"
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
														className="size-4 shrink-0 text-[#8c5a12] transition-transform group-hover:translate-x-0.5 dark:text-[#f2b45a]"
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
							<span className="text-[#253c59] underline-offset-4 group-hover/link:underline dark:text-[#f7ebd3]">
								Voir toutes les réalisations
							</span>
							<ArrowRight
								aria-hidden="true"
								className="size-4 text-[#8c5a12] transition-transform group-hover/link:translate-x-0.5 dark:text-[#f2b45a]"
							/>
						</Link>
					</BentoCard>

					{/* Liens secondaires */}
					<nav
						aria-label="Aller plus loin"
						className="flex flex-row items-center justify-center gap-6 whitespace-nowrap pt-1 text-sm font-semibold"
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
									Laisser un avis Google
								</span>
							</a>
						)}
						<Link
							to="/"
							onClick={() => track("site")}
							className="inline-flex items-center gap-1.5"
						>
							<span className={cn("underline underline-offset-4", TEXT)}>
								Visiter le site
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
