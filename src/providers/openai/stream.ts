import { ChatOptions, StreamChunk } from "../../types"
import { parseSSE } from "../../core/parseSSE"

export async function* streamOpenAI(
  apiKey: string,
  prompt: string,
  options?: ChatOptions
): AsyncGenerator<StreamChunk> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      stream: true,
      messages: [{ role: "user", content: prompt }],
      temperature: options?.temperature
    })
  })

  const reader = res.body?.getReader()
  if (!reader) throw new Error("No stream available")

  for await (const chunk of parseSSE(reader)) {
    const content = chunk?.choices?.[0]?.delta?.content

    if (content) {
      yield {
        content,
        done: false
      }
    }
  }

  yield { content: "", done: true }
}