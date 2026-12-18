internal import Foundation
internal import NitroModules

extension AnyJSON {
  /// Encodes a Foundation value, such as a purchases-hybrid-common dictionary, as JSON.
  ///
  /// Values JSON cannot represent are converted first: dates to milliseconds since 1970, URLs to strings,
  /// non-finite numbers to `null` and anything else to its description.
  init(jsonObject: Any?) {
    let sanitized = AnyJSON.sanitize(jsonObject)
    // `sanitize` only produces JSON-compatible values, so serialization cannot fail.
    let data = (try? JSONSerialization.data(withJSONObject: sanitized, options: [.fragmentsAllowed])) ?? Data("null".utf8)
    self.init(data: data)
  }

  /// Decodes this JSON to Foundation values, with `NSNull` for `null`.
  func jsonObject() throws -> Any {
    return try JSONSerialization.jsonObject(with: data, options: [.fragmentsAllowed])
  }

  private static func sanitize(_ value: Any?) -> Any {
    switch value {
    case nil, is NSNull:
      return NSNull()
    case let string as String:
      return string
    case let number as NSNumber:
      return number.doubleValue.isFinite ? number : NSNull()
    case let dictionary as [AnyHashable: Any]:
      var result: [String: Any] = [:]
      for (key, element) in dictionary {
        result[String(describing: key.base)] = sanitize(element)
      }
      return result
    case let array as [Any?]:
      return array.map { sanitize($0) }
    case let set as Set<AnyHashable>:
      return set.map { sanitize($0.base) }
    case let date as Date:
      return date.timeIntervalSince1970 * 1000
    case let url as URL:
      return url.absoluteString
    case let some?:
      return String(describing: some)
    }
  }
}
