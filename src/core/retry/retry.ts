import { backoff } from "./backoff"
import { sleep } from "../../utils/sleep"
import { shouldRetry } from "./shouldRetry"

type RetryOptions = {
  attempts?: number
  delay?: number
}

export async function retry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    attempts = 3,
    delay = 1000
  } = options

  let lastError

  for (
    let attempt = 0;
    attempt < attempts;
    attempt++
  ) {
    try {
      return await fn()
    } catch (error) {
      lastError = error

      const retryable =
        shouldRetry(error)

      if (!retryable) {
        throw error
      }

      const waitTime =
        backoff(
          attempt,
          delay
        )

      await sleep(waitTime)
    }
  }

  throw lastError
}