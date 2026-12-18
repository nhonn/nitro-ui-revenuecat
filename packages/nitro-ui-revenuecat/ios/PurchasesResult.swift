internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommon
internal import RevenueCat

/// Builds the `{ result }` and `{ error }` envelopes that `NativePurchases` promises resolve with.
enum PurchasesResult {
  static func success(_ value: Any?) -> AnyJSON {
    return AnyJSON(jsonObject: ["result": value ?? NSNull()])
  }

  static func failure(_ error: ErrorContainer) -> AnyJSON {
    return AnyJSON(jsonObject: ["error": payload(of: error)])
  }

  /// The `{ code, message, info }` value of an error envelope, also sent to authentication error listeners.
  static func payload(of error: ErrorContainer) -> [String: Any] {
    return ["code": error.code, "message": error.message, "info": error.info]
  }

  /// A failure for an API the running OS version or platform does not offer.
  static func unsupported(_ description: String) -> AnyJSON {
    let error = NSError(
      domain: ErrorCode.errorDomain,
      code: ErrorCode.unsupportedError.rawValue,
      userInfo: [NSLocalizedDescriptionKey: description]
    )
    return failure(ErrorContainer(error: error, extraPayload: [:]))
  }

  /// A pending promise and the purchases-hybrid-common completion block that settles it.
  static func pending() -> (any Promise<AnyJSON>, ([String: Any]?, ErrorContainer?) -> Void) {
    let promise = Promise_NitroModules__AnyJSON.pending()
    return (promise, { value, error in
      if let error {
        promise.resolve(result: failure(error))
      } else {
        promise.resolve(result: success(value))
      }
    })
  }

  /// A promise already resolved with `envelope`.
  static func resolved(_ envelope: AnyJSON) -> any Promise<AnyJSON> {
    let promise = Promise_NitroModules__AnyJSON.pending()
    promise.resolve(result: envelope)
    return promise
  }
}
