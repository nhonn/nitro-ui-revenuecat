import { Android, iOS } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'
import type { NitroPaywallListener } from './models/NitroPaywallListener'
import type { NitroPaywallViewOptions } from './models/NitroPaywallViewOptions'

export * from '#nitro/PaywallView'

/**
 * Internal native view that embeds a RevenueCat paywall. App code uses `RevenueCatUI.Paywall` and
 * `RevenueCatUI.OriginalTemplatePaywallFooterContainerView` instead.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridPaywallView' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridPaywallView' } })
export declare class PaywallView extends View {
  public constructor()
  setOptions(options: NitroPaywallViewOptions): void
  /** Receives the paywall's events, or stops them with `undefined`. */
  setListener(listener: NitroPaywallListener | undefined): void
}
