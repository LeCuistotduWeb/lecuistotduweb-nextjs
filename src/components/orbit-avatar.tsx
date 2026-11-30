import { useId } from "react";
import { cn } from "#/lib/utils";

// L'avatar occupe 110px pour un cercle de 176px
const AVATAR_RATIO = 150 / 176;
// Circonférence du chemin de l'anneau (rayon 88 dans le viewBox 200)
const ORBIT_LENGTH = 2 * Math.PI * 88;

export function OrbitAvatar({
	size = 176,
	text = "OPEN TO WORK",
	repeat = 3,
	fillCircle = false,
	className,
}: {
	size?: number;
	text?: string;
	/** Nombre de répétitions du texte sur l'anneau (moins si le texte est long) */
	repeat?: number;
	/** Étire l'espacement des lettres pour que le texte fasse tout le tour */
	fillCircle?: boolean;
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
			<svg
				viewBox="0 0 200 200"
				className="absolute inset-0 w-full h-full animate-orbit"
				aria-hidden="true"
			>
				<defs>
					<path
						id={orbitId}
						d="M 100,100 m -88,0 a 88,88 0 1,1 176,0 a 88,88 0 1,1 -176,0"
						fill="none"
					/>
				</defs>
				<text
					fontSize="11"
					fontWeight="700"
					fill="#f25353"
					letterSpacing={fillCircle ? 0 : 6}
				>
					<textPath
						href={`#${orbitId}`}
						{...(fillCircle && {
							textLength: ORBIT_LENGTH,
							lengthAdjust: "spacing",
						})}
					>
						{/* Espace insécable final : sinon il est rogné et le « • » colle au début du texte */}
						{`${text} •${fillCircle ? "\u00A0" : " "}`.repeat(repeat)}
					</textPath>
				</text>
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
