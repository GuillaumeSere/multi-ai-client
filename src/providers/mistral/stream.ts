import { chatMistral } from "./chat"
import { StreamChunk, ChatOptions } from "../../types"

export async function* streamMistral(
  apiKey: string,
  prompt: string,
  options?: ChatOptions
): AsyncGenerator<StreamChunk> {
  const result = await chatMistral(apiKey, prompt, options)

  const words = result.split(" ")

  for (const word of words) {
    yield {
      content: word + " ",
      done: false
    }

    await new Promise(r => setTimeout(r, 15))
  }

  yield { content: "", done: true }
}