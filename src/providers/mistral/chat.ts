import { ChatOptions } from "../../types"

export async function chatMistral(
  apiKey: string,
  prompt: string,
  options?: ChatOptions
) {
  const res = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "mistral-small-latest",
      messages: [{ role: "user", content: prompt }],
      temperature: options?.temperature
    })
  })

  const data = await res.json()
  return data?.choices?.[0]?.message?.content
}