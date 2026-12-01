import { createFileRoute, redirect } from "@tanstack/react-router";

// Ancienne URL de la page À propos : on garde les liens déjà partagés.
export const Route = createFileRoute("/profil")({
	beforeLoad: () => {
		throw redirect({ to: "/a-propos", statusCode: 301 });
	},
});
