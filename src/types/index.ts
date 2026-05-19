export type AIProvider =
  | "openai"
  | "anthropic"
  | "gemini"
  | "mistral"


export type StreamChunk = {
  content: string
  done: boolean
}

export type RetryOptions = {
  attempts?: number
  delay?: number
}

export type ChatOptions = {
  model?: string
  temperature?: number
  maxTokens?: number
  stream?: boolean

  retry?: RetryOptions
}