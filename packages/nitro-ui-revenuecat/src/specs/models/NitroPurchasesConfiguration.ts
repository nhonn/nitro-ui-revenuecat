import type { NitroAndroidStore } from './NitroAndroidStore'
import type { NitroDeviceIdentifierCollectionMode } from './NitroDeviceIdentifierCollectionMode'
import type { NitroEntitlementVerificationMode } from './NitroEntitlementVerificationMode'
import type { NitroPurchasesAreCompletedByType } from './NitroPurchasesAreCompletedByType'
import type { NitroStoreKitVersion } from './NitroStoreKitVersion'

/** The configuration `Purchases.configure` sends to native code, after it applied its defaults. */
export interface NitroPurchasesConfiguration {
  readonly apiKey: string
  readonly appUserID?: string
  readonly purchasesAreCompletedBy: NitroPurchasesAreCompletedByType
  readonly storeKitVersion: NitroStoreKitVersion
  readonly iamEnabled: boolean
  readonly userDefaultsSuiteName?: string
  readonly shouldShowInAppMessagesAutomatically?: boolean
  readonly entitlementVerificationMode?: NitroEntitlementVerificationMode
  readonly pendingTransactionsForPrepaidPlansEnabled?: boolean
  readonly diagnosticsEnabled?: boolean
  readonly adTrackingEnabled?: boolean
  readonly automaticDeviceIdentifierCollectionEnabled?: boolean
  readonly deviceIdentifierCollectionMode?: NitroDeviceIdentifierCollectionMode
  readonly preferredUILocaleOverride?: string
  readonly useExternalPurchaseCustomLinks?: boolean
  readonly enableExternalPurchasesInSimulator?: boolean
  readonly keychainAccessGroup?: string
  readonly forceAllowTestStoreInReleaseBuilds?: boolean
  /** Android only. `AMAZON` when `useAmazon` is set. */
  readonly store?: NitroAndroidStore
  /** Android only. */
  readonly galaxyBillingMode?: string
}
