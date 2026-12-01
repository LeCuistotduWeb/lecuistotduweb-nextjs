import { Link, useLocation } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { siteConfig } from "#/config";
import { LOCAL_PAGES } from "#/data/local-pages";
import { trackEvent } from "#/lib/analytics";
import { openConsentBanner } from "#/lib/consent";
import { cn } from "#/lib/utils";
import { StickyContactBar } from "./contact-actions";
import { ThemeToggle } from "./theme-toggle";

// Habillage commun des pages : en-tête des pages autonomes (pages locales,
// réalisations) et pied de page du site.

// short : libellé court en mobile, où la barre doit tenir dans 360 px
const NAV = [
	{ to: "/a-propos", hash: undefined, label: "À propos", short: "À propos" },
	{
		to: "/realisations",
		hash: undefined,
		label: "Réalisations",
		short: "Projets",
	},
	{ to: "/tarifs", hash: undefined, label: "Tarifs", short: "Tarifs" },
] as const;

const STRONG = "text-[#253c59] dark:text-white";
const FOOTER_LINK_DARK =
	"text-[#253c59]/80 underline-offset-4 group-hover:text-[#253c59] group-hover:underline dark:text-[#f7ebd3]/80 dark:group-hover:text-[#f7ebd3]";

/**
 * En-tête des pages autonomes (pages locales, réalisations) : barre en pilule
 * comme la nav de l'accueil, avatar + nom, page en cours en texte foncé, contact
 * en bouton rouge et choix du thème intégré.
 */
export function SiteHeader({ className }: { className?: string }) {
	const pathname = useLocation({ select: (location) => location.pathname });
	return (
		<header className={cn("mx-auto w-full px-4 pt-4 pb-2 md:pt-6", className)}>
			<div className="flex items-center justify-between gap-2 rounded-full border border-[#d2c4a4] bg-[#faf5ec]/80 p-1.5 shadow-sm backdrop-blur-md dark:border-[#253c59] dark:bg-[#172231]/80">
				<Link
					to="/"
					aria-label={`${siteConfig.alias}, accueil`}
					className="group flex shrink-0 items-center gap-2.5 rounded-full sm:pr-2"
				>
					<img
						src="/lcdw-avatar-300.webp"
						alt=""
						width={36}
						height={36}
						className="size-9 rounded-full bg-[#e6d3ae] ring-2 ring-[#e3a13f]/25 transition-transform duration-500 group-hover:-rotate-6"
					/>
					<span
						className={`display-title hidden text-lg font-bold sm:inline ${STRONG}`}
					>
						{siteConfig.alias}
					</span>
				</Link>
				<nav
					aria-label="Navigation principale"
					className="flex min-w-0 items-center gap-0.5 sm:gap-1"
				>
					<ul className="flex items-center text-[13px] font-semibold sm:gap-0.5 sm:text-sm">
						{NAV.map(({ to, hash, label, short }) => (
							<li key={label}>
								<Link
									to={to}
									hash={hash}
									activeOptions={{ exact: true, includeHash: true }}
									className="group block whitespace-nowrap px-[5px] py-2 min-[380px]:px-1.5 sm:px-3"
								>
									<span className="text-[#4a6a8a] transition-colors group-hover:text-[#253c59] group-data-[status=active]:text-[#253c59] dark:text-[#f7ebd3]/80 dark:group-hover:text-[#f2b45a] dark:group-data-[status=active]:text-[#f2b45a]">
										<span className="sm:hidden">{short}</span>
										<span className="max-sm:hidden">{label}</span>
									</span>
								</Link>
							</li>
						))}
					</ul>
					<Link
						to="/"
						hash="contact"
						onClick={() => trackEvent("click_header_contact")}
						className="whitespace-nowrap rounded-full bg-[#f2b45a] px-2.5 py-2 text-sm font-semibold sm:px-4 shadow-md shadow-[#e3a13f]/25 transition-colors hover:bg-[#e9a440]"
					>
						<span className="text-[#1b314a]">Contact</span>
					</Link>
					<span
						aria-hidden="true"
						className="mx-0.5 hidden h-5 w-px bg-[#d2c4a4] sm:block dark:bg-[#253c59]"
					/>
					<ThemeToggle variant="nav" />
				</nav>
			</div>
			{/* Boutons d'action toujours à portée (voir contact-actions.tsx) */}
			<StickyContactBar source={pathname} />
		</header>
	);
}

// Pages du site reprises dans le pied de page
const SITE_LINKS = [
	{ to: "/a-propos", hash: undefined, label: "À propos" },
	{ to: "/realisations", hash: undefined, label: "Réalisations" },
	{ to: "/", hash: "offre", label: "Offres" },
	{ to: "/tarifs", hash: undefined, label: "Tarifs" },
	{ to: "/cv", hash: undefined, label: "CV" },
	{ to: "/", hash: "contact", label: "Contact" },
] as const;

