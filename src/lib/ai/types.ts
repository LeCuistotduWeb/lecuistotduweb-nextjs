export type AIMessage = {
	role: "user" | "assistant";
	content: string;
};

export interface AIProvider {
	chat(messages: AIMessage[], systemPrompt: string): Promise<string>;
}

// « quota » : limite de requêtes ou de tokens atteinte (HTTP 429), en général
// temporaire. « unavailable » : panne, délai dépassé, réponse vide ou bloquée.
export type AIErrorReason = "quota" | "unavailable";

export class AIProviderError extends Error {
	constructor(
		message: string,
		readonly reason: AIErrorReason,
		readonly status?: number,
	) {
		super(message);
		this.name = "AIProviderError";
	}
}
