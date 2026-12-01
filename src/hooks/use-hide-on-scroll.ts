import { useEffect, useState } from "react";

/**
 * Barre qui se cache quand on descend et revient dès qu'on remonte : renvoie
 * `true` quand elle doit être masquée. Toujours visible en haut de page ; les
 * mouvements de moins de `threshold` px sont ignorés (pas de clignotement).
 */
export function useHideOnScroll({ top = 80, threshold = 8 } = {}) {
	const [hidden, setHidden] = useState(false);

	useEffect(() => {
		let lastY = window.scrollY;
		const onScroll = () => {
			const y = window.scrollY;
			const delta = y - lastY;
			if (y < top) setHidden(false);
			else if (delta > threshold) setHidden(true);
			else if (delta < -threshold) setHidden(false);
			else return;
			lastY = y;
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [top, threshold]);

	return [hidden, setHidden] as const;
}
