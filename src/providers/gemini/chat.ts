import { ChatOptions } from "../../types"

export async function chatGemini(
  apiKey: string,
  prompt: string,
  options?: ChatOptions
) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    }
  )

  const data = await res.json()
  return data?.candidates?.[0]?.content?.parts?.[0]?.text
}