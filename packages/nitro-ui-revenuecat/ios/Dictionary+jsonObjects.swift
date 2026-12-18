internal import Foundation
internal import NitroModules

extension Dictionary where Key == String, Value == AnyJSON {
  /// Decodes these JSON values to Foundation values, with `NSNull` for `null`.
  func jsonObjects() throws -> [String: Any] {
    return try mapValues { try $0.jsonObject() }
  }
}
