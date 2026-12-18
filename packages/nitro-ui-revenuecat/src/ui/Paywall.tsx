import type { AnyJSON } from 'nitro-core'
import type { SharedViewProps } from 'nitro-ui-renderer'
import type { PaywallView } from '../specs/PaywallView.nitro'
import { toJSON } from '../purchases/nativeResult'
import { convertCustomVariablesToNativeMap } from './customVariables'
import { dispatchPaywallEvent } from './dispatchEvents'
import { NativePaywallView } from './nativeViews'
import { resolvePurchaseLogic, type PurchaseLogic } from './purchaseLogic'
import type { FullScreenPaywallViewOptions, PaywallCallbacks } from './types'
import { stripPaywallCallbacks } from './stripPaywallCallbacks'
import { useNativeEvents } from './useNativeEvents'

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
  const callbacks: PaywallCallbacks = props
  const ref = useNativeEvents<PaywallView>((event: AnyJSON) => {
    if (dispatchPaywallEvent(event, callbacks)) return
    const { type, requestId, packageBeingPurchased } = event as unknown as {
      type: string
      requestId: string
      packageBeingPurchased: Parameters<PurchaseLogic['performPurchase']>[0]['packageToPurchase']
    }
    if (type === 'onDismiss') {
      onDismiss?.()
    } else if (type === 'onPerformPurchase' && purchaseLogic) {
      void resolvePurchaseLogic(requestId, () =>
        purchaseLogic.performPurchase({ packageToPurchase: packageBeingPurchased }),
      )
    } else if (type === 'onPerformRestore' && purchaseLogic) {
      void resolvePurchaseLogic(requestId, () => purchaseLogic.performRestore())
    }
  })
  return (
    <NativePaywallView
      ref={ref}
      layout={{ flex: 1, ...layout }}
      options={toJSON({
        offering: options?.offering ?? undefined,
        fontFamily: options?.fontFamily ?? undefined,
        displayCloseButton: options?.displayCloseButton ?? false,
        customVariables: convertCustomVariablesToNativeMap(options?.customVariables) ?? undefined,
        hasPurchaseLogic: purchaseLogic !== undefined,
        jsResumesPurchase: typeof props.onPurchasePackageInitiated === 'function',
      })}
      {...stripPaywallCallbacks(props)}
    />
  )
}
