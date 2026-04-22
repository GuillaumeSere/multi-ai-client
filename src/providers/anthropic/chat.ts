import { ChatOptions } from "../../types"

export async function chatAnthropic(
  apiKey: string,
  prompt: string,
  options?: ChatOptions
) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "claude-3-haiku-20240307",
      max_tokens: options?.maxTokens || 1024,
      messages: [{ role: "user", content: prompt }]
    })
  })

  const data = await res.json()
  return data?.content?.[0]?.text
}