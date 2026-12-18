import { Android, iOS, type AnyJSON } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'

export * from '#nitro/PaywallView'

/**
 * Internal native view that embeds a RevenueCat paywall. App code uses `RevenueCatUI.Paywall` and
 * `RevenueCatUI.OriginalTemplatePaywallFooterContainerView` instead.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridPaywallView' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridPaywallView' } })
export declare class PaywallView extends View {
  public constructor()
  /**
   * Sets `offering`, `fontFamily`, `displayCloseButton` and `customVariables`, plus `footer`, `hasPurchaseLogic`
   * and `jsResumesPurchase`. The paywall is created from the first options, so `footer`, `hasPurchaseLogic` and
   * `customVariables` only apply before the view is first shown. A footer paywall sizes its height to its content.
   */
  setOptions(options: AnyJSON): void
  /** Receives the paywall's `{ type, ...body }` events, or stops them with `undefined`. */
  setOnEvent(callback: ((event: AnyJSON) => void) | undefined): void
}
