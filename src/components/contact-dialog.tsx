import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "#/components/ui/dialog";
import { ContactChannels } from "./contact-card";
import { ContactForm } from "./contact-form";
import { FreelanceStatusBadge } from "./freelance-status-badge";

// Fenêtre de contact des boutons seuls (hero, bouton Contact de l'en-tête…) :
// tous les moyens de me joindre au même endroit (rendez-vous, e-mail,
// réseaux) et le formulaire, comme la carte Contact du bas de l'accueil.
// Les paires de boutons (rendez-vous + devis) gardent leurs actions directes.

export function ContactDialog({
	open,
	onOpenChange,
	source,
	topic = "",
	title = "contact",
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	source: string;
	/** Sujet pré-rempli du formulaire */
	topic?: string;
	/** `projet` : « Discutons de votre projet. » (hero de l'accueil) */
	title?: "contact" | "projet";
}) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-h-[92svh] gap-8 overflow-x-hidden overflow-y-auto rounded-2xl border-[#d2c4a4] bg-[#faf5ec] p-5 sm:max-w-4xl sm:p-6 md:p-10 dark:border-[#1c2a3a] dark:bg-[#121e2a]">
				<div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
					<div className="flex min-w-0 flex-col gap-4">
						<FreelanceStatusBadge />
						{title === "projet" ? (
							<DialogTitle className="display-title flex flex-col text-3xl font-bold leading-tight md:text-4xl">
								<span className="text-[#253c59] dark:text-[#f7ebd3]">
									Discutons
								</span>
								<span className="text-[#a86d1a] dark:text-[#f2b45a]">
									de votre projet.
								</span>
							</DialogTitle>
						) : (
							<DialogTitle className="display-title text-3xl font-bold leading-tight md:text-4xl">
								<span className="text-[#253c59] dark:text-[#f7ebd3]">Me </span>
								<span className="text-[#a86d1a] dark:text-[#f2b45a]">
									contacter.
								</span>
							</DialogTitle>
						)}
						<DialogDescription className="font-medium leading-relaxed text-[#253c59]/80 dark:text-[#f7ebd3]/75">
							Un appel de 30 minutes, un e-mail ou quelques lignes dans le
							formulaire : choisissez ce qui vous arrange.
						</DialogDescription>
						<ContactChannels
							source={source}
							onBooking={() => onOpenChange(false)}
							className="pt-2"
						/>
					</div>
					<div className="flex min-w-0 flex-col gap-4">
						<ContactForm defaultTopic={topic} />
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
}
