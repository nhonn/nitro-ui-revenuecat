import { PAYWALL_RESULT } from '@revenuecat/purchases-typescript-internal'
import { NativePurchasesUI } from '../specs/NativePurchasesUI.nitro'
import { toNitroPresentedOfferingContext } from '../purchases/models'
import { convertCustomVariablesToNativeMap } from './customVariables'
import { createPaywallListener } from './nativeListeners'
import type { PaywallCallbacks, PresentPaywallParams } from './types'

/** Presents a paywall, only when the user lacks `requiredEntitlementIdentifier` if it is set. */
export async function presentPaywall(
  params: PresentPaywallParams,
  requiredEntitlementIdentifier?: string,
): Promise<PAYWALL_RESULT> {
  const { offering, displayCloseButton = true, fontFamily, customVariables, callbacks } = params
  const hasCallbacks =
    callbacks !== undefined &&
    (Object.keys(callbacks) as (keyof PaywallCallbacks)[]).some(
      (name) => typeof callbacks[name] === 'function',
    )
  const result = await NativePurchasesUI.presentPaywall(
    {
      requiredEntitlementIdentifier,
      offeringIdentifier: offering?.identifier,
      presentedOfferingContext: toNitroPresentedOfferingContext(
        offering?.availablePackages?.[0]?.presentedOfferingContext,
      ),
      displayCloseButton,
      fontName: fontFamily ?? undefined,
      customVariables: convertCustomVariablesToNativeMap(customVariables),
    },
    hasCallbacks && callbacks ? createPaywallListener(() => callbacks, true) : undefined,
  )
  return PAYWALL_RESULT[result]
}
