import { useEffect, useRef } from "react";

// Disque bordé qui suit la souris avec un léger retard (interpolation à chaque
// frame), grossit au survol d'un élément cliquable et pulse au clic.
// Souris uniquement : rien sur tactile ni si le mouvement est réduit.
const INTERACTIVE =
	"a, button, [role='button'], input, select, textarea, label, summary";
// Part de la distance restante parcourue à chaque frame (60 fps)
const EASE = 0.18;

export function CursorFollower() {
	const ringRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const ring = ringRef.current;
		if (!ring) return;
		const fine = matchMedia("(hover: hover) and (pointer: fine)");
		const reduced = matchMedia("(prefers-reduced-motion: reduce)");
		if (!fine.matches || reduced.matches) return;

		const target = { x: -100, y: -100 };
		const pos = { ...target };
		let frame = 0;
		let last = performance.now();
		let visible = false;

		const tick = (now: number) => {
			// Lissage indépendant du taux de rafraîchissement
			const k = 1 - (1 - EASE) ** ((now - last) / 16.67);
			last = now;
			pos.x += (target.x - pos.x) * k;
			pos.y += (target.y - pos.y) * k;
			ring.style.translate = `${pos.x}px ${pos.y}px`;
			const settled =
				Math.abs(target.x - pos.x) < 0.1 && Math.abs(target.y - pos.y) < 0.1;
			frame = settled ? 0 : requestAnimationFrame(tick);
		};
		const wake = () => {
			if (!frame) {
				last = performance.now();
				frame = requestAnimationFrame(tick);
			}
		};

		const onMove = (e: PointerEvent) => {
			if (e.pointerType !== "mouse") return;
			target.x = e.clientX;
			target.y = e.clientY;
			if (!visible) {
				// Première apparition : pas de glissement depuis le coin
				pos.x = target.x;
				pos.y = target.y;
				visible = true;
				ring.dataset.visible = "";
			}
			const el = e.target instanceof Element ? e.target : null;
			ring.toggleAttribute("data-hover", !!el?.closest(INTERACTIVE));
			wake();
		};
		const onDown = (e: PointerEvent) => {
			if (e.pointerType !== "mouse") return;
			ring.dataset.pressed = "";
			// Onde : relance l'animation même sur clics rapprochés
			ring.removeAttribute("data-ripple");
			void ring.offsetWidth;
			ring.dataset.ripple = "";
		};
		const onUp = () => ring.removeAttribute("data-pressed");
		const onLeave = () => {
			visible = false;
			ring.removeAttribute("data-visible");
		};

		window.addEventListener("pointermove", onMove, { passive: true });
		window.addEventListener("pointerdown", onDown, { passive: true });
		window.addEventListener("pointerup", onUp, { passive: true });
		document.documentElement.addEventListener("pointerleave", onLeave);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("pointerdown", onDown);
			window.removeEventListener("pointerup", onUp);
			document.documentElement.removeEventListener("pointerleave", onLeave);
		};
	}, []);

	return (
		<div ref={ringRef} aria-hidden="true" className="cursor-follower">
			<span className="cursor-follower__disc" />
			<span className="cursor-follower__ripple" />
		</div>
	);
}
