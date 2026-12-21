/** Runs `body` now and returns its result as a promise that rejects with what it throws, as an `async` function does. */
export function promised<T>(body: () => T): Promise<T> {
  return new Promise((resolve) => resolve(body()))
}
