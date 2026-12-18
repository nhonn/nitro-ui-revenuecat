import type {
  CustomerInfo,
  PurchasesEntitlementInfo,
  PurchasesOffering,
  PurchasesStoreProduct,
} from '@revenuecat/purchases-typescript-internal'
import { NativePurchasesUI } from '../specs/NativePurchasesUI.nitro'
import type { NitroCheckpointResult } from '../specs/models/NitroCheckpointResult'
import type { NitroErrorDialogOutcome } from '../specs/models/NitroErrorDialogOutcome'
import type { NitroPaywallPresentationParams } from '../specs/models/NitroPaywallPresentationParams'
import { toOffering } from '../purchases/models'
import { nitroModelConverter } from '../purchases/nitroModel'
import {
  convertCustomVariablesToNativeMap,
  customVariablesFromNativeMap,
  type CustomVariables,
} from './customVariables'

/** How a checkpoint presents its flow. */
export enum FLOW_PRESENTATION_MODE {
  DEFAULT = 'DEFAULT',
  MODAL_FULL_SCREEN = 'MODAL_FULL_SCREEN',
  MODAL_SHEET = 'MODAL_SHEET',
}

export interface ObtainedEntitlement {
  entitlementInfo: PurchasesEntitlementInfo
}

export interface ObtainedProduct {
  product: PurchasesStoreProduct
}

/** What the user obtained in a checkpoint's flow. */
export interface FlowResult {
  obtainedEntitlements: ObtainedEntitlement[]
  obtainedProducts: ObtainedProduct[]
}

/** The result of a passed checkpoint. `flow` is `null` when the checkpoint passed without showing a flow. */
export interface CheckpointResult {
  flow: FlowResult | null
  customer: CustomerInfo
}

/** Whether the customer has `entitlementIdentifier` active after the checkpoint. */
export function hasEntitlement(result: CheckpointResult, entitlementIdentifier: string): boolean {
  return Object.prototype.hasOwnProperty.call(
    result.customer.entitlements.active,
    entitlementIdentifier,
  )
}

export type CheckpointErrorKind =
  'flowCouldNotBeShown' | 'flowActionFailed' | 'flowResultSyncFailed'

/** An error a checkpoint can show a dialog for. */
export interface CheckpointError {
  kind: CheckpointErrorKind
  code: number
  message: string
}

export interface CheckpointErrorDialog {
  message: string
  primaryButtonTitle: string
}

/** How to handle a checkpoint error: show a custom dialog, the default one, or none. */
export type CheckpointErrorDialogOutcome =
  { type: 'show'; dialog: CheckpointErrorDialog } | { type: 'useDefault' } | { type: 'suppress' }

/** How a custom-presented paywall ended. */
export enum PAYWALL_PRESENTATION_RESULT {
  CONTINUED = 'CONTINUED',
  CLOSED = 'CLOSED',
  NAVIGATED_BACK = 'NAVIGATED_BACK',
}

/** What a custom paywall presenter shows. */
export interface PaywallPresentationParams {
  checkpointIdentifier: string
  customVariables: CustomVariables
  presentationMode: FLOW_PRESENTATION_MODE
  offering: PurchasesOffering
}

/** Presents a checkpoint's paywall yourself. Call `completion` exactly once after dismissing it. */
export type PaywallPresenter = (
  params: PaywallPresentationParams,
  completion: (result: PAYWALL_PRESENTATION_RESULT) => void,
) => void | Promise<void>

export interface CheckpointParams {
  customVariables?: CustomVariables
  presentationMode?: FLOW_PRESENTATION_MODE
  errorDialogFactory?: (
    error: CheckpointError,
  ) => CheckpointErrorDialogOutcome | Promise<CheckpointErrorDialogOutcome>
  /** Overrides the presenter from {@link setPaywallPresenter}. `null` uses the native presentation. */
  paywallPresenter?: PaywallPresenter | null
}

const toCheckpointResult = /* @__PURE__ */ nitroModelConverter<
  NitroCheckpointResult,
  CheckpointResult
>()

function toPaywallPresentationParams(
  params: NitroPaywallPresentationParams,
): PaywallPresentationParams {
  return {
    checkpointIdentifier: params.checkpointIdentifier,
    customVariables: customVariablesFromNativeMap(params.customVariables),
    presentationMode: FLOW_PRESENTATION_MODE[params.presentationMode],
    offering: toOffering(params.offering),
  }
}

let nextCallId = 0
const callIdPrefix = `${Date.now()}-${Math.random()}`
let globalPaywallPresenter: PaywallPresenter | null = null

