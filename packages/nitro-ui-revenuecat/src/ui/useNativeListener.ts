import { useLayoutEffect, useRef } from 'react'

interface ListenerTarget<Listener> {
  setListener(listener: Listener | undefined): void
}

/**
 * Gives a native view the listener `createListener` returns while the view is mounted. The listener is created once,
 * when the view mounts, so it should read the latest props through an effect event when each event arrives. Returns
 * the ref for the native view.
 */
export function useNativeListener<View extends ListenerTarget<Listener>, Listener>(
  createListener: () => Listener,
) {
  const ref = useRef<View | null>(null)
  const createListenerRef = useRef(createListener)
  useLayoutEffect(() => {
    const view = ref.current
    if (view === null) return undefined
    view.setListener(createListenerRef.current())
    return () => view.setListener(undefined)
  }, [])
  return ref
}
