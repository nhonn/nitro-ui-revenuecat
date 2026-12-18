import type { NitroErrorDialogOutcomeType } from './NitroErrorDialogOutcomeType'

/** The app's answer to a checkpoint error dialog request. `message` and `buttonTitle` are set for `show`. */
export interface NitroErrorDialogOutcome {
  readonly type: NitroErrorDialogOutcomeType
  readonly message?: string
  readonly buttonTitle?: string
}
