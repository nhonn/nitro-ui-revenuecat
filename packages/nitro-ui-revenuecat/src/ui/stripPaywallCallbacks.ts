import type { PaywallCallbacks } from './types'

/** The view props of `props`, without the paywall callbacks. */
export function stripPaywallCallbacks<Props extends PaywallCallbacks>(
  props: Props,
): Omit<Props, keyof PaywallCallbacks> {
  const {
    onPurchaseStarted: _onPurchaseStarted,
    onPurchaseCompleted: _onPurchaseCompleted,
    onPurchaseError: _onPurchaseError,
    onPurchaseCancelled: _onPurchaseCancelled,
    onRestoreStarted: _onRestoreStarted,
    onRestoreCompleted: _onRestoreCompleted,
    onRestoreError: _onRestoreError,
    onPurchasePackageInitiated: _onPurchasePackageInitiated,
    onWebCheckoutOpened: _onWebCheckoutOpened,
    onUrlOpened: _onUrlOpened,
    onInteraction: _onInteraction,
    ...rest
  } = props
  return rest
}
