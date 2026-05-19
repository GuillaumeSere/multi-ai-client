import { wait } from "./wait"

export async function handleRateLimit(
  response: Response
) {
  if (response.status !== 429) {
    return
  }

  const retryAfter =
    response.headers.get(
      "retry-after"
    )

  const seconds =
    retryAfter
      ? Number(retryAfter)
      : 5

  await wait(seconds)
}