internal import Foundation

/// The configuration `Purchases.configure` sends to native code, after the facade applied its defaults.
struct PurchasesSetup: Decodable {
  struct DangerousSettings: Decodable {
    var forceAllowTestStoreInReleaseBuilds: Bool?
  }

  var apiKey: String
  var appUserID: String?
  var purchasesAreCompletedBy: String?
  var userDefaultsSuiteName: String?
  var storeKitVersion: String?
  var shouldShowInAppMessagesAutomatically: Bool?
  var entitlementVerificationMode: String?
  var diagnosticsEnabled: Bool?
  var automaticDeviceIdentifierCollectionEnabled: Bool?
  var deviceIdentifierCollectionMode: String?
  var adTrackingEnabled: Bool?
  var preferredUILocaleOverride: String?
  var useExternalPurchaseCustomLinks: Bool?
  var enableExternalPurchasesInSimulator: Bool?
  var dangerousSettings: DangerousSettings?
  var iamEnabled: Bool?
  var keychainAccessGroup: String?
}
