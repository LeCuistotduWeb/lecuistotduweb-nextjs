import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	Award,
	Handshake,
	MapPin,
	MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { siteConfig } from "#/config";
import { trackEvent } from "#/lib/analytics";
import {
	Reveal,
	RevealWords,
	useParallax,
} from "#/lib/scroll-animations/react";
import { cn } from "#/lib/utils";
import { ContactDialog } from "./contact-dialog";
import { FreelanceStatusBadge } from "./freelance-status-badge";
import { OrbitAvatar } from "./orbit-avatar";

// Hero de l'accueil, dans l'esprit du flyer : fond uni (crème / bleu nuit
// selon le thème), titre empilé crème / jaune, avatar orbital (cible du
// vol de l'avatar à la fin de l'écran de chargement) et pastilles flottantes.
// Sous le bouton de rendez-vous, un lien discret mène les recruteurs et les
// ESN vers leur page dédiée.

const CHIPS = [
	{
		icon: Award,
		label: "8 ans d'expérience",
		className: "top-[10%] -left-[14%]",
	},
	{
		icon: MapPin,
		label: `${siteConfig.local.city} (27)`,
		className: "top-[40%] -right-[14%]",
	},
	{
		icon: Handshake,
		label: "Un seul interlocuteur",
		className: "bottom-[8%] -left-[10%]",
	},
];

export function HomeHero() {
	const avatarParallax = useParallax<HTMLDivElement>(-0.08);
	const [contactOpen, setContactOpen] = useState(false);

	return (
		<div className="mx-auto grid w-full max-w-7xl items-center gap-12 py-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 lg:gap-16">
			<div className="flex flex-col gap-6 md:gap-8">
				<Reveal variant="fade" delay={100}>
					<FreelanceStatusBadge />
				</Reveal>
				<h1 className="@container flex flex-col gap-4">
					<Reveal
						as="span"
						variant="fade"
						delay={150}
						className="text-sm font-bold uppercase tracking-widest text-[#8c5a12] md:text-base dark:text-[#f2b45a]"
					>
						{siteConfig.name} · Développeur web indépendant à{" "}
						{siteConfig.local.city}
					</Reveal>
					<span className="display-title flex flex-col font-bold leading-[1.02] text-balance text-[min(3rem,9.6cqi)] md:text-[min(3.75rem,10.5cqi)] lg:text-[min(4.75rem,10.5cqi)] 2xl:text-[min(6rem,10.5cqi)]">
						<RevealWords
							as="span"
							text="Votre projet web,"
							delay={250}
							className="whitespace-nowrap text-[#253c59] dark:text-[#f7ebd3]"
						/>
						<RevealWords
							as="span"
							text="cuisiné sur mesure."
							delay={450}
							className="whitespace-nowrap text-[#a86d1a] dark:text-[#f2b45a]"
						/>
					</span>
				</h1>
				<Reveal
					as="p"
					variant="rise"
					delay={600}
					className="max-w-2xl text-lg font-medium leading-relaxed text-[#253c59]/80 md:text-xl dark:text-[#f7ebd3]/85"
				>
					Commerçants, artisans, TPE et PME : je crée votre site ou votre
					application web, clair, rapide et bien placé sur Google, du premier
					échange à la mise en ligne.
				</Reveal>
				<Reveal
					variant="rise"
					delay={750}
					className="flex flex-col items-start gap-5"
				>
					<button
						type="button"
						aria-haspopup="dialog"
						onClick={() => {
							setContactOpen(true);
							trackEvent("open_contact_dialog", { source: "hero" });
						}}
						className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f2b45a] px-6 py-3 font-bold shadow-[0_6px_0_#253c59] dark:shadow-[0_6px_0_#16263a] transition-colors hover:bg-[#f7c97f] sm:w-auto"
					>
						<MessageCircle
							aria-hidden="true"
							className="size-4 text-[#1b314a]"
						/>
						<span className="text-[#1b314a]">Discutons de votre projet</span>
					</button>
					<Link
						to="/developpeur-react-node"
						onClick={() => trackEvent("click_hero_recruiting")}
						className="group inline-flex items-center gap-1.5 text-sm font-semibold"
					>
						<span className="text-[#253c59]/70 dark:text-[#f7ebd3]/70">
							Vous recrutez ?
						</span>
						<span className="text-[#8c5a12] underline decoration-[#f2b45a] decoration-2 underline-offset-4 dark:text-[#f2b45a]">
							Mon profil de développeur React / Node.js
						</span>
						<ArrowRight
							aria-hidden="true"
							className="size-4 text-[#8c5a12] transition-transform group-hover:translate-x-0.5 dark:text-[#f2b45a]"
						/>
					</Link>
				</Reveal>
				{contactOpen && (
					<ContactDialog
						open={contactOpen}
						onOpenChange={setContactOpen}
						source="hero"
						title="projet"
					/>
				)}
			</div>

			<div className="relative order-first flex justify-center md:order-none">
				<div
					aria-hidden="true"
					className="absolute top-1/2 left-1/2 size-[110%] max-w-[34rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,#f2535333,transparent_65%)] blur-2xl"
				/>
				<div ref={avatarParallax} className="relative">
					{/* Pas de révélation : l'avatar de l'écran de chargement atterrit ici */}
					<div data-avatar-target>
						<OrbitAvatar
							size={380}
							text="LE CUISTOT DU WEB"
							repeat={2}
							className="max-md:size-56! md:max-lg:size-80!"
						/>
					</div>
					<ul aria-hidden="true" className="hidden xl:block">
						{CHIPS.map(({ icon: Icon, label, className }, index) => (
							<li
								key={label}
								className={cn(
									"absolute flex items-center gap-2 whitespace-nowrap rounded-full border border-[#d2c4a4] bg-[#faf5ec]/90 px-4 py-2 text-sm font-semibold text-[#253c59] shadow-lg shadow-[#253c59]/10 backdrop-blur-sm animate-[hero-float_6s_ease-in-out_infinite] motion-reduce:animate-none dark:border-[#253c59] dark:bg-[#172231]/90 dark:text-white",
									className,
								)}
								style={{ animationDelay: `${index * -1.5}s` }}
							>
								<Icon className="size-4 text-[#f25353]" />
								{label}
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
