import { createFileRoute, redirect } from "@tanstack/react-router";

// Ancien chapitre Freelance : l'URL, déjà partagée, mène à la page des équipes
// tech et des ESN.
export const Route = createFileRoute("/freelance")({
	beforeLoad: () => {
		throw redirect({ to: "/developpeur-react-node", statusCode: 301 });
	},
});
