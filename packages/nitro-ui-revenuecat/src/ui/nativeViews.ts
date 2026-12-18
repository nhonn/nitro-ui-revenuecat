import { registerView, viewPropsSetters, type SharedViewProps } from 'nitro-ui-renderer'
import { CustomerCenterView } from '../specs/CustomerCenterView.nitro'
import type { NitroPaywallViewOptions } from '../specs/models/NitroPaywallViewOptions'
import { PaywallView } from '../specs/PaywallView.nitro'

/** Props of the internal native view behind `RevenueCatUI`'s paywall components. */
export interface NativePaywallViewProps extends Omit<SharedViewProps, 'children'> {
  options: NitroPaywallViewOptions
}

/** Props of the internal native view behind `RevenueCatUI.CustomerCenterView`. */
export interface NativeCustomerCenterViewProps extends Omit<SharedViewProps, 'children'> {
  shouldShowCloseButton: boolean
}

declare module 'nitro-ui-renderer' {
  interface ViewDefinitionMap {
    RevenueCatPaywallView: { view: PaywallView; props: NativePaywallViewProps }
    RevenueCatCustomerCenterView: {
      view: CustomerCenterView
      props: NativeCustomerCenterViewProps
    }
  }
}

export const NativePaywallView = /* @__PURE__ */ registerView(
  'RevenueCatPaywallView',
  () => new PaywallView(),
  {
    ...viewPropsSetters,
    options: (view, options) => view.setOptions(options),
  },
)

export const NativeCustomerCenterView = /* @__PURE__ */ registerView(
  'RevenueCatCustomerCenterView',
  () => new CustomerCenterView(),
  {
    ...viewPropsSetters,
    shouldShowCloseButton: (view, shouldShowCloseButton) =>
      view.setShouldShowCloseButton(shouldShowCloseButton),
  },
)
