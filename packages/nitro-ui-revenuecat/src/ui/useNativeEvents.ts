import type { AnyJSON } from 'nitro-core'
import { useEffectEvent, useLayoutEffect, useRef } from 'react'

interface EventSource {
  setOnEvent(callback: ((event: AnyJSON) => void) | undefined): void
}

/**
 * Routes a native view's events to `handle`, which may change on every render. Returns the ref for the native view.
 */
export function useNativeEvents<View extends EventSource>(handle: (event: AnyJSON) => void) {
  const ref = useRef<View | null>(null)
  const onEvent = useEffectEvent(handle)
  useLayoutEffect(() => {
    const view = ref.current
    if (view === null) return
    view.setOnEvent((event) => onEvent(event))
    return () => view.setOnEvent(undefined)
  }, [])
  return ref
}
