import { describe, expect, it } from "vitest"
import { retry } from "./retry/retry"

describe("retry", () => {
  it("resolves immediately when the function succeeds", async () => {
    const result = await retry(async () => "ok", {
      attempts: 3,
      delay: 0
    })

    expect(result).toBe("ok")
  })

  it("retries when the error is retryable and eventually succeeds", async () => {
    let attemptCount = 0

    const result = await retry(
      async () => {
        attemptCount += 1

        if (attemptCount < 2) {
          const error = new Error("Server error") as any
          error.status = 500
          throw error
        }

        return "done"
      },
      {
        attempts: 3,
        delay: 0
      }
    )

    expect(result).toBe("done")
    expect(attemptCount).toBe(2)
  })

  it("throws immediately on a non-retryable error", async () => {
    const error = new Error("Bad request") as any
    error.status = 400

    await expect(
      retry(async () => {
        throw error
      }, {
        attempts: 3,
        delay: 0
      })
    ).rejects.toBe(error)
  })
})
