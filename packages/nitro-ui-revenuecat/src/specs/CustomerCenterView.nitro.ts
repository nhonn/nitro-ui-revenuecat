import { Android, iOS } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'
import type { NitroCustomerCenterListener } from './models/NitroCustomerCenterListener'

export * from '#nitro/CustomerCenterView'

/** Internal native view that embeds the Customer Center. App code uses `RevenueCatUI.CustomerCenterView` instead. */
@iOS({ language: 'swift', implementation: { className: 'HybridCustomerCenterView' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridCustomerCenterView' } })
export declare class CustomerCenterView extends View {
  public constructor()
  /** iOS only. Whether the Customer Center shows a close button. iOS reads it before the view is first shown. */
  setShouldShowCloseButton(shouldShowCloseButton: boolean): void
  /** Receives the Customer Center's events, or stops them with `undefined`. */
  setListener(listener: NitroCustomerCenterListener | undefined): void
}
