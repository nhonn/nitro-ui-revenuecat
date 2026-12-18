internal import Foundation
internal import NitroModules

/// Builds the `{ type, ...body }` events the `NativePurchasesUI` bridge and the paywall views send to JavaScript.
enum UIEvent {
  static func make(_ type: String, _ body: [String: Any] = [:]) -> AnyJSON {
    var event = body
    event["type"] = type
    return AnyJSON(jsonObject: event)
  }
}
