import type { NitroCustomerInfo } from './NitroCustomerInfo'
import type { NitroFlowResult } from './NitroFlowResult'

/** The outcome of a passed checkpoint, as `CheckpointResult`. `flow` is absent when no flow was shown. */
export interface NitroCheckpointResult {
  readonly flow?: NitroFlowResult
  readonly customer: NitroCustomerInfo
}
