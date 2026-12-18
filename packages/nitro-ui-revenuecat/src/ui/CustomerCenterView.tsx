import type { SharedViewProps } from 'nitro-ui-renderer'
import { useEffectEvent } from 'react'
import type { CustomerCenterView as CustomerCenterViewHybrid } from '../specs/CustomerCenterView.nitro'
import type { NitroCustomerCenterListener } from '../specs/models/NitroCustomerCenterListener'
import { createCustomerCenterListener } from './nativeListeners'
import { NativeCustomerCenterView } from './nativeViews'
import type { CustomerCenterCallbacks } from './types'
import { useNativeListener } from './useNativeListener'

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
  const latest = useEffectEvent(() => ({ callbacks, onDismiss }))
  const ref = useNativeListener<CustomerCenterViewHybrid, NitroCustomerCenterListener>(() => ({
    ...createCustomerCenterListener(() => latest().callbacks),
    onDismiss: () => latest().onDismiss?.(),
  }))
  return (
    <NativeCustomerCenterView
      ref={ref}
      layout={{ flex: 1, ...layout }}
      shouldShowCloseButton={shouldShowCloseButton}
      {...props}
    />
  )
}
