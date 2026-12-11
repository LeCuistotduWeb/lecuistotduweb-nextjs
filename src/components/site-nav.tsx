import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import { trackEvent } from "#/lib/analytics";
import {
	CONTACT_LINK,
	MAIN_NAV,
	type NavLink,
	OFFERS_LINK,
	SERVICE_GROUPS,
	type ServiceLink,
} from "#/lib/navigation";
import { cn } from "#/lib/utils";
import { IconDot, KICKER } from "./flyer";

// Menus de navigation : sous-menu « Services » (desktop, au survol, au clic
// et au clavier) et menu mobile (burger, « Services » en accordéon). Les liens
// viennent de src/lib/navigation.ts. Les panneaux restent dans le HTML même
// fermés (attribut `hidden`) pour que les moteurs suivent les liens.
// Le style global `a { color }` n'est pas dans un layer : la couleur du texte
// des liens est portée par un <span> interne.

const FOCUS =
	"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#253c59] dark:focus-visible:outline-[#f7ebd3]";
const PANEL =
	"rounded-3xl border border-[#253c59]/8 bg-white shadow-[0_18px_40px_-20px_rgba(37,60,89,0.45)] dark:border-[#f7ebd3]/8 dark:bg-[#253c59]";

const CONTACT_CTA = cn(
	"flex w-full items-center justify-center rounded-full bg-[#f2b45a] px-4 py-3 font-semibold shadow-md shadow-[#e3a13f]/25 transition-colors hover:bg-[#e9a440]",
	FOCUS,
);

const SERVICE_PATHS = SERVICE_GROUPS.flatMap((g) => g.items.map((i) => i.to));

function useIsServicePage() {
	const pathname = useLocation({ select: (l) => l.pathname });
	return SERVICE_PATHS.includes(pathname);
}

function ServiceItem({
	link,
	onNavigate,
	compact = false,
}: {
	link: ServiceLink;
	onNavigate: () => void;
	compact?: boolean;
}) {
	const Icon = link.icon;
	return (
		<Link
			to={link.to}
			onClick={() => {
				trackEvent("click_nav_service", { to: link.to });
				onNavigate();
			}}
			className={cn(
				"group/item flex gap-3 rounded-2xl transition-colors hover:bg-[#f7ebd3]/70 data-[status=active]:bg-[#f7ebd3]/70 dark:hover:bg-[#f7ebd3]/10 dark:data-[status=active]:bg-[#f7ebd3]/10",
				compact ? "items-center px-2.5 py-1.5" : "items-start p-2.5",
				FOCUS,
			)}
		>
			<IconDot className="size-9 transition-transform duration-300 group-hover/item:-rotate-6 [&_svg]:size-4">
				<Icon />
			</IconDot>
			<span className="flex min-w-0 flex-col gap-0.5">
				<span className="text-sm font-semibold text-[#253c59] dark:text-[#f7ebd3]">
					{link.label}
				</span>
				{!compact && (
					<span className="text-xs leading-snug font-medium text-[#253c59]/75 dark:text-[#f7ebd3]/75">
						{link.text}
					</span>
				)}
			</span>
		</Link>
	);
}

