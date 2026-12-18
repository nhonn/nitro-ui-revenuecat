import type { NitroCheckpointError } from './NitroCheckpointError'
import type { NitroCheckpointResult } from './NitroCheckpointResult'
import type { NitroCustomVariableValue } from './NitroCustomVariableValue'
import type { NitroFlowPresentationMode } from './NitroFlowPresentationMode'
import type { NitroPaywallPresentationParams } from './NitroPaywallPresentationParams'

/**
 * A checkpoint to start. Without `onPaywallPresentationRequested` the SDK presents paywalls itself, and without
 * `onErrorDialogRequested` it shows its default error dialogs.
 */
export interface NitroCheckpointOptions {
  readonly identifier: string
  /** Identifies this call in later `detach…` calls. */
  readonly callId: string
  readonly customVariables?: Record<string, NitroCustomVariableValue>
  readonly presentationMode: NitroFlowPresentationMode
  readonly onPassed: (checkpointResult: NitroCheckpointResult) => void
  readonly onError: (code: string, message: string) => void
  /** Answer with `NativePurchasesUI.completePaywallPresentation`. */
  readonly onPaywallPresentationRequested?: (
    requestId: string,
    params: NitroPaywallPresentationParams,
  ) => void
  /** Answer with `NativePurchasesUI.resolveErrorDialog`. */
  readonly onErrorDialogRequested?: (requestId: string, error: NitroCheckpointError) => void
}
