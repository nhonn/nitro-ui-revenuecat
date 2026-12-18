import { PAYWALL_RESULT } from '@revenuecat/purchases-typescript-internal'
import { NativePurchasesUI } from '../specs/NativePurchasesUI.nitro'
import { toJSON } from '../purchases/nativeResult'
import { convertCustomVariablesToNativeMap } from './customVariables'
import { dispatchPaywallEvent } from './dispatchEvents'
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
    toJSON({
      requiredEntitlementIdentifier,
      offeringIdentifier: offering?.identifier,
      presentedOfferingContext: offering?.availablePackages?.[0]?.presentedOfferingContext,
      displayCloseButton,
      fontName: fontFamily ?? undefined,
      customVariables: convertCustomVariablesToNativeMap(customVariables) ?? undefined,
      jsResumesPurchase: typeof callbacks?.onPurchasePackageInitiated === 'function',
    }),
    hasCallbacks && callbacks ? (event) => dispatchPaywallEvent(event, callbacks) : undefined,
  )
  return (PAYWALL_RESULT as Record<string, PAYWALL_RESULT>)[result] ?? PAYWALL_RESULT.ERROR
}
