export function shouldRetry(
  error: any
): boolean {
  const status =
    error?.status ??
    error?.response?.status

  return [
    429,
    500,
    502,
    503,
    504
  ].includes(status)
}