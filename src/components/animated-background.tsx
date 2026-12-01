import { useRouterState } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

// Fond « flyer » : la géométrie du recto imprimé (grands disques à plat, petits
// points jaunes, vague en bas de page). Formes en CSS pures, nettes comme sur
// papier. Les disques restent fixés à l'écran, leurs points glissent lentement
// le long du bord ; la vague est calée sur le <footer> de la page, qu'elle
// recouvre en entier (elle défile avec lui).

/** Taille des points pleins posés sur le bord de chaque disque (position en CSS) */
const SATELLITES = {
	main: { size: 12 },
	counter: { size: 8 },
};

/** Hauteur de la courbe de la vague, posée au-dessus du footer (px) */
const WAVE_CURVE = 72;

export function AnimatedBackground() {
	const waveRef = useRef<HTMLDivElement>(null);
	const pathname = useRouterState({ select: (s) => s.location.pathname });

	// Vague : recalée sur le dernier <footer> de la page (changement de page,
	// contenu chargé, redimensionnement)
	// biome-ignore lint/correctness/useExhaustiveDependencies: recalage voulu à chaque changement de page
	useEffect(() => {
		const wave = waveRef.current;
		if (!wave) return;
		let frame = 0;
		function place() {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				if (!wave) return;
				const footers = document.querySelectorAll("footer");
				const footer = footers[footers.length - 1];
				if (!footer) {
					wave.hidden = true;
					return;
				}
				// Jusqu'au bas réel de la page (mesuré sans la vague elle-même)
				wave.style.height = "0px";
				const top =
					footer.getBoundingClientRect().top + window.scrollY - WAVE_CURVE;
				const bottom = document.documentElement.scrollHeight;
				wave.hidden = false;
				wave.style.top = `${top}px`;
				wave.style.height = `${bottom - top}px`;
			});
		}
		place();
		window.addEventListener("resize", place);
		const observer = new ResizeObserver(place);
		observer.observe(document.body);
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener("resize", place);
		};
	}, [pathname]);

	return (
		<>
			<div aria-hidden="true" className="flyer-bg">
				<div className="flyer-bg-disc" data-disc="main">
					<Satellite {...SATELLITES.main} />
				</div>
				<div className="flyer-bg-disc" data-disc="counter">
					<Satellite {...SATELLITES.counter} />
				</div>
			</div>
			<div ref={waveRef} aria-hidden="true" className="flyer-bg-wave" hidden>
				<svg
					viewBox="0 0 1440 72"
					preserveAspectRatio="none"
					aria-hidden="true"
				>
					<path d="M0 44 C 420 4, 980 0, 1440 30 L1440 72 L0 72 Z" />
				</svg>
			</div>
		</>
	);
}

function Satellite({ size }: { size: number }) {
	return (
		<span className="flyer-bg-orbit">
			<span
				className="flyer-bg-dot"
				style={{ "--size": `${size}px` } as CSSProperties}
			/>
		</span>
	);
}
