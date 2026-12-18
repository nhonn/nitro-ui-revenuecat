import { PAYWALL_RESULT } from '@revenuecat/purchases-typescript-internal'
import { checkpoint, setPaywallPresenter } from './checkpoints'
import { CustomerCenterView } from './CustomerCenterView'
import { Paywall } from './Paywall'
import { OriginalTemplatePaywallFooterContainerView } from './PaywallFooterContainerView'
import { presentCustomerCenter } from './presentCustomerCenter'
import { presentPaywall } from './presentPaywall'
import type {
  PresentCustomerCenterParams,
  PresentPaywallIfNeededParams,
  PresentPaywallParams,
} from './types'

/**
 * RevenueCat's paywalls and Customer Center. Its API matches `react-native-purchases-ui`, with NitroUI's `layout`
 * and `style` props on the components. Configure `Purchases` first.
 */
// oxlint-disable-next-line typescript/no-extraneous-class -- keeps react-native-purchases-ui's static `RevenueCatUI` API
export class RevenueCatUI {
  /** The result of presenting a paywall: the last thing the user did before it closed. */
  static PAYWALL_RESULT = PAYWALL_RESULT

  /** @experimental See {@link checkpoint}. */
  static checkpoint = checkpoint
  /** @experimental See {@link setPaywallPresenter}. */
  static setPaywallPresenter = setPaywallPresenter

  /** Presents a paywall for `offering`, or the current offering, and resolves once it closes. */
  static presentPaywall(params: PresentPaywallParams = {}): Promise<PAYWALL_RESULT> {
    return presentPaywall(params)
  }

  /**
   * Presents a paywall when the user lacks `requiredEntitlementIdentifier`, and resolves once it closes. Resolves
   * `NOT_PRESENTED` when the user has the entitlement.
   */
  static presentPaywallIfNeeded(params: PresentPaywallIfNeededParams): Promise<PAYWALL_RESULT> {
    return presentPaywall(params, params.requiredEntitlementIdentifier)
  }

  /** Presents the Customer Center and resolves once it is dismissed. */
  static presentCustomerCenter(params?: PresentCustomerCenterParams): Promise<void> {
    return presentCustomerCenter(params)
  }

  /** An embedded paywall. */
  static Paywall = Paywall
  /** Your content in a scroll view above a paywall footer, for original-template paywalls. */
  static OriginalTemplatePaywallFooterContainerView = OriginalTemplatePaywallFooterContainerView
  /** @deprecated Use {@link RevenueCatUI.OriginalTemplatePaywallFooterContainerView} instead. */
  static PaywallFooterContainerView = OriginalTemplatePaywallFooterContainerView
  /** An embedded Customer Center. */
  static CustomerCenterView = CustomerCenterView
}
