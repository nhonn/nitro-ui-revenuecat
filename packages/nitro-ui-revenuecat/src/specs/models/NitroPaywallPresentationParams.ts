import type { NitroCustomVariableValue } from './NitroCustomVariableValue'
import type { NitroFlowPresentationMode } from './NitroFlowPresentationMode'
import type { NitroOffering } from './NitroOffering'

/** A checkpoint's request to present a paywall with the app's presenter, as `PaywallPresentationParams`. */
export interface NitroPaywallPresentationParams {
  readonly checkpointIdentifier: string
  readonly customVariables: Record<string, NitroCustomVariableValue>
  readonly presentationMode: NitroFlowPresentationMode
  readonly offering: NitroOffering
}
