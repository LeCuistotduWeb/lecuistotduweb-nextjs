import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "#/lib/utils";
import { INK, INK_SOFT, KICKER } from "./flyer";

// Briques des mini-démos des articles du blog : cadre
// blanc à ombre portée, boutons de choix en pilule, cases à cocher.

/** Cadre commun : sur-titre « Démo » ou « Exemple », titre, contenu, légende */
export function VisualFrame({
	kicker,
	title,
	caption,
	children,
	className,
}: {
	kicker?: string;
	title?: string;
	caption?: ReactNode;
	children: ReactNode;
	className?: string;
}) {
	return (
		<figure
			className={cn(
				"my-12 flex flex-col gap-6 rounded-3xl bg-white p-5 shadow-[6px_8px_0_#253c59] sm:p-8 dark:bg-[#1b314a] dark:shadow-[6px_8px_0_#0d1a29]",
				className,
			)}
		>
			{(kicker || title) && (
				<div className="flex flex-col gap-1.5">
					{kicker && (
						<p className={cn("flex items-center gap-2", KICKER)}>
							<span className="size-2 rounded-full bg-[#f2b45a]" />
							{kicker}
						</p>
					)}
					{title && (
						<p
							className={`display-title text-2xl leading-snug font-bold text-balance ${INK}`}
						>
							{title}
						</p>
					)}
				</div>
			)}
			{children}
			{caption && (
				<figcaption
					className={`border-t border-[#253c59]/10 pt-4 text-sm leading-relaxed font-medium dark:border-[#f7ebd3]/10 ${INK_SOFT}`}
				>
					{caption}
				</figcaption>
			)}
		</figure>
	);
}

/** Bouton à bascule en pilule (choix d'une formule, d'une étape…) */
export function Choice({
	active,
	onClick,
	children,
	className,
}: {
	active: boolean;
	onClick: () => void;
	children: ReactNode;
	className?: string;
}) {
	return (
		<button
			type="button"
			aria-pressed={active}
			onClick={onClick}
			className={cn(
				"cursor-pointer rounded-2xl border-2 px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3a13f]",
				active
					? "border-[#253c59] bg-[#253c59] text-[#f7ebd3] dark:border-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a]"
					: "border-[#253c59]/15 text-[#253c59] hover:border-[#253c59]/40 dark:border-[#f7ebd3]/20 dark:text-[#f7ebd3] dark:hover:border-[#f7ebd3]/50",
				className,
			)}
		>
			{children}
		</button>
	);
}

/** Case à cocher stylée */
export function CheckRow({
	checked,
	onChange,
	children,
	aside,
	disabled,
}: {
	checked: boolean;
	onChange: (checked: boolean) => void;
	children: ReactNode;
	aside?: ReactNode;
	disabled?: boolean;
}) {
	return (
		<label
			className={cn(
				"flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors",
				disabled
					? "cursor-default"
					: "cursor-pointer hover:bg-[#f7ebd3]/60 dark:hover:bg-[#253c59]",
			)}
		>
			<input
				type="checkbox"
				checked={checked}
				disabled={disabled}
				onChange={(event) => onChange(event.target.checked)}
				className="peer sr-only"
			/>
			<span
				aria-hidden="true"
				className={cn(
					"flex size-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#e3a13f]",
					checked
						? "border-[#253c59] bg-[#253c59] text-[#f2b45a] dark:border-[#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a]"
						: "border-[#253c59]/30 dark:border-[#f7ebd3]/40",
				)}
			>
				{checked && <Check className="size-4" />}
			</span>
			<span className={`flex-1 font-semibold ${INK}`}>{children}</span>
			{aside}
		</label>
	);
}
