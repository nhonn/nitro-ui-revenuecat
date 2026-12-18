internal import Foundation

extension NitroCustomVariableValue {
  /// The custom variable for a string, number or boolean, or `nil` for any other value.
  init?(rawValue: Any) {
    switch rawValue {
    case let string as String: self = .second(string)
    case let number as NSNumber where DictionaryReader.isBoolean(number): self = .first(number.boolValue)
    case let number as NSNumber: self = .third(number.doubleValue)
    default: return nil
    }
  }

  /// The string, number or boolean, as purchases-hybrid-common reads custom variables.
  var rawValue: Any {
    switch self {
    case .first(let bool): return bool
    case .second(let string): return string
    case .third(let number): return number
    }
  }
}
