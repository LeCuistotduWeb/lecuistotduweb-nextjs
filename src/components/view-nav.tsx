import { Link } from "@tanstack/react-router";
import { useLayoutEffect, useRef, useState } from "react";
import { siteConfig } from "#/config";
import { useHideOnScroll } from "#/hooks/use-hide-on-scroll";
import { trackEvent } from "#/lib/analytics";
import { MAIN_NAV } from "#/lib/navigation";
import { cn } from "#/lib/utils";
import { getView, VIEWS, type ViewId, viewHash } from "#/lib/views";
import { KICKER, pad2 } from "./flyer";
import { MobileMenu } from "./site-nav";
import { ThemeToggle } from "./theme-toggle";

// Onglets de l'ordinateur, dans l'ordre de l'en-tête des autres pages :
// chapitres, puis Tarifs et Blog (pages), puis Contact. Le haut de page
// (Présentation) n'a pas d'onglet.
const CHAPTER_TABS = VIEWS.filter(
	(view) => view.id !== "accueil" && view.id !== "contact",
);
const CONTACT_TAB = VIEWS.filter((view) => view.id === "contact");
const PAGE_TABS = MAIN_NAV.filter(
	(link) => link.to === "/tarifs" || link.to === "/blog",
);

const FOCUS =
	"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#253c59] dark:focus-visible:outline-[#f7ebd3]";
const BAR =
	"rounded-full border border-[#d2c4a4] dark:border-[#253c59] bg-[#faf5ec]/90 dark:bg-[#172231]/90 backdrop-blur-md shadow-sm";

