import { Android, iOS, type AnyJSON } from 'nitro-core'
import type { View } from 'nitro-ui-renderer/hybrids'

export * from '#nitro/CustomerCenterView'

/** Internal native view that embeds the Customer Center. App code uses `RevenueCatUI.CustomerCenterView` instead. */
@iOS({ language: 'swift', implementation: { className: 'HybridCustomerCenterView' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridCustomerCenterView' } })
export declare class CustomerCenterView extends View {
  public constructor()
  /** Sets `shouldShowCloseButton`, which iOS reads before the view is first shown. */
  setOptions(options: AnyJSON): void
  /** Receives the Customer Center's `{ type, ...body }` events, or stops them with `undefined`. */
  setOnEvent(callback: ((event: AnyJSON) => void) | undefined): void
}
