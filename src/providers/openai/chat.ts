import { ChatOptions } from "../../types"

export async function chatOpenAI(apiKey: string, prompt: string, options?: ChatOptions) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: options?.temperature,
      max_tokens: options?.maxTokens
    })
  })

  const data = await res.json()
  return data?.choices?.[0]?.message?.content
}