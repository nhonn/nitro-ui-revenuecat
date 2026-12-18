import type { AnyJSON } from 'nitro-core'
import { registerView, viewPropsSetters, type SharedViewProps } from 'nitro-ui-renderer'
import { CustomerCenterView } from '../specs/CustomerCenterView.nitro'
import { PaywallView } from '../specs/PaywallView.nitro'

/** Props of the internal native views behind `RevenueCatUI`'s components. */
export interface NativeUIViewProps extends Omit<SharedViewProps, 'children'> {
  options: AnyJSON
}

declare module 'nitro-ui-renderer' {
  interface ViewDefinitionMap {
    RevenueCatPaywallView: { view: PaywallView; props: NativeUIViewProps }
    RevenueCatCustomerCenterView: { view: CustomerCenterView; props: NativeUIViewProps }
  }
}

export const NativePaywallView = registerView('RevenueCatPaywallView', () => new PaywallView(), {
  ...viewPropsSetters,
  options: (view, options) => view.setOptions(options),
})

export const NativeCustomerCenterView = registerView(
  'RevenueCatCustomerCenterView',
  () => new CustomerCenterView(),
  {
    ...viewPropsSetters,
    options: (view, options) => view.setOptions(options),
  },
)
