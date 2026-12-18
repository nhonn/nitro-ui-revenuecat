internal import Foundation

extension NitroErrorDialogOutcome {
  /// This outcome as `CheckpointProxy.resolveErrorDialog` reads it: `{ type, dialog: { message, buttonTitle } }`.
  var dictionary: [String: Any] {
    var values: [String: Any] = ["type": type.stringValue]
    if type == .show {
      values["dialog"] = ["message": message ?? "", "buttonTitle": buttonTitle ?? ""]
    }
    return values
  }
}
