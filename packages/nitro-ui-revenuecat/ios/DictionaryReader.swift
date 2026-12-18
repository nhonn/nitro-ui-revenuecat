internal import Foundation
internal import NitroModules

/// Reads the typed values of a purchases-hybrid-common dictionary, throwing with the key path when a required value
/// is missing or has the wrong type. `NSNull` reads as absent.
struct DictionaryReader {
  private let values: [String: Any]
  private let path: String

  init(_ values: [String: Any], path: String = "") {
    self.values = values
    self.path = path
  }

  /// Reads `value` as a dictionary, or throws when it is not one.
  init(value: Any, path: String) throws {
    guard let values = value as? [String: Any] else {
      throw DictionaryReader.mismatch(path: path, expected: "an object", value: value)
    }
    self.init(values, path: path)
  }

  // MARK: Scalars

  func string(_ key: String) throws -> String {
    return try required(key, optionalString)
  }

  func optionalString(_ key: String) throws -> String? {
    return try optional(key) { value, path in
      guard let string = value as? String else { throw DictionaryReader.mismatch(path: path, expected: "a string", value: value) }
      return string
    }
  }

  func double(_ key: String) throws -> Double {
    return try required(key, optionalDouble)
  }

  func optionalDouble(_ key: String) throws -> Double? {
    return try optional(key, DictionaryReader.double(_:path:))
  }

  func bool(_ key: String) throws -> Bool {
    return try required(key, optionalBool)
  }

  func optionalBool(_ key: String) throws -> Bool? {
    return try optional(key) { value, path in
      guard let number = value as? NSNumber, DictionaryReader.isBoolean(number) else {
        throw DictionaryReader.mismatch(path: path, expected: "a boolean", value: value)
      }
      return number.boolValue
    }
  }

  func strings(_ key: String) throws -> [String] {
    return try required(key, optionalStrings)
  }

  func optionalStrings(_ key: String) throws -> [String]? {
    return try optional(key) { value, path in
      guard let strings = value as? [String] else {
        throw DictionaryReader.mismatch(path: path, expected: "an array of strings", value: value)
      }
      return strings
    }
  }

  // MARK: Enums

  /// Reads a string enum, using `fallback` for values this version does not know.
  func enumeration<T>(_ key: String, _ parse: (String) -> T?, fallback: T? = nil) throws -> T {
    let string = try self.string(key)
    if let value = parse(string) ?? fallback { return value }
    throw RuntimeError("\(keyPath(key)) has the unknown value \"\(string)\".")
  }

  /// Reads an optional string enum. Values this version does not know read as absent.
  func optionalEnumeration<T>(_ key: String, _ parse: (String) -> T?) throws -> T? {
    return try optionalString(key).flatMap(parse)
  }

  /// Reads a numeric enum, using `fallback` for values this version does not know.
  func intEnumeration<T>(_ key: String, _ parse: (Int) -> T?, fallback: T? = nil) throws -> T {
    let number = try double(key)
    if let value = Int(exactly: number).flatMap(parse) ?? fallback { return value }
    throw RuntimeError("\(keyPath(key)) has the unknown value \(number).")
  }

  /// Reads an optional numeric enum. Values this version does not know read as absent.
  func optionalIntEnumeration<T>(_ key: String, _ parse: (Int) -> T?) throws -> T? {
    return try optionalDouble(key).flatMap { Int(exactly: $0) }.flatMap(parse)
  }

  // MARK: Models

  func model<T>(_ key: String, _ decode: (DictionaryReader) throws -> T) throws -> T {
    return try required(key) { try optionalModel($0, decode) }
  }

  func optionalModel<T>(_ key: String, _ decode: (DictionaryReader) throws -> T) throws -> T? {
    return try optional(key) { value, path in try decode(DictionaryReader(value: value, path: path)) }
  }

  func models<T>(_ key: String, _ decode: (DictionaryReader) throws -> T) throws -> [T] {
    return try required(key) { try optionalModels($0, decode) }
  }

  func optionalModels<T>(_ key: String, _ decode: (DictionaryReader) throws -> T) throws -> [T]? {
    return try optional(key) { value, path in
      try DictionaryReader.array(value, path: path).enumerated().map { index, element in
        try decode(DictionaryReader(value: element, path: "\(path)[\(index)]"))
      }
    }
  }

  /// Reads an array of models, leaving out the elements `decode` returns `nil` for.
  func compactModels<T>(_ key: String, _ decode: (DictionaryReader) throws -> T?) throws -> [T] {
    let array = try required(key) { key in
      try optional(key) { value, path in try DictionaryReader.array(value, path: path) }
    }
    return try array.enumerated().compactMap { index, element in
      try decode(DictionaryReader(value: element, path: "\(keyPath(key))[\(index)]"))
    }
  }

  func modelMap<T>(_ key: String, _ decode: (DictionaryReader) throws -> T) throws -> [String: T] {
    return try model(key) { try $0.entries(decode) }
  }

  /// Reads every value of this dictionary as a model, leaving out `NSNull` values.
  func entries<T>(_ decode: (DictionaryReader) throws -> T) throws -> [String: T] {
    var result: [String: T] = [:]
    for (key, value) in values where !(value is NSNull) {
      result[key] = try decode(DictionaryReader(value: value, path: keyPath(key)))
    }
    return result
  }

  // MARK: Dictionaries

  /// Reads a dictionary of optional strings, such as expiration dates by product identifier.
  func optionalStringMap(_ key: String) throws -> [String: String?] {
    let dictionary = try model(key) { $0 }
    var result: [String: String?] = [:]
    for entryKey in dictionary.values.keys {
      result[entryKey] = try dictionary.optionalString(entryKey)
    }
    return result
  }

  /// Reads a dictionary without a fixed shape, such as an offering's metadata.
  func jsonMap(_ key: String) throws -> [String: AnyJSON] {
    let dictionary = try model(key) { $0 }
    return dictionary.values.mapValues { AnyJSON(jsonObject: $0) }
  }

  /// Reads paywall custom variables, leaving out values that are not strings, numbers or booleans.
  func customVariables(_ key: String) throws -> [String: NitroCustomVariableValue] {
    let dictionary = try model(key) { $0 }
    return dictionary.values.compactMapValues(NitroCustomVariableValue.init(rawValue:))
  }

  // MARK: Helpers

  private func keyPath(_ key: String) -> String {
    return path.isEmpty ? key : "\(path).\(key)"
  }

  private func optional<T>(_ key: String, _ convert: (Any, String) throws -> T) throws -> T? {
    guard let value = values[key], !(value is NSNull) else { return nil }
    return try convert(value, keyPath(key))
  }

  private func required<T>(_ key: String, _ read: (String) throws -> T?) throws -> T {
    guard let value = try read(key) else {
      throw RuntimeError("\(keyPath(key)) is missing.")
    }
    return value
  }

  private static func double(_ value: Any, path: String) throws -> Double {
    guard let number = value as? NSNumber, !isBoolean(number) else {
      throw mismatch(path: path, expected: "a number", value: value)
    }
    return number.doubleValue
  }

  /// Whether `number` is a boolean. `is Bool` would also match the numbers 0 and 1.
  static func isBoolean(_ number: NSNumber) -> Bool {
    return CFGetTypeID(number) == CFBooleanGetTypeID()
  }

  private static func array(_ value: Any, path: String) throws -> [Any] {
    guard let array = value as? [Any] else { throw mismatch(path: path, expected: "an array", value: value) }
    return array
  }

  private static func mismatch(path: String, expected: String, value: Any) -> RuntimeError {
    return RuntimeError("\(path) is \(type(of: value)), not \(expected).")
  }
}
