import { useId } from "react";
import { cn } from "#/lib/utils";

// Sceau de la carte de visite : disque bleu nuit, texte en cercle et avatar
// sur son disque jaune au centre (proportions de la carte Figma).
const AVATAR_RATIO = 0.68;
// Rayon du chemin du texte dans le viewBox 200 (entre l'avatar et le bord)
const TEXT_RADIUS = 83;
const ORBIT_LENGTH = 2 * Math.PI * TEXT_RADIUS;

export const SEAL_TEXT = "LE CUISTOT DU WEB • DÉVELOPPEUR WEB INDÉPENDANT";

export function OrbitAvatar({
	size = 176,
	text = SEAL_TEXT,
	repeat = 1,
	ring = false,
	className,
}: {
	size?: number;
	text?: string;
	/** Nombre de répétitions du texte sur l'anneau (moins si le texte est long) */
	repeat?: number;
	/** Anneau jaune autour du sceau, comme sur le flyer */
	ring?: boolean;
	className?: string;
}) {
	const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
	const orbitId = `orbit-${uid}`;
	const avatarSize = size * AVATAR_RATIO;

	return (
		<div
			className={cn("relative shrink-0", className)}
			style={{ width: size, height: size }}
		>
			{ring && (
				<span
					aria-hidden="true"
					className="absolute -inset-[7%] rounded-full border-[3px] border-[#f2b45a] md:border-4"
				/>
			)}
			<svg
				viewBox="0 0 200 200"
				className="absolute inset-0 h-full w-full"
				aria-hidden="true"
			>
				<circle cx="100" cy="100" r="100" fill="#2e4a6b" />
				<g
					className="animate-orbit"
					style={{
						animationDuration: "40s",
						transformBox: "view-box",
						transformOrigin: "100px 100px",
					}}
				>
					<defs>
						<path
							id={orbitId}
							d={`M 100,100 m -${TEXT_RADIUS},0 a ${TEXT_RADIUS},${TEXT_RADIUS} 0 1,1 ${2 * TEXT_RADIUS},0 a ${TEXT_RADIUS},${TEXT_RADIUS} 0 1,1 -${2 * TEXT_RADIUS},0`}
							fill="none"
						/>
					</defs>
					<text
						fontSize="10.5"
						fontWeight="700"
						fill="#f25353"
						dominantBaseline="central"
					>
						<textPath
							href={`#${orbitId}`}
							// L'espacement des lettres s'ajuste pour que le texte fasse tout le tour
							textLength={ORBIT_LENGTH}
							lengthAdjust="spacing"
						>
							{/* Espace insécable final : sinon il est rogné et le « • » colle au début du texte */}
							{`${text} • `.repeat(repeat)}
						</textPath>
					</text>
				</g>
			</svg>
			<div className="absolute inset-0 flex items-center justify-center">
				<img
					src="/lcdw-avatar-500.webp"
					srcSet="/lcdw-avatar-300.webp 300w, /lcdw-avatar-500.webp 500w"
					sizes={`${avatarSize}px`}
					alt="Avatar de LeCuistotduWeb"
					width={avatarSize}
					height={avatarSize}
					// En % du cercle : suit la taille si une classe la redéfinit
					style={{ width: `${AVATAR_RATIO * 100}%`, height: "auto" }}
				/>
			</div>
		</div>
	);
}
