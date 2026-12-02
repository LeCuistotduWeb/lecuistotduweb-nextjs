import { type AIMessage, type AIProvider, AIProviderError } from "./types";

const GEMINI_MODEL = "gemini-3.5-flash-lite";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;
// Au-delà, on abandonne plutôt que de laisser le visiteur attendre
const GEMINI_TIMEOUT_MS = 20_000;

export class GeminiProvider implements AIProvider {
	constructor(private readonly apiKey: string) {}

	async chat(messages: AIMessage[], systemPrompt: string): Promise<string> {
		let response: Response;
		try {
			response = await fetch(`${GEMINI_API_URL}?key=${this.apiKey}`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
				body: JSON.stringify({
					system_instruction: { parts: [{ text: systemPrompt }] },
					contents: messages.map((message) => ({
						role: message.role === "assistant" ? "model" : "user",
						parts: [{ text: message.content }],
					})),
					generationConfig: {
						// Plafonne les tokens de sortie (les plus chers) et limite le
						// raisonnement interne, facturé comme de la sortie
						// maxOutputTokens: 500,
						thinkingConfig: { thinkingLevel: "low" },
					},
				}),
			});
		} catch (error) {
			const timedOut =
				error instanceof DOMException && error.name === "TimeoutError";
			throw new AIProviderError(
				timedOut
					? `Gemini timeout after ${GEMINI_TIMEOUT_MS}ms`
					: `Gemini network error: ${error instanceof Error ? error.message : String(error)}`,
				"unavailable",
			);
		}

		if (!response.ok) {
			const errorBody = await response.text().catch(() => "");
			throw new AIProviderError(
				`Gemini API error: ${response.status} ${response.statusText} ${errorBody}`,
				response.status === 429 ? "quota" : "unavailable",
				response.status,
			);
		}

		const data = (await response.json()) as {
			candidates?: Array<{
				content?: { parts?: Array<{ text?: string }> };
				finishReason?: string;
			}>;
			promptFeedback?: { blockReason?: string };
		};

		const candidate = data.candidates?.[0];
		const content = candidate?.content?.parts?.[0]?.text;
		if (!content) {
			const why =
				data.promptFeedback?.blockReason ?? candidate?.finishReason ?? "none";
			throw new AIProviderError(
				`Empty response from Gemini (reason: ${why})`,
				"unavailable",
			);
		}
		return content;
	}
}
