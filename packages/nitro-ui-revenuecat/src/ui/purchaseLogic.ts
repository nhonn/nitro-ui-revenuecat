import type { PurchasesError, PurchasesPackage } from '@revenuecat/purchases-typescript-internal'
import { NativePurchasesUI } from '../specs/NativePurchasesUI.nitro'

/** The outcome of a purchase or restore your app performs for a paywall. */
export enum PURCHASE_LOGIC_RESULT {
  SUCCESS = 'SUCCESS',
  CANCELLATION = 'CANCELLATION',
  ERROR = 'ERROR',
}

/** The result of a purchase or restore your app performs for a paywall. */
export type PurchaseLogicResult =
  | { result: PURCHASE_LOGIC_RESULT.SUCCESS }
  | { result: PURCHASE_LOGIC_RESULT.CANCELLATION }
  | { result: PURCHASE_LOGIC_RESULT.ERROR; error?: PurchasesError }

/**
 * Purchases and restores your app performs for a paywall, when `purchasesAreCompletedBy` is `MY_APP`. The paywall
 * calls these instead of purchasing through RevenueCat.
 */
export interface PurchaseLogic {
  performPurchase: (args: { packageToPurchase: PurchasesPackage }) => Promise<PurchaseLogicResult>
  performRestore: () => Promise<PurchaseLogicResult>
}

/** Runs `operation` and reports its result to the paywall that requested it. */
export async function resolvePurchaseLogic(
  requestId: string,
  operation: () => Promise<PurchaseLogicResult>,
): Promise<void> {
  try {
    const outcome = await operation()
    const errorMessage =
      outcome.result === PURCHASE_LOGIC_RESULT.ERROR && outcome.error
        ? outcome.error.message
        : undefined
    NativePurchasesUI.resolvePurchaseLogicResult(requestId, outcome.result, errorMessage)
  } catch (error) {
    NativePurchasesUI.resolvePurchaseLogicResult(
      requestId,
      PURCHASE_LOGIC_RESULT.ERROR,
      error instanceof Error ? error.message : undefined,
    )
  }
}
