import {
  LOG_LEVEL,
  type AccessTokenUpdatedListener,
  type AuthenticationErrorListener,
  type CustomerInfo,
  type CustomerInfoUpdateListener,
  type LogHandler,
  type MakePurchaseResult,
  type ShouldPurchasePromoProductListener,
} from '@revenuecat/purchases-typescript-internal'
import { NativePurchases } from '../specs/NativePurchases.nitro'
import { toPurchasesError, unwrap } from './nativeResult'
import type { DebugEventListener, TrackedEventListener } from './types'

/**
 * JavaScript listeners for the SDK's events. Native code holds one callback per event, set when the first JavaScript
 * listener needs it, and this module fans each event out to every listener.
 */
class ListenerSet<T extends (...args: never[]) => void> {
  private listeners: T[] = []

  get isEmpty(): boolean {
    return this.listeners.length === 0
  }

  add(listener: T, method: string): void {
    if (typeof listener !== 'function') {
      throw new Error(`${method} needs a function`)
    }
    this.listeners.push(listener)
  }

  remove(listener: T): boolean {
    if (!this.listeners.includes(listener)) {
      return false
    }
    this.listeners = this.listeners.filter((existing) => existing !== listener)
    return true
  }

  emit(...args: Parameters<T>): void {
    // `remove` replaces the array, so listeners that remove themselves don't disturb this loop.
    for (const listener of this.listeners) {
      listener(...args)
    }
  }
}

export const customerInfoUpdateListeners = new ListenerSet<CustomerInfoUpdateListener>()
export const shouldPurchasePromoProductListeners =
  new ListenerSet<ShouldPurchasePromoProductListener>()
export const trackedEventListeners = new ListenerSet<TrackedEventListener>()
export const debugEventListeners = new ListenerSet<DebugEventListener>()
export const authenticationErrorListeners = new ListenerSet<AuthenticationErrorListener>()
export const accessTokenUpdatedListeners = new ListenerSet<AccessTokenUpdatedListener>()

let logHandler: LogHandler | undefined

/** Whether a log handler was set, by the app or by `Purchases.configure`'s console default. */
export function hasLogHandler(): boolean {
  return logHandler !== undefined
}

/** Replaces the log handler and routes the SDK's logs to it. */
export function setLogHandler(handler: LogHandler): void {
  logHandler = handler
  NativePurchases.setLogHandler((log) => {
    const { logLevel, message } = log as { logLevel: string; message: string }
    logHandler?.(LOG_LEVEL[logLevel as keyof typeof LOG_LEVEL] ?? LOG_LEVEL.INFO, message)
  })
}

/** Routes the SDK's events for listeners that exist from the start to their JavaScript listener sets. */
export function installNativeListeners(): void {
  NativePurchases.setCustomerInfoUpdateListener((customerInfo) => {
    customerInfoUpdateListeners.emit(customerInfo as unknown as CustomerInfo)
  })
  NativePurchases.setShouldPurchasePromoProductListener((callbackId) => {
    const makeDeferredPurchase = () =>
      unwrap<MakePurchaseResult>(NativePurchases.makeDeferredPurchase(callbackId))
    shouldPurchasePromoProductListeners.emit(makeDeferredPurchase)
  })
}

/** Routes IAM authentication events to their listener sets. Requires a configured SDK. */
export function installAuthenticationListener(): void {
  NativePurchases.setAuthenticationListener(
    (error) => authenticationErrorListeners.emit(toPurchasesError(error)),
    (accessToken) => accessTokenUpdatedListeners.emit(accessToken ?? null),
  )
}

/** Routes tracked events to their listener set. Requires a configured SDK. */
export function installTrackedEventListener(): void {
  NativePurchases.setTrackedEventListener((event) => {
    trackedEventListeners.emit({ eventDictionary: event as Record<string, unknown> })
  })
}

/** Routes Android debug events to their listener set. Requires a configured SDK. */
export function installDebugEventListener(): void {
  NativePurchases.setDebugEventListener((event) => {
    debugEventListeners.emit({ eventDictionary: event as Record<string, unknown> })
  })
}
