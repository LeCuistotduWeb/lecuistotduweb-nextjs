import { BriefcaseBusiness, CalendarDays, Check, MapPin } from "lucide-react";
import { useState } from "react";
import { SECONDARY_OFFERS } from "#/data/offers";
import { trackEvent } from "#/lib/analytics";
import { bookingUrl, openBooking } from "#/lib/booking";
import { Reveal } from "#/lib/scroll-animations/react";
import { QuoteDialog } from "./contact-actions";
import { Spotlight, trackSpotlight } from "./spotlight";

// Carte de la page Développeur React / Node.js (équipes tech, ESN) : l'offre
// de renfort fullstack, avec ses preuves (expérience, références, formats).

const PATH = "/developpeur-react-node";
const RENFORT = SECONDARY_OFFERS[0];
const REFERENCES = RENFORT.references?.split(" · ") ?? [];

// Le dernier point (lieu de travail) est repris dans le panneau de droite
const BENEFITS = RENFORT.benefits.filter(
	(benefit) => !benefit.startsWith("À distance"),
);

const FORMATS = [
	{ icon: BriefcaseBusiness, label: "CDI, CDD, freelance ou régie via ESN" },
	{ icon: MapPin, label: "Sur site à Paris ou Rouen, ou à distance" },
];

export function RenfortCard() {
	const [contactOpen, setContactOpen] = useState(false);
	return (
		<section
			aria-labelledby="renfort-title"
			onPointerMove={trackSpotlight}
			className="group relative isolate grid gap-10 overflow-hidden rounded-2xl bg-[#253c59] p-8 shadow-[8px_10px_0_#1b314a] md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:p-12 dark:bg-[#1b314a] dark:shadow-none dark:ring-1 dark:ring-[#f2b45a]/30"
		>
			<Spotlight color="rgba(227, 161, 63, 0.22)" />
			{/* Anneaux décoratifs du flyer */}
			<div
				aria-hidden="true"
				className="absolute -right-24 -bottom-24 -z-10 size-72 rounded-full bg-[#1b314a] dark:bg-[#253c59]"
			/>

			<div className="flex flex-col gap-6">
				<div className="flex flex-col gap-3">
					<p className="text-xs font-bold uppercase tracking-widest text-[#f2b45a]">
						Régie · Fullstack
					</p>
					<h3
						id="renfort-title"
						className="display-title text-3xl font-bold leading-tight text-[#f7ebd3] md:text-4xl"
					>
						{RENFORT.title}
					</h3>
					<p className="max-w-xl font-medium leading-relaxed text-[#f7ebd3]/80">
						{RENFORT.text}
					</p>
				</div>
				<ul className="flex flex-col gap-3">
					{BENEFITS.map((benefit, index) => (
						<Reveal
							as="li"
							key={benefit}
							variant="rise"
							delay={200 + index * 110}
							className="flex gap-3 text-[#f7ebd3]"
						>
							<span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#f2b45a]">
								<Check aria-hidden="true" className="size-3.5 text-[#1b314a]" />
							</span>
							{benefit}
						</Reveal>
					))}
				</ul>
				<div className="mt-auto flex flex-wrap gap-3 pt-2">
					{bookingUrl && (
						<a
							href={bookingUrl}
							target="_blank"
							rel="noopener noreferrer"
							onClick={(event) => openBooking(event, PATH)}
							className="inline-flex items-center gap-2 rounded-full bg-[#f2b45a] px-5 py-2.5 font-bold transition-colors hover:bg-[#f7c97f]"
						>
							<CalendarDays
								aria-hidden="true"
								className="size-4 text-[#1b314a]"
							/>
							<span className="text-[#1b314a]">Discutons de votre projet</span>
						</a>
					)}
					<button
						type="button"
						aria-haspopup="dialog"
						onClick={() => {
							setContactOpen(true);
							trackEvent("open_quote_dialog", { page: PATH });
						}}
						className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#f7ebd3]/40 px-5 py-2.5 font-semibold transition-colors hover:border-[#f7ebd3] hover:bg-[#f7ebd3]/10"
					>
						<span className="text-[#f7ebd3]">Écrire un message</span>
					</button>
					{contactOpen && (
						<QuoteDialog
							open={contactOpen}
							onOpenChange={setContactOpen}
							topic={RENFORT.title}
							variant="contact"
						/>
					)}
				</div>
			</div>

			{/* Preuves : expérience, références, format */}
			<div className="flex flex-col gap-6 rounded-2xl bg-[#1b314a]/70 p-6 ring-1 ring-[#f7ebd3]/10 md:p-8 dark:bg-[#253c59]/60">
				<p className="flex items-baseline gap-3">
					<span className="display-title text-5xl font-bold whitespace-nowrap text-[#f2b45a] md:text-6xl">
						8 ans
					</span>
					<span className="font-medium leading-snug text-[#f7ebd3]/80">
						sur des produits
						<br />à fort trafic
					</span>
				</p>
				<div className="flex flex-col gap-3 border-t border-[#f7ebd3]/15 pt-5">
					<p className="text-xs font-bold uppercase tracking-widest text-[#f7ebd3]/60">
						Références
					</p>
					<ul className="flex flex-wrap gap-2">
						{REFERENCES.map((reference) => (
							<li
								key={reference}
								className="rounded-full border border-[#f2b45a]/40 px-3 py-1 text-sm font-semibold text-[#f2b45a]"
							>
								{reference}
							</li>
						))}
					</ul>
				</div>
				<ul className="flex flex-col gap-3 border-t border-[#f7ebd3]/15 pt-5 text-sm font-medium text-[#f7ebd3]">
					{FORMATS.map(({ icon: Icon, label }) => (
						<li key={label} className="flex items-center gap-2.5">
							<Icon aria-hidden="true" className="size-4 text-[#f2b45a]" />
							{label}
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
