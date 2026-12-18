internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommon

/// Adapts purchases-hybrid-common completion blocks to a Nitro method's `onSuccess` and `onError` callbacks.
enum HybridCompletion {
  /// A completion that decodes the result dictionary with `decode`. A result it cannot decode is reported as an
  /// error, because the operation's outcome cannot be delivered.
  static func decoding<T>(
    _ decode: @escaping (DictionaryReader) throws -> T,
    onSuccess: any Callback<(T), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) -> ([String: Any]?, ErrorContainer?) -> Void {
    return { value, error in
      if let error {
        onError(NitroPurchasesError(error))
        return
      }
      deliver({ try decode(DictionaryReader(value ?? [:])) }, onSuccess: onSuccess, onError: onError)
    }
  }

  /// Calls `onSuccess` with the value `make` returns, or `onError` when it throws.
  static func deliver<T>(
    _ make: () throws -> T,
    onSuccess: any Callback<(T), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) {
    let value: T
    do {
      value = try make()
    } catch {
      onError(NitroPurchasesError(unreadableResult: error))
      return
    }
    onSuccess(value)
  }
}
