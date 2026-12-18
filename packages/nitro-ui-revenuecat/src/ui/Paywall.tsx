import type { SharedViewProps } from 'nitro-ui-renderer'
import { useEffectEvent } from 'react'
import type { NitroPaywallListener } from '../specs/models/NitroPaywallListener'
import type { PaywallView } from '../specs/PaywallView.nitro'
import { toNitroPresentedOfferingContext, toPackage } from '../purchases/models'
import { convertCustomVariablesToNativeMap } from './customVariables'
import { createPaywallListener } from './nativeListeners'
import { NativePaywallView } from './nativeViews'
import { resolvePurchaseLogic, type PurchaseLogic } from './purchaseLogic'
import type { FullScreenPaywallViewOptions, PaywallCallbacks } from './types'
import { stripPaywallCallbacks } from './stripPaywallCallbacks'
import { useNativeListener } from './useNativeListener'

/** Props for `RevenueCatUI.Paywall`. */
export interface FullScreenPaywallViewProps
  extends Omit<SharedViewProps, 'children'>, PaywallCallbacks {
  options?: FullScreenPaywallViewOptions
  /** Your app's purchase and restore code, for `purchasesAreCompletedBy: MY_APP`. Read when the paywall is first shown. */
  purchaseLogic?: PurchaseLogic
  /** Called when the paywall asks to close, such as from its close button. */
  onDismiss?: () => void
}

/** An embedded paywall. It fills its container unless `layout` says otherwise. */
export function Paywall({
  options,
  purchaseLogic,
  onDismiss,
  layout,
  ...props
}: FullScreenPaywallViewProps) {
  const latest = useEffectEvent(() => ({
    callbacks: props as PaywallCallbacks,
    onDismiss,
    purchaseLogic,
  }))
  const ref = useNativeListener<PaywallView, NitroPaywallListener>(() => ({
    ...createPaywallListener(() => latest().callbacks),
    onDismiss: () => latest().onDismiss?.(),
    onPerformPurchase: (packageToPurchase, requestId) => {
      const logic = latest().purchaseLogic
      if (logic) {
        void resolvePurchaseLogic(requestId, () =>
          logic.performPurchase({ packageToPurchase: toPackage(packageToPurchase) }),
        )
      }
    },
    onPerformRestore: (requestId) => {
      const logic = latest().purchaseLogic
      if (logic) {
        void resolvePurchaseLogic(requestId, () => logic.performRestore())
      }
    },
  }))
  const offering = options?.offering ?? undefined
  return (
    <NativePaywallView
      ref={ref}
      layout={{ flex: 1, ...layout }}
      options={{
        offeringIdentifier: offering?.identifier,
        presentedOfferingContext: toNitroPresentedOfferingContext(
          offering?.availablePackages?.[0]?.presentedOfferingContext,
        ),
        fontFamily: options?.fontFamily ?? undefined,
        displayCloseButton: options?.displayCloseButton ?? false,
        customVariables: convertCustomVariablesToNativeMap(options?.customVariables),
        footer: false,
        hasPurchaseLogic: purchaseLogic !== undefined,
        jsResumesPurchase: typeof props.onPurchasePackageInitiated === 'function',
      }}
      {...stripPaywallCallbacks(props)}
    />
  )
}
