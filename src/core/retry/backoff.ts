export function backoff(
  attempt: number,
  baseDelay = 1000
): number {
  return (
    baseDelay *
    Math.pow(2, attempt)
  )
}