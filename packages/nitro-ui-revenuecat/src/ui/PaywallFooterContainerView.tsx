import type { AnyJSON } from 'nitro-core'
import { ScrollView, ScrollViewContent, View, type SharedViewProps } from 'nitro-ui-renderer'
import type { ReactNode } from 'react'
import type { PaywallView } from '../specs/PaywallView.nitro'
import { toJSON } from '../purchases/nativeResult'
import { convertCustomVariablesToNativeMap } from './customVariables'
import { dispatchPaywallEvent } from './dispatchEvents'
import { NativePaywallView } from './nativeViews'
import type { FooterPaywallViewOptions, PaywallCallbacks } from './types'
import { stripPaywallCallbacks } from './stripPaywallCallbacks'
import { useNativeEvents } from './useNativeEvents'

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
  const callbacks: PaywallCallbacks = props
  const ref = useNativeEvents<PaywallView>((event: AnyJSON) => {
    if (dispatchPaywallEvent(event, callbacks)) return
    if ((event as { type: string }).type === 'onDismiss') onDismiss?.()
  })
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
        options={toJSON({
          footer: true,
          offering: options?.offering ?? undefined,
          fontFamily: options?.fontFamily ?? undefined,
          customVariables: convertCustomVariablesToNativeMap(options?.customVariables) ?? undefined,
        })}
      />
    </View>
  )
}
