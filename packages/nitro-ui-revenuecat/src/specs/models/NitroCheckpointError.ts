import type { NitroCheckpointErrorKind } from './NitroCheckpointErrorKind'

/** A failed step of a checkpoint flow, as `CheckpointError`. */
export interface NitroCheckpointError {
  readonly kind: NitroCheckpointErrorKind
  readonly code: number
  readonly message: string
}
