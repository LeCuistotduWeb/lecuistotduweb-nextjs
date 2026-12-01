import { createFileRoute, redirect } from "@tanstack/react-router";

// Ancienne route du chapitre Expérience : la frise du parcours est désormais
// sur /a-propos. On garde l'URL pour les liens déjà partagés et indexés.
export const Route = createFileRoute("/_views/experience")({
	beforeLoad: () => {
		throw redirect({ to: "/a-propos", hash: "parcours", statusCode: 301 });
	},
});
