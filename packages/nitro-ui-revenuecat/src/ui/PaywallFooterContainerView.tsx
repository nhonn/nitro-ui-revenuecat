import { ScrollView, ScrollViewContent, View, type SharedViewProps } from 'nitro-ui-renderer'
import { useEffectEvent, type ReactNode } from 'react'
import type { NitroPaywallListener } from '../specs/models/NitroPaywallListener'
import type { PaywallView } from '../specs/PaywallView.nitro'
import { toNitroPresentedOfferingContext } from '../purchases/models'
import { convertCustomVariablesToNativeMap } from './customVariables'
import { createPaywallListener } from './nativeListeners'
import { NativePaywallView } from './nativeViews'
import type { FooterPaywallViewOptions, PaywallCallbacks } from './types'
import { stripPaywallCallbacks } from './stripPaywallCallbacks'
import { useNativeListener } from './useNativeListener'

/** The overlap between the scrolling content and the footer, matching the footer's corner radius. */
const FOOTER_OVERLAP = 20

/** Props for `RevenueCatUI.OriginalTemplatePaywallFooterContainerView`. */
export interface FooterPaywallViewProps
  extends
    Omit<SharedViewProps, 'children'>,
    Omit<
      PaywallCallbacks,
      'onPurchasePackageInitiated' | 'onWebCheckoutOpened' | 'onUrlOpened' | 'onInteraction'
    > {
  /** Your content, scrolled above the footer. */
  children?: ReactNode
  options?: FooterPaywallViewOptions
  onDismiss?: () => void
}

/**
 * Your content in a scroll view, with a paywall footer for an original-template paywall below it. The footer sizes
 * itself to its content and expands over the scroll view when the user opens all plans.
 */
export function OriginalTemplatePaywallFooterContainerView({
  children,
  options,
  onDismiss,
  layout,
  ...props
}: FooterPaywallViewProps) {
  const latest = useEffectEvent(() => ({ callbacks: props as PaywallCallbacks, onDismiss }))
  const ref = useNativeListener<PaywallView, NitroPaywallListener>(() => ({
    ...createPaywallListener(() => latest().callbacks),
    onDismiss: () => latest().onDismiss?.(),
  }))
  const offering = options?.offering ?? undefined
  return (
    <View layout={{ flex: 1, ...layout }} {...stripPaywallCallbacks(props)}>
      <ScrollView layout={{ flex: 1 }}>
        <ScrollViewContent layout={{ flexGrow: 1, paddingBottom: FOOTER_OVERLAP }}>
          {children}
        </ScrollViewContent>
      </ScrollView>
      <NativePaywallView
        ref={ref}
        layout={{ marginTop: -FOOTER_OVERLAP }}
        options={{
          offeringIdentifier: offering?.identifier,
          presentedOfferingContext: toNitroPresentedOfferingContext(
            offering?.availablePackages?.[0]?.presentedOfferingContext,
          ),
          fontFamily: options?.fontFamily ?? undefined,
          displayCloseButton: false,
          customVariables: convertCustomVariablesToNativeMap(options?.customVariables),
          footer: true,
          hasPurchaseLogic: false,
          jsResumesPurchase: false,
        }}
      />
    </View>
  )
}
