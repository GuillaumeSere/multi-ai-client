import { ChatOptions,StreamChunk } from "../../types"
import { chatGemini } from "./chat"

export async function* streamGemini(
  apiKey: string,
  prompt: string,
  options?: ChatOptions
): AsyncGenerator<StreamChunk> {
  const result = await chatGemini(apiKey, prompt, options)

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