function toErrorDialogOutcome(value: unknown): CheckpointErrorDialogOutcome {
  if (typeof value === 'object' && value !== null) {
    const outcome = value as { type?: unknown; dialog?: unknown }
    if (outcome.type === 'useDefault' || outcome.type === 'suppress') {
      return { type: outcome.type }
    }
    if (outcome.type === 'show' && typeof outcome.dialog === 'object' && outcome.dialog !== null) {
      const { message, primaryButtonTitle } = outcome.dialog as Partial<CheckpointErrorDialog>
      if (
        typeof message === 'string' &&
        message.length > 0 &&
        typeof primaryButtonTitle === 'string' &&
        primaryButtonTitle.length > 0
      ) {
        return { type: 'show', dialog: { message, primaryButtonTitle } }
      }
    }
  }
  throw new Error(
    'errorDialogFactory must return a show outcome with non-empty message and primaryButtonTitle, useDefault, or suppress.',
  )
}

function toNativeErrorDialogOutcome(
  outcome: CheckpointErrorDialogOutcome,
): NitroErrorDialogOutcome {
  if (outcome.type !== 'show') {
    return { type: outcome.type }
  }
  return {
    type: 'show',
    message: outcome.dialog.message,
    buttonTitle: outcome.dialog.primaryButtonTitle,
  }
}

/**
 * Runs the checkpoint `identifier`: RevenueCat decides whether to show a flow, such as a paywall, and calls
 * `onPassed` once the user may continue. Returns a function that stops listening, for example when the screen
 * unmounts.
 *
 * @experimental This API may change or be removed in a future release.
 */
export function checkpoint(
  identifier: string,
  onPassed: (result: CheckpointResult) => void,
  params: CheckpointParams = {},
): () => void {
  const callId = `${callIdPrefix}-${++nextCallId}`
  const paywallPresenter =
    params.paywallPresenter === undefined ? globalPaywallPresenter : params.paywallPresenter
  const errorDialogFactory = params.errorDialogFactory
  let isActive = true
  let detached = false
  let activePaywallRequestId: string | undefined

  const presentPaywall = (requestId: string, presentation: NitroPaywallPresentationParams) => {
    if (!paywallPresenter) {
      return
    }
    activePaywallRequestId = requestId
    let didComplete = false
    const complete = (result: PAYWALL_PRESENTATION_RESULT) => {
      if (didComplete) {
        return
      }
      didComplete = true
      activePaywallRequestId = undefined
      NativePurchasesUI.completePaywallPresentation(requestId, result)
      if (result === PAYWALL_PRESENTATION_RESULT.NAVIGATED_BACK) {
        isActive = false
      }
    }
    try {
      Promise.resolve(paywallPresenter(toPaywallPresentationParams(presentation), complete)).catch(
        () => complete(PAYWALL_PRESENTATION_RESULT.NAVIGATED_BACK),
      )
    } catch {
      complete(PAYWALL_PRESENTATION_RESULT.NAVIGATED_BACK)
    }
  }

  const answerErrorDialog = async (requestId: string, error: CheckpointError) => {
    if (!errorDialogFactory) {
      return
    }
    let outcome: CheckpointErrorDialogOutcome = { type: 'useDefault' }
    try {
      outcome = toErrorDialogOutcome(await errorDialogFactory(error))
    } catch (factoryError) {
      console.warn(
        '[RevenueCatUI] Using the default checkpoint error dialog because errorDialogFactory failed:',
        factoryError,
      )
    }
    if (!detached) {
      NativePurchasesUI.resolveErrorDialog(requestId, toNativeErrorDialogOutcome(outcome))
    }
  }

  NativePurchasesUI.checkpoint({
    identifier,
    callId,
    customVariables: convertCustomVariablesToNativeMap(params.customVariables),
    presentationMode: params.presentationMode ?? FLOW_PRESENTATION_MODE.DEFAULT,
    onPassed: (result) => {
      if (isActive) {
        isActive = false
        onPassed(toCheckpointResult(result))
      }
    },
    onError: () => {
      isActive = false
    },
    onPaywallPresentationRequested: paywallPresenter ? presentPaywall : undefined,
    onErrorDialogRequested: errorDialogFactory
      ? (requestId, error) => void answerErrorDialog(requestId, error)
      : undefined,
  })

  return () => {
    isActive = false
    if (detached) {
      return
    }
    detached = true
    if (paywallPresenter) {
      NativePurchasesUI.detachPaywallPresenter(callId, activePaywallRequestId)
    }
    if (errorDialogFactory) {
      NativePurchasesUI.detachErrorDialogFactory(callId)
    }
  }
}

/**
 * Presents the paywalls of every later checkpoint with `presenter`, unless a checkpoint passes its own.
 * `null` restores the native presentation.
 *
 * @experimental This API may change or be removed in a future release.
 */
export function setPaywallPresenter(presenter: PaywallPresenter | null): void {
  globalPaywallPresenter = presenter
}
