/** The stage of a checkpoint flow that failed, as `CheckpointErrorKind`. */
export type NitroCheckpointErrorKind =
  'flowCouldNotBeShown' | 'flowActionFailed' | 'flowResultSyncFailed'