function ServiceGroups({
	onNavigate,
	compact = false,
}: {
	onNavigate: () => void;
	compact?: boolean;
}) {
	return (
		<div
			className={cn(
				"grid gap-5",
				!compact && "grid-cols-2 gap-x-3",
				compact && "sm:grid-cols-2",
			)}
		>
			{SERVICE_GROUPS.map((group) => (
				<div
					key={group.id}
					className={cn(
						"flex flex-col gap-1",
						// « Sur mesure » : un seul lien, sur toute la largeur du panneau
						group.id === "app" && (compact ? "sm:col-span-2" : "col-span-2"),
					)}
				>
					<p id={`nav-group-${group.id}`} className={`px-2.5 ${KICKER}`}>
						{group.label}
					</p>
					<ul
						aria-labelledby={`nav-group-${group.id}`}
						className="flex flex-col"
					>
						{group.items.map((link) => (
							<li key={link.to}>
								<ServiceItem
									link={link}
									onNavigate={onNavigate}
									compact={compact}
								/>
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}

/**
 * Entrée « Services » avec son sous-menu (desktop) : s'ouvre au survol de la
 * souris, au clic et au clavier (Entrée, Espace, flèche bas) ; Échap, un clic
 * à l'extérieur ou la sortie du focus le referment.
 */
export function ServicesMenu({
	className,
	buttonClassName,
	align = "center",
}: {
	className?: string;
	buttonClassName?: string;
	/** Alignement du panneau sous le bouton */
	align?: "center" | "end";
}) {
	const [open, setOpen] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
		undefined,
	);
	const panelId = useId();
	const active = useIsServicePage();
	const hoverOpened = useRef(false);

	const close = useCallback(() => {
		hoverOpened.current = false;
		clearTimeout(closeTimer.current);
		setOpen(false);
	}, []);

	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) close();
		};
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				close();
				buttonRef.current?.focus();
			}
		};
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [open, close]);

	useEffect(() => () => clearTimeout(closeTimer.current), []);

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: le survol ne fait que doubler le bouton, accessible au clavier
		<div
			ref={rootRef}
			className={cn("relative", className)}
			onPointerEnter={(event) => {
				if (event.pointerType !== "mouse") return;
				clearTimeout(closeTimer.current);
				if (!open) hoverOpened.current = true;
				setOpen(true);
			}}
			onPointerLeave={(event) => {
				if (event.pointerType !== "mouse") return;
				closeTimer.current = setTimeout(close, 180);
			}}
			onBlur={(event) => {
				if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
					close();
				}
			}}
		>
			<button
				ref={buttonRef}
				type="button"
				aria-expanded={open}
				aria-haspopup="true"
				aria-controls={panelId}
				onClick={() => {
					clearTimeout(closeTimer.current);
					// Ouvert au survol : le clic qui suit le garde ouvert
					if (hoverOpened.current) {
						hoverOpened.current = false;
						setOpen(true);
						return;
					}
					setOpen((value) => !value);
				}}
				onKeyDown={(event) => {
					if (event.key !== "ArrowDown") return;
					event.preventDefault();
					setOpen(true);
					requestAnimationFrame(() =>
						document
							.getElementById(panelId)
							?.querySelector<HTMLElement>("a")
							?.focus(),
					);
				}}
				className={cn(
					"group flex cursor-pointer items-center gap-1 rounded-full text-sm font-semibold transition-colors lg:text-[0.9375rem]",
					FOCUS,
					buttonClassName,
				)}
			>
				<span
					className={cn(
						"transition-colors group-hover:text-[#253c59] dark:group-hover:text-[#f2b45a]",
						open || active
							? "text-[#253c59] dark:text-[#f2b45a]"
							: "text-[#4a6a8a] dark:text-[#f7ebd3]/80",
					)}
				>
					Services
				</span>
				<ChevronDown
					aria-hidden="true"
					className={cn(
						"size-4 text-[#c98a2e] transition-transform dark:text-[#f2b45a] duration-300",
						open && "rotate-180",
					)}
				/>
			</button>
			<div
				id={panelId}
				hidden={!open}
				className={cn(
					"absolute top-full z-50 pt-3",
					align === "center" ? "left-1/2 -translate-x-1/2" : "right-0",
				)}
			>
				<div className={cn("w-[36rem] p-4", PANEL)}>
					<ServiceGroups onNavigate={close} />
					<div className="mt-3 flex items-center justify-between gap-4 border-t border-[#253c59]/12 px-2.5 pt-3 dark:border-[#f7ebd3]/12">
						<p className="text-xs font-medium text-[#253c59]/75 dark:text-[#f7ebd3]/75">
							Rencontrons-nous à Vernon ou à Paris, ou échangeons en
							visioconférence.
						</p>
						<Link
							to={OFFERS_LINK.to}
							hash={OFFERS_LINK.hash}
							onClick={close}
							className={cn(
								"group/link inline-flex shrink-0 items-center gap-1.5 rounded-full text-sm font-semibold",
								FOCUS,
							)}
						>
							<span className="text-[#8c5a12] dark:text-[#f2b45a]">
								Toutes les offres
							</span>
							<ArrowRight
								aria-hidden="true"
								className="size-4 text-[#8c5a12] transition-transform group-hover/link:translate-x-0.5 dark:text-[#f2b45a]"
							/>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}

/**
 * Menu mobile : bouton burger dans la pilule de l'en-tête, panneau déroulé
 * en dessous, « Services » en accordéon. `before` ajoute une section en tête
 * du panneau (les chapitres sur l'accueil).
 */
