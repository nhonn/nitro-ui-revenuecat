import { NativePurchasesUI } from '../specs/NativePurchasesUI.nitro'
import { createCustomerCenterListener } from './nativeListeners'
import type { PresentCustomerCenterParams } from './types'

/** Presents the Customer Center and resolves once it is dismissed. */
export async function presentCustomerCenter(params?: PresentCustomerCenterParams): Promise<void> {
  const callbacks = params?.callbacks
  await NativePurchasesUI.presentCustomerCenter(
    callbacks ? createCustomerCenterListener(() => callbacks) : undefined,
  )
}
