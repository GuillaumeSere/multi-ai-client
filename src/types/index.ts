export type AIProvider =
  | "openai"
  | "anthropic"
  | "gemini"
  | "mistral"

export type ChatOptions = {
  temperature?: number
  maxTokens?: number
}

export type StreamChunk = {
  content: string
  done: boolean
}