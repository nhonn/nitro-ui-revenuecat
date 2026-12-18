internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommon
internal import RevenueCat

extension NitroPurchasesError {
  /// The error purchases-hybrid-common reports through an `ErrorContainer`.
  init(_ error: ErrorContainer) {
    self.init(
      code: Double(error.code),
      message: error.message,
      readableErrorCode: error.info["readableErrorCode"] as? String ?? "",
      underlyingErrorMessage: error.info["underlyingErrorMessage"] as? String ?? ""
    )
  }

  /// An `UnknownError` for a purchases-hybrid-common result this module could not read.
  init(unreadableResult error: any Error) {
    self.init(code: .unknownError, message: "Could not read the RevenueCat SDK's result: \(error.localizedDescription)")
  }

  /// An `UnsupportedError` for an API the running OS version or platform does not offer.
  init(unsupported message: String) {
    self.init(code: .unsupportedError, message: message)
  }

  private init(code: ErrorCode, message: String) {
    let error = NSError(domain: ErrorCode.errorDomain, code: code.rawValue, userInfo: [NSLocalizedDescriptionKey: message])
    self.init(ErrorContainer(error: error, extraPayload: [:]))
  }
}
