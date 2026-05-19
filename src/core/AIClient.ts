import { AIProvider, ChatOptions } from "../types"
import { retry } from "./retry/retry"

export class AIClient {
    constructor(
        private config: {
            apiKey: string
            provider: AIProvider
        }
    ) { }

    async chat(
        prompt: string,
        options?: ChatOptions
    ) {
        const {
            provider,
            apiKey
        } = this.config

        return retry(async () => {
            switch (provider) {
                case "openai":
                    return (
                        await import(
                            "../providers/openai/chat"
                        )
                    ).chatOpenAI(
                        apiKey,
                        prompt,
                        options
                    )

                case "anthropic":
                    return (
                        await import(
                            "../providers/anthropic/chat"
                        )
                    ).chatAnthropic(
                        apiKey,
                        prompt,
                        options
                    )

                case "gemini":
                    return (
                        await import(
                            "../providers/gemini/chat"
                        )
                    ).chatGemini(
                        apiKey,
                        prompt,
                        options
                    )

                case "mistral":
                    return (
                        await import(
                            "../providers/mistral/chat"
                        )
                    ).chatMistral(
                        apiKey,
                        prompt,
                        options
                    )

                default:
                    throw new Error(
                        "Unsupported provider"
                    )
            }
        }, options?.retry)
    }

    async *stream(prompt: string, options?: ChatOptions) {
        const { provider, apiKey } = this.config

        switch (provider) {
            case "openai":
                return yield* (await import("../providers/openai/stream")).streamOpenAI(apiKey, prompt, options)

            case "anthropic":
                return yield* (await import("../providers/anthropic/stream")).streamAnthropic(apiKey, prompt, options)

            case "gemini":
                return yield* (await import("../providers/gemini/stream")).streamGemini(apiKey, prompt, options)

            case "mistral":
                return yield* (await import("../providers/mistral/stream")).streamMistral(apiKey, prompt, options)

            default:
                throw new Error("Unsupported provider")
        }
    }
}