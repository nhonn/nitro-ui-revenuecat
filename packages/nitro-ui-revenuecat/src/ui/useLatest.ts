import { useCallback, useLayoutEffect, useRef } from 'react'

/**
 * Returns a stable function that reads the latest `value`, for native listeners that are created once and call back
 * later. `useEffectEvent` would do, but React only allows calling it from Effects.
 */
export function useLatest<T>(value: T): () => T {
  const ref = useRef(value)
  useLayoutEffect(() => {
    ref.current = value
  })
  return useCallback(() => ref.current, [])
}
