import type { AnyJSON } from 'nitro-core'
import type { SharedViewProps } from 'nitro-ui-renderer'
import type { CustomerCenterView as CustomerCenterViewHybrid } from '../specs/CustomerCenterView.nitro'
import { toJSON } from '../purchases/nativeResult'
import { dispatchCustomerCenterEvent } from './dispatchEvents'
import { NativeCustomerCenterView } from './nativeViews'
import type { CustomerCenterCallbacks } from './types'
import { useNativeEvents } from './useNativeEvents'

/** Props for `RevenueCatUI.CustomerCenterView`. */
export interface CustomerCenterViewProps
  extends Omit<SharedViewProps, 'children'>, CustomerCenterCallbacks {
  /** Called when the Customer Center asks to close. */
  onDismiss?: () => void
  /** iOS only. Whether the Customer Center shows a close button. Defaults to `true`. */
  shouldShowCloseButton?: boolean
}

/** An embedded Customer Center. It fills its container unless `layout` says otherwise. */
export function CustomerCenterView({
  onDismiss,
  shouldShowCloseButton = true,
  layout,
  onFeedbackSurveyCompleted,
  onShowingManageSubscriptions,
  onRestoreCompleted,
  onRestoreFailed,
  onRestoreStarted,
  onRefundRequestStarted,
  onRefundRequestCompleted,
  onManagementOptionSelected,
  onCustomActionSelected,
  onPromotionalOfferSucceeded,
  ...props
}: CustomerCenterViewProps) {
  const callbacks: CustomerCenterCallbacks = {
    onFeedbackSurveyCompleted,
    onShowingManageSubscriptions,
    onRestoreCompleted,
    onRestoreFailed,
    onRestoreStarted,
    onRefundRequestStarted,
    onRefundRequestCompleted,
    onManagementOptionSelected,
    onCustomActionSelected,
    onPromotionalOfferSucceeded,
  }
  const ref = useNativeEvents<CustomerCenterViewHybrid>((event: AnyJSON) => {
    if (dispatchCustomerCenterEvent(event, callbacks)) return
    if ((event as { type: string }).type === 'onDismiss') onDismiss?.()
  })
  return (
    <NativeCustomerCenterView
      ref={ref}
      layout={{ flex: 1, ...layout }}
      options={toJSON({ shouldShowCloseButton })}
      {...props}
    />
  )
}
