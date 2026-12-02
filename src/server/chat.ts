import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createAIProvider } from "#/lib/ai";
import { buildSystemPrompt } from "#/lib/ai/prompt";
import {
	type AIErrorReason,
	type AIMessage,
	AIProviderError,
} from "#/lib/ai/types";

const chatInputSchema = z.object({
	messages: z
		.array(
			z.object({
				role: z.enum(["user", "assistant"]),
				content: z.string().min(1).max(4000),
			}),
		)
		.min(1)
		.max(50),
});

// Seuls les derniers messages sont envoyés au modèle pour éviter que le coût
// en tokens d'entrée n'augmente à chaque réplique.
const MAX_HISTORY_MESSAGES = 6;

function trimHistory(messages: AIMessage[]): AIMessage[] {
	const recent = messages.slice(-MAX_HISTORY_MESSAGES);
	// L'historique envoyé doit commencer par un message utilisateur
	const firstUserIndex = recent.findIndex((m) => m.role === "user");
	return firstUserIndex > 0 ? recent.slice(firstUserIndex) : recent;
}

export type ChatResult =
	| { ok: true; reply: string }
	| { ok: false; reason: AIErrorReason };

// Les erreurs ne sont pas levées vers le client : le détail (statut, corps de
// la réponse) reste dans les logs serveur, le visiteur ne reçoit qu'un motif.
export const chatFn = createServerFn({ method: "POST" })
	.validator((data: unknown) => chatInputSchema.parse(data))
	.handler(async ({ data }): Promise<ChatResult> => {
		try {
			const provider = createAIProvider();
			const systemPrompt = buildSystemPrompt();
			const reply = await provider.chat(
				trimHistory(data.messages),
				systemPrompt,
			);
			return { ok: true, reply };
		} catch (error) {
			console.error("[chat]", error);
			return {
				ok: false,
				reason: error instanceof AIProviderError ? error.reason : "unavailable",
			};
		}
	});