// Indicateur de chapitre : la pilule suit le chapitre en cours au scroll et
// glisse d'un onglet à l'autre. Un clic navigue vers la route du chapitre, le
// layout se charge du défilement. En mobile, les onglets défilent
// horizontalement si la place manque (l'onglet actif est recentré) et le
// bouton de thème reste épinglé à droite, après un séparateur.
// En mobile, la même barre que les autres pages (avatar, burger, thème) : le nom du chapitre en cours s'affiche à côté de l'avatar, et les
// chapitres passent dans le menu, avant Services et les pages du site.
export function ViewNav({
	current,
	onReselect,
}: {
	current: ViewId;
	/** Clic sur le chapitre dont la route est déjà active */
	onReselect: (view: ViewId) => void;
}) {
	const listRef = useRef<HTMLUListElement>(null);
	const [pill, setPill] = useState<{ left: number; width: number } | null>(
		null,
	);

	const select = (view: ViewId) => (e: React.MouseEvent) => {
		trackEvent("select_view", { view });
		// Chapitre déjà affiché : pas de navigation, on y re-défile
		if (view === current) {
			e.preventDefault();
			onReselect(view);
		}
	};
	const index = VIEWS.findIndex((v) => v.id === current);

	// La barre se cache quand on descend et revient dès qu'on
	// remonte (toujours visible en haut de page et menu ouvert).
	const [menuOpen, setMenuOpen] = useState(false);
	const [hidden, setHidden] = useHideOnScroll();

	useLayoutEffect(() => {
		function measure() {
			const list = listRef.current;
			// Mesure le <li> : il est `relative` (au-dessus de la pilule), donc
			// l'offsetLeft du lien serait relatif à lui et vaudrait 0.
			const item = list?.querySelector<HTMLElement>(
				`[data-view="${current}"]`,
			)?.parentElement;
			// Présentation n'a pas d'onglet sur ordinateur : pas de pilule
			if (!list || !item) {
				setPill(null);
				return;
			}
			setPill({ left: item.offsetLeft, width: item.offsetWidth });
			// Recentre l'onglet actif quand la liste déborde (mobile)
			if (list.scrollWidth > list.clientWidth) {
				list.scrollTo({
					left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
					behavior: "smooth",
				});
			}
		}
		measure();
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, [current]);

	const renderView = (view: (typeof VIEWS)[number]) => {
		const active = view.id === current;
		return (
			<li key={view.id} className="relative shrink-0">
				<Link
					to="/"
					hash={viewHash(view.id)}
					data-view={view.id}
					activeOptions={{ exact: true, includeHash: true }}
					resetScroll={false}
					hashScrollIntoView={false}
					onClick={select(view.id)}
					className={cn(
						"flex items-center justify-center rounded-full px-3.5 py-1.5 text-center text-sm lg:px-5 lg:py-2 lg:text-[0.9375rem] font-semibold whitespace-nowrap transition-colors",
						// Avant la mesure (rendu serveur), la pilule est le fond du lien
						active && !pill && "bg-[#253c59] dark:bg-[#f7ebd3]",
						!active && "hover:bg-[#e6d3ae]/70 dark:hover:bg-[#f7ebd3]/15",
					)}
				>
					<span
						className={cn(
							"relative transition-colors duration-300",
							active
								? "text-white dark:text-[#1b314a]"
								: "text-[#4a6a8a] dark:text-[#f7ebd3]/80",
						)}
					>
						{view.label}
					</span>
				</Link>
			</li>
		);
	};

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: ne fait que réafficher la barre quand le focus clavier y entre
		<div
			onFocus={() => setHidden(false)}
			className={cn(
				"sticky top-3 z-30 mb-3 flex justify-center transition-[translate] duration-300 ease-out motion-reduce:transition-none md:mb-4",
				hidden && !menuOpen && "-translate-y-[calc(100%+1rem)]",
			)}
		>
			{/* Mobile */}
			<div
				className={cn(
					"relative flex w-full items-center gap-1 p-1.5 sm:hidden",
					BAR,
				)}
			>
				<Link
					to="/"
					onClick={select("accueil")}
					// Le nom accessible reprend le texte visible (chapitre en cours)
					aria-label={`${pad2(index)} ${getView(current).label}, ${siteConfig.alias}`}
					className={cn(
						"group flex min-w-0 flex-1 items-center gap-2.5 rounded-full",
						FOCUS,
					)}
				>
					<img
						src="/lcdw-avatar-300.webp"
						alt=""
						width={36}
						height={36}
						className="size-9 shrink-0 rounded-full bg-[#e6d3ae] ring-2 ring-[#e3a13f]/25"
					/>
					{/* Chapitre en cours (annoncé par le lien actif du menu) */}
					<span aria-hidden="true" className="min-w-0 truncate">
						<span className={KICKER}>{pad2(index)}</span>{" "}
						<span className="text-sm font-semibold text-[#253c59] dark:text-[#f7ebd3]">
							{getView(current).label}
						</span>
					</span>
				</Link>
				<MobileMenu
					className="shrink-0"
					links={MAIN_NAV}
					onOpenChange={setMenuOpen}
					before={(close) => (
						<div className="mb-2 border-b border-[#253c59]/12 px-1 pt-1 pb-3 dark:border-[#f7ebd3]/12">
							<p id="nav-chapitres" className={`px-2.5 pb-1 ${KICKER}`}>
								Sur cette page
							</p>
							<ul aria-labelledby="nav-chapitres" className="flex flex-col">
								{VIEWS.map((view, i) => (
									<li key={view.id}>
										<Link
											to="/"
											hash={viewHash(view.id)}
											resetScroll={false}
											hashScrollIntoView={false}
											activeOptions={{ exact: true, includeHash: true }}
											onClick={(e) => {
												select(view.id)(e);
												close();
											}}
											className={cn(
												"group flex items-baseline gap-3 rounded-2xl px-2.5 py-2 transition-colors hover:bg-[#f7ebd3]/70 data-[status=active]:bg-[#f7ebd3]/70 dark:hover:bg-[#f7ebd3]/10 dark:data-[status=active]:bg-[#f7ebd3]/10",
												FOCUS,
											)}
										>
											<span className="w-5 text-xs font-bold tabular-nums text-[#8c5a12] dark:text-[#f2b45a]">
												{pad2(i)}
											</span>
											<span className="text-base font-semibold text-[#253c59]/85 group-data-[status=active]:text-[#253c59] dark:text-[#f7ebd3]/85 dark:group-data-[status=active]:text-[#f2b45a]">
												{view.label}
											</span>
										</Link>
									</li>
								))}
							</ul>
						</div>
					)}
				/>
				<ThemeToggle variant="nav" />
			</div>

			{/* Desktop */}
			<nav
				aria-label="Chapitres"
				className={cn(
					"hidden max-w-full items-center p-1 sm:flex lg:p-1.5",
					BAR,
				)}
			>
				<ul
					ref={listRef}
					className="relative flex min-w-0 flex-1 gap-1 overflow-x-auto rounded-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
				>
					{pill && (
						<li
							aria-hidden="true"
							className="pointer-events-none absolute inset-y-0 rounded-full bg-[#253c59] dark:bg-[#f7ebd3] transition-[left,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
							style={{ left: pill.left, width: pill.width }}
						/>
					)}
					{CHAPTER_TABS.map(renderView)}
					{PAGE_TABS.map((link) => (
						<li key={link.to} className="relative shrink-0">
							<Link
								to={link.to}
								className={cn(
									"group flex rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors hover:bg-[#e6d3ae]/70 lg:px-5 lg:py-2 lg:text-[0.9375rem] dark:hover:bg-[#f7ebd3]/15",
									FOCUS,
								)}
							>
								{/* Couleur sur le span : la règle globale `a` l'emporte sur le lien */}
								<span className="text-[#4a6a8a] transition-colors group-hover:text-[#253c59] dark:text-[#f7ebd3]/80 dark:group-hover:text-[#f2b45a]">
									{link.label}
								</span>
							</Link>
						</li>
					))}
					{CONTACT_TAB.map(renderView)}
				</ul>
				<span
					aria-hidden="true"
					className="mx-1.5 h-5 w-px shrink-0 bg-[#d2c4a4] dark:bg-[#253c59]"
				/>
				<ThemeToggle variant="nav" />
			</nav>
		</div>
	);
}