export function MobileMenu({
	className,
	before,
	links = [...MAIN_NAV, OFFERS_LINK],
	onOpenChange,
	onContact,
}: {
	className?: string;
	before?: (close: () => void) => ReactNode;
	onOpenChange?: (open: boolean) => void;
	/** « Me contacter » : action à la place du lien vers le chapitre Contact
	 *  de l'accueil (modale de formulaire sur les autres pages) */
	onContact?: () => void;
	/** Pages listées après « Services » */
	links?: NavLink[];
}) {
	const [open, setOpen] = useState(false);
	const [servicesOpen, setServicesOpen] = useState(false);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const panelId = useId();
	const servicesId = useId();
	const active = useIsServicePage();

	useEffect(() => onOpenChange?.(open), [open, onOpenChange]);

	const close = useCallback(() => setOpen(false), []);

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setOpen(false);
				buttonRef.current?.focus();
			}
		};
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [open]);

	const rowClass = cn(
		"flex w-full items-center justify-between rounded-2xl px-3 py-3 text-base font-semibold transition-colors hover:bg-[#f7ebd3]/70 dark:hover:bg-[#f7ebd3]/10",
		FOCUS,
	);

	return (
		<div className={className}>
			<button
				ref={buttonRef}
				type="button"
				aria-expanded={open}
				aria-controls={panelId}
				aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
				onClick={() => setOpen((value) => !value)}
				className={cn(
					"flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#e6d3ae]/70 dark:hover:bg-[#f7ebd3]/15",
					FOCUS,
				)}
			>
				{open ? (
					<X
						aria-hidden="true"
						className="size-5 text-[#253c59] dark:text-[#f7ebd3]"
					/>
				) : (
					<Menu
						aria-hidden="true"
						className="size-5 text-[#253c59] dark:text-[#f7ebd3]"
					/>
				)}
			</button>
			<nav
				id={panelId}
				aria-label="Menu"
				hidden={!open}
				className={cn(
					"absolute inset-x-0 top-full z-50 mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto overscroll-contain p-2",
					PANEL,
				)}
			>
				{before?.(close)}
				<ul className="flex flex-col">
					<li>
						<button
							type="button"
							aria-expanded={servicesOpen}
							aria-controls={servicesId}
							onClick={() => setServicesOpen((value) => !value)}
							className={cn(rowClass, "cursor-pointer")}
						>
							<span
								className={
									active || servicesOpen
										? "text-[#253c59] dark:text-[#f2b45a]"
										: "text-[#253c59]/85 dark:text-[#f7ebd3]/85"
								}
							>
								Services
							</span>
							<ChevronDown
								aria-hidden="true"
								className={cn(
									"size-5 text-[#c98a2e] transition-transform dark:text-[#f2b45a] duration-300",
									servicesOpen && "rotate-180",
								)}
							/>
						</button>
						<div
							id={servicesId}
							hidden={!servicesOpen}
							className="px-1 pt-1 pb-3"
						>
							<ServiceGroups onNavigate={close} compact />
						</div>
					</li>
					{links.map((link) => (
						<li key={link.label}>
							<Link
								to={link.to}
								hash={link.hash}
								onClick={close}
								activeOptions={{ exact: true, includeHash: true }}
								className={cn("group", rowClass)}
							>
								<span className="text-[#253c59]/85 group-data-[status=active]:text-[#253c59] dark:text-[#f7ebd3]/85 dark:group-data-[status=active]:text-[#f2b45a]">
									{link.label}
								</span>
							</Link>
						</li>
					))}
				</ul>
				<div className="mt-2 border-t border-[#253c59]/12 p-2 pt-4 dark:border-[#f7ebd3]/12">
					{onContact ? (
						<button
							type="button"
							aria-haspopup="dialog"
							onClick={() => {
								trackEvent("click_header_contact");
								close();
								onContact();
							}}
							className={cn("cursor-pointer", CONTACT_CTA)}
						>
							<span className="text-[#1b314a]">Me contacter</span>
						</button>
					) : (
						<Link
							to={CONTACT_LINK.to}
							hash={CONTACT_LINK.hash}
							resetScroll={false}
							hashScrollIntoView={false}
							onClick={() => {
								trackEvent("click_header_contact");
								close();
							}}
							className={CONTACT_CTA}
						>
							<span className="text-[#1b314a]">Me contacter</span>
						</Link>
					)}
				</div>
			</nav>
		</div>
	);
}
