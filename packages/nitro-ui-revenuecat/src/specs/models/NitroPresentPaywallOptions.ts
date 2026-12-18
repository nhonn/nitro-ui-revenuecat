import type { NitroCustomVariableValue } from './NitroCustomVariableValue'
import type { NitroPresentedOfferingContext } from './NitroPresentedOfferingContext'

/** A paywall to present. With `requiredEntitlementIdentifier`, it is only presented when the user lacks it. */
export interface NitroPresentPaywallOptions {
  readonly requiredEntitlementIdentifier?: string
  readonly offeringIdentifier?: string
  readonly presentedOfferingContext?: NitroPresentedOfferingContext
  readonly displayCloseButton: boolean
  readonly fontName?: string
  readonly customVariables?: Record<string, NitroCustomVariableValue>
}
