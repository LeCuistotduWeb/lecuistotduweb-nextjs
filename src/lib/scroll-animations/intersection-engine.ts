import type {
	ParallaxOptions,
	ProgressOptions,
	RevealOptions,
	ScrollAnimationEngine,
} from "./types";

// Moteur sans dépendance : IntersectionObserver pour les révélations, un seul
// écouteur de scroll (rAF) pour le parallaxe. Les états visuels sont en CSS
// (attributs data-reveal / data-revealed, voir styles.css).

function prefersReducedMotion() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Règles de déclenchement :
// - un élément révélé part quand il entre à l'écran ;
// - imbriqué dans un autre élément révélé (puces d'une carte), il attend en
//   plus que son parent soit parti ;
// - dans un groupe (`data-reveal-group`, en-tête court : sur-titre, titre,
//   trait, chapô), tous partent ensemble, en cascade, dès que le groupe entre.
// Les délais sont relatifs au lot qui part ensemble : seul, un élément part
// tout de suite (carte empilée en mobile) ; à plusieurs (cartes côte à côte,
// puces visibles d'un coup), ils gardent leur cascade.
const PARENT = "[data-reveal], [data-reveal-group]";

type Item = { delay: number; parent: HTMLElement | null };

export function createIntersectionEngine(): ScrollAnimationEngine {
	let started = false;
	let observer: IntersectionObserver | null = null;
	const items = new Map<HTMLElement, Item>();
	// Parent (élément révélé ou groupe) → éléments qui en dépendent
	const children = new Map<HTMLElement, Set<HTMLElement>>();
	const visible = new Set<HTMLElement>();
	// Éléments et groupes déjà partis → délai effectif appliqué
	const fired = new Map<HTMLElement, number>();

	const isGroup = (element: HTMLElement) => !items.has(element);
	const delayOf = (element: HTMLElement) => items.get(element)?.delay ?? 0;

	function ready(element: HTMLElement) {
		if (fired.has(element) || !visible.has(element)) return false;
		const parent = items.get(element)?.parent;
		return !parent || fired.has(parent);
	}

	function fireOne(element: HTMLElement, delay: number) {
		if (fired.has(element)) return;
		const offset = Math.max(0, delay);
		fired.set(element, offset);
		observer?.unobserve(element);
		if (!isGroup(element)) {
			element.style.setProperty("--reveal-delay", `${offset}ms`);
			element.dataset.revealed = "";
		}
		const group = isGroup(element);
		for (const child of children.get(element) ?? []) {
			// Groupe : tout part. Parent révélé : seulement ce qui est à l'écran,
			// le reste partira en entrant.
			if (group || visible.has(child)) {
				fireOne(child, offset + delayOf(child) - delayOf(element));
			}
		}
	}

	function fireBatch(candidates: Iterable<HTMLElement>) {
		const batch = [...candidates].filter(ready);
		if (!batch.length) return;
		const base = Math.min(...batch.map(delayOf));
		for (const element of batch) fireOne(element, delayOf(element) - base);
	}

	function getObserver() {
		observer ??= new IntersectionObserver(
			(entries) => {
				const entered: HTMLElement[] = [];
				for (const entry of entries) {
					const element = entry.target as HTMLElement;
					if (entry.isIntersecting) {
						visible.add(element);
						entered.push(element);
					} else visible.delete(element);
				}
				if (started) fireBatch(entered);
			},
			// Déclenche un peu avant que l'élément soit vraiment visible
			{ rootMargin: "0px 0px -8% 0px", threshold: 0 },
		);
		return observer;
	}

	function attach(element: HTMLElement) {
		const item = items.get(element);
		if (!item || !element.isConnected) return;
		const parent = element.parentElement?.closest<HTMLElement>(PARENT) ?? null;
		item.parent = parent;
		if (parent) {
			let set = children.get(parent);
			if (!set) {
				set = new Set();
				children.set(parent, set);
				// Un groupe n'est pas un élément révélé : on l'observe ici
				if (!items.has(parent)) getObserver().observe(parent);
			}
			set.add(element);
			if (fired.has(parent) && isGroup(parent)) {
				fireOne(element, delayOf(element));
				return;
			}
		}
		getObserver().observe(element);
	}

	function detach(element: HTMLElement) {
		const item = items.get(element);
		items.delete(element);
		visible.delete(element);
		fired.delete(element);
		observer?.unobserve(element);
		const parent = item?.parent;
		const set = parent ? children.get(parent) : undefined;
		set?.delete(element);
		if (parent && set?.size === 0) {
			children.delete(parent);
			if (!items.has(parent)) {
				observer?.unobserve(parent);
				visible.delete(parent);
				fired.delete(parent);
			}
		}
	}

	const parallaxItems = new Map<HTMLElement, ParallaxOptions>();
	const progressItems = new Map<HTMLElement, ProgressOptions["mode"]>();
	let frame = 0;

	function listen() {
		if (parallaxItems.size + progressItems.size > 0) return;
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });
	}

	function unlisten() {
		if (parallaxItems.size + progressItems.size > 0) return;
		window.removeEventListener("scroll", onScroll);
		window.removeEventListener("resize", onScroll);
	}

	function update() {
		frame = 0;
		const vh = window.innerHeight;
		for (const [element, mode] of progressItems) {
			const rect = element.getBoundingClientRect();
			const raw =
				mode === "follow"
					? (vh * 0.55 - rect.top) / Math.max(1, rect.height)
					: mode === "pin"
						? -rect.top / Math.max(1, rect.height - vh)
						: (vh - rect.top) / (vh * 0.4 + rect.height);
			const value = Math.min(1, Math.max(0, raw));
			element.style.setProperty("--scroll-progress", value.toFixed(3));
		}
		const viewportCenter = vh / 2;
		for (const [element, { speed }] of parallaxItems) {
			const rect = element.getBoundingClientRect();
			// Utilise la position sans la translation déjà appliquée
			const current = Number(element.dataset.parallaxY ?? 0);
			const center = rect.top - current + rect.height / 2;
			const y = Math.round((center - viewportCenter) * -speed * 10) / 10;
			element.dataset.parallaxY = String(y);
			element.style.translate = `0 ${y}px`;
		}
	}

	function onScroll() {
		if (!frame) frame = requestAnimationFrame(update);
	}

	return {
		reveal(element, { variant, delay = 0 }: RevealOptions) {
			element.dataset.reveal = variant;
			element.style.setProperty("--reveal-delay", `${delay}ms`);
			if (prefersReducedMotion()) {
				element.dataset.revealed = "";
				return () => {};
			}
			items.set(element, { delay, parent: null });
			// Les refs React s'attachent des enfants vers les parents : on attend
			// la fin du commit pour que le parent porte déjà data-reveal.
			queueMicrotask(() => attach(element));
			return () => detach(element);
		},

		parallax(element, options) {
			if (prefersReducedMotion()) return () => {};
			listen();
			parallaxItems.set(element, options);
			onScroll();
			return () => {
				parallaxItems.delete(element);
				element.style.translate = "";
				delete element.dataset.parallaxY;
				unlisten();
			};
		},

		progress(element, { mode = "enter" }: ProgressOptions = {}) {
			if (prefersReducedMotion()) {
				// Rien ne bouge : état final (frise dessinée), ou début si épinglé
				element.style.setProperty(
					"--scroll-progress",
					mode === "pin" ? "0" : "1",
				);
				return () => {};
			}
			listen();
			progressItems.set(element, mode);
			onScroll();
			return () => {
				progressItems.delete(element);
				element.style.removeProperty("--scroll-progress");
				unlisten();
			};
		},

		start() {
			if (started) return;
			started = true;
			fireBatch(visible);
		},
	};
}