/**
 * Pied de page du site (accueil et pages locales) : nom, ville et contact
 * identiques à la fiche Google (cohérence NAP), et zones d'intervention
 * (maillage interne vers les pages locales).
 */
export function LocalFooter({
	wide = false,
	className,
}: {
	wide?: boolean;
	className?: string;
}) {
	const { local } = siteConfig;
	const groups = [
		{ label: "Par ville", items: LOCAL_PAGES.filter((p) => p.kind === "zone") },
		{
			label: "Par métier",
			items: LOCAL_PAGES.filter((p) => p.kind === "metier"),
		},
	];
	return (
		<footer
			className={cn(
				"mx-auto mt-16 flex w-full flex-col gap-10 border-t-2 border-[#253c59]/12 px-4 pt-12 pb-24 text-sm text-[#253c59]/75 sm:pb-8 dark:border-[#f7ebd3]/12 dark:text-[#f7ebd3]/75",
				wide ? "max-w-[110rem] md:px-8 lg:px-12" : "max-w-5xl",
				className,
			)}
		>
			<div className="grid gap-10 sm:grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.6fr)] md:gap-16">
				<div className="flex flex-col gap-3">
					<p
						className={`display-title text-2xl font-bold text-[#253c59] dark:text-[#f7ebd3]`}
					>
						{local.businessName}
					</p>
					<p className="max-w-xs leading-relaxed">
						{siteConfig.name}, développeur web indépendant à {local.city} (
						{local.department}, {local.region})
					</p>
					<a
						href={`mailto:${siteConfig.email}`}
						className="group w-fit font-semibold"
					>
						<span className="text-[#8c5a12] underline-offset-4 group-hover:underline dark:text-[#f2b45a]">
							{siteConfig.email}
						</span>
					</a>
					{local.googleBusinessUrl && (
						<a
							href={local.googleBusinessUrl}
							target="_blank"
							rel="noopener noreferrer"
							onClick={() => trackEvent("click_google_business")}
							className="group inline-flex w-fit items-center gap-1.5 font-semibold"
						>
							<MapPin
								aria-hidden="true"
								className="size-4 text-[#c98a2e] dark:text-[#f2b45a]"
							/>
							<span className="text-[#8c5a12] underline-offset-4 group-hover:underline dark:text-[#f2b45a]">
								Ma fiche et mes avis Google
							</span>
						</a>
					)}
				</div>
				<nav aria-labelledby="footer-site-title">
					<h2
						id="footer-site-title"
						className="text-xs font-semibold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]"
					>
						Le site
					</h2>
					<ul className="mt-4 flex flex-col gap-1.5">
						{SITE_LINKS.map(({ to, hash, label }) => (
							<li key={label}>
								<Link to={to} hash={hash} className="group font-medium">
									<span className={FOOTER_LINK_DARK}>{label}</span>
								</Link>
							</li>
						))}
					</ul>
				</nav>
				<nav
					aria-labelledby="footer-local-title"
					className="sm:col-span-2 md:col-span-1"
				>
					<h2
						id="footer-local-title"
						className="text-xs font-semibold uppercase tracking-widest text-[#8c5a12] dark:text-[#f2b45a]"
					>
						Près de chez vous : Vernon, Évreux et l'Eure
					</h2>
					<div className="mt-4 grid gap-6 sm:grid-cols-2">
						{groups.map(({ label, items }) => (
							<div key={label}>
								<p
									className={`font-semibold text-[#253c59] dark:text-[#f7ebd3]`}
								>
									{label}
								</p>
								<ul className="mt-2 flex flex-col gap-1.5">
									{items.map((p) => (
										<li key={p.path}>
											<Link to={p.path} className="group font-medium">
												<span className={FOOTER_LINK_DARK}>{p.label}</span>
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</nav>
			</div>
			<div className="flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
				<p>
					© {new Date().getFullYear()} {local.businessName} ·{" "}
					{siteConfig.shortUrl}
				</p>
				<ul className="flex flex-wrap gap-x-5 gap-y-2 font-medium">
					<li>
						<Link to="/mentions-legales" className="group">
							<span className={FOOTER_LINK_DARK}>Mentions légales</span>
						</Link>
					</li>
					<li>
						<Link to="/confidentialite" className="group">
							<span className={FOOTER_LINK_DARK}>Confidentialité</span>
						</Link>
					</li>
					<li>
						<button
							type="button"
							onClick={openConsentBanner}
							className="group cursor-pointer"
						>
							<span className={FOOTER_LINK_DARK}>Gérer les cookies</span>
						</button>
					</li>
				</ul>
			</div>
		</footer>
	);
}
