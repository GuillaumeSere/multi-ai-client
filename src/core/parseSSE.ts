export async function* parseSSE(
  reader: ReadableStreamDefaultReader<Uint8Array>
) {
  const decoder = new TextDecoder()
  let buffer = ""

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })

    const lines = buffer.split("\n")

    buffer = lines.pop() || ""

    for (const line of lines) {
      const trimmed = line.trim()

      if (!trimmed || !trimmed.startsWith("data:")) continue

      const jsonStr = trimmed.replace("data:", "").trim()

      if (jsonStr === "[DONE]") {
        return
      }

      try {
        const parsed = JSON.parse(jsonStr)
        yield parsed
      } catch {
        // ignore malformed chunk
      }
    }
  }
}