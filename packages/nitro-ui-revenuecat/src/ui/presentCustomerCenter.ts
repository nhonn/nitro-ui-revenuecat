import { NativePurchasesUI } from '../specs/NativePurchasesUI.nitro'
import { toJSON } from '../purchases/nativeResult'
import { dispatchCustomerCenterEvent } from './dispatchEvents'
import type { PresentCustomerCenterParams } from './types'

/** Presents the Customer Center and resolves once it is dismissed. */
export async function presentCustomerCenter(params?: PresentCustomerCenterParams): Promise<void> {
  const callbacks = params?.callbacks
  await NativePurchasesUI.presentCustomerCenter(
    toJSON({ shouldShowCloseButton: true }),
    callbacks ? (event) => dispatchCustomerCenterEvent(event, callbacks) : undefined,
  )
}
