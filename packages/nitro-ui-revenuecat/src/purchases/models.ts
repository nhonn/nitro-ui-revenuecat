import {
  WebPurchaseRedemptionResultType,
  type AdRewardConfiguration,
  type ConfiguredAdRewards,
  type CustomerAttribute,
  type CustomerInfo,
  type IntroEligibility,
  type LogInResult,
  type MakePurchaseResult,
  type PaywallInteractionEvent,
  type PresentedOfferingContext,
  type PurchasesOffering,
  type PurchasesOfferings,
  type PurchasesPackage,
  type PurchasesPromotionalOffer,
  type PurchasesStoreProduct,
  type PurchasesStoreTransaction,
  type PurchasesVirtualCurrencies,
  type PurchasesWinBackOffer,
  type Storefront,
  type WebPurchaseRedemptionResult,
} from '@revenuecat/purchases-typescript-internal'
import type { NitroAdReward } from '../specs/models/NitroAdReward'
import type { NitroConfiguredAdRewards } from '../specs/models/NitroConfiguredAdRewards'
import type { NitroCustomerAttribute } from '../specs/models/NitroCustomerAttribute'
import type { NitroCustomerInfo } from '../specs/models/NitroCustomerInfo'
import type { NitroIntroEligibility } from '../specs/models/NitroIntroEligibility'
import type { NitroLogInResult } from '../specs/models/NitroLogInResult'
import type { NitroMakePurchaseResult } from '../specs/models/NitroMakePurchaseResult'
import type { NitroOffering } from '../specs/models/NitroOffering'
import type { NitroOfferings } from '../specs/models/NitroOfferings'
import type { NitroPackage } from '../specs/models/NitroPackage'
import type { NitroPaywallInteractionEvent } from '../specs/models/NitroPaywallInteractionEvent'
import type { NitroPresentedOfferingContext } from '../specs/models/NitroPresentedOfferingContext'
import type { NitroPromotionalOffer } from '../specs/models/NitroPromotionalOffer'
import type { NitroRewardVerificationResult } from '../specs/models/NitroRewardVerificationResult'
import type { NitroRewardVerificationToken } from '../specs/models/NitroRewardVerificationToken'
import type { NitroStorefront } from '../specs/models/NitroStorefront'
import type { NitroStoreProduct } from '../specs/models/NitroStoreProduct'
import type { NitroStoreProductDiscount } from '../specs/models/NitroStoreProductDiscount'
import type { NitroStoreTransaction } from '../specs/models/NitroStoreTransaction'
import type { NitroVerifiedReward } from '../specs/models/NitroVerifiedReward'
import type { NitroVirtualCurrencies } from '../specs/models/NitroVirtualCurrencies'
import type { NitroWebPurchaseRedemptionResult } from '../specs/models/NitroWebPurchaseRedemptionResult'
import type { RewardVerificationResult, RewardVerificationToken, VerifiedReward } from './adTypes'
import { nitroModelConverter } from './nitroModel'
import { toPurchasesError } from './purchasesError'

// Each converter below only compiles while its Nitro model matches the RevenueCat type it produces.

export const toCustomerInfo = /* @__PURE__ */ nitroModelConverter<NitroCustomerInfo, CustomerInfo>()
export const toLogInResult = /* @__PURE__ */ nitroModelConverter<NitroLogInResult, LogInResult>()
export const toStoreTransaction = /* @__PURE__ */ nitroModelConverter<
  NitroStoreTransaction,
  PurchasesStoreTransaction
>()
export const toMakePurchaseResult = /* @__PURE__ */ nitroModelConverter<
  NitroMakePurchaseResult,
  MakePurchaseResult
>()
export const toOfferings = /* @__PURE__ */ nitroModelConverter<NitroOfferings, PurchasesOfferings>()
export const toOffering = /* @__PURE__ */ nitroModelConverter<NitroOffering, PurchasesOffering>()
export const toPackage = /* @__PURE__ */ nitroModelConverter<NitroPackage, PurchasesPackage>()
export const toStoreProduct = /* @__PURE__ */ nitroModelConverter<
  NitroStoreProduct,
  PurchasesStoreProduct
>()
export const toWinBackOffer = /* @__PURE__ */ nitroModelConverter<
  NitroStoreProductDiscount,
  PurchasesWinBackOffer
>()
export const toPromotionalOffer = /* @__PURE__ */ nitroModelConverter<
  NitroPromotionalOffer,
  PurchasesPromotionalOffer
>()
export const toIntroEligibility = /* @__PURE__ */ nitroModelConverter<
  NitroIntroEligibility,
  IntroEligibility
>()
export const toStorefront = /* @__PURE__ */ nitroModelConverter<NitroStorefront, Storefront>()
export const toVirtualCurrencies = /* @__PURE__ */ nitroModelConverter<
  NitroVirtualCurrencies,
  PurchasesVirtualCurrencies
>()
export const toCustomerAttribute = /* @__PURE__ */ nitroModelConverter<
  NitroCustomerAttribute,
  CustomerAttribute
>()
export const toRewardVerificationToken = /* @__PURE__ */ nitroModelConverter<
  NitroRewardVerificationToken,
  RewardVerificationToken
>()

/** `PaywallInteractionEvent` leaves absent fields `undefined`, as Nitro does, so it needs no conversion. */
export function toPaywallInteractionEvent(
  event: NitroPaywallInteractionEvent,
): PaywallInteractionEvent {
  return event
}

/** The Nitro model of a `PresentedOfferingContext` passed back to native code. */
export function toNitroPresentedOfferingContext(
  context: PresentedOfferingContext | null | undefined,
): NitroPresentedOfferingContext | undefined {
  if (context == null) {
    return undefined
  }
  return {
    offeringIdentifier: context.offeringIdentifier,
    placementIdentifier: context.placementIdentifier ?? undefined,
    targetingContext: context.targetingContext ?? undefined,
  }
}

/** Fails on a variant the native side added that this switch does not know. */
function unknownVariant(value: never): never {
  throw new Error(`Unknown variant: ${JSON.stringify(value)}`)
}

function toAdRewardConfiguration(reward: NitroAdReward): AdRewardConfiguration {
  switch (reward.type) {
    case 'virtual_currency':
      return { type: 'virtual_currency', code: reward.code ?? '', amount: reward.amount ?? 0 }
    case 'entitlement':
      return {
        type: 'entitlement',
        identifier: reward.identifier ?? '',
        durationSeconds: reward.durationSeconds ?? 0,
      }
    case 'unsupported_reward':
      return { type: 'unsupported_reward' }
    default:
      return unknownVariant(reward.type)
  }
}

export function toConfiguredAdRewards(adRewards: NitroConfiguredAdRewards): ConfiguredAdRewards {
  if (adRewards.reward === undefined) {
    return { reward: null, moreRewards: [] }
  }
  return {
    reward: toAdRewardConfiguration(adRewards.reward),
    moreRewards: adRewards.moreRewards.map(toAdRewardConfiguration),
  }
}

function toVerifiedReward(reward: NitroVerifiedReward): VerifiedReward {
  switch (reward.type) {
    case 'virtual_currency':
      return { type: 'virtual_currency', code: reward.code ?? '', amount: reward.amount ?? 0 }
    case 'entitlement':
      return {
        type: 'entitlement',
        identifier: reward.identifier ?? '',
        expiresAt: reward.expiresAt ?? '',
        expiresAtMillis: reward.expiresAtMillis ?? 0,
      }
    case 'no_reward':
      return { type: 'no_reward' }
    case 'unsupported_reward':
      return { type: 'unsupported_reward' }
    default:
      return unknownVariant(reward.type)
  }
}

export function toRewardVerificationResult(
  result: NitroRewardVerificationResult,
): RewardVerificationResult {
  return {
    reward: result.reward === undefined ? undefined : toVerifiedReward(result.reward),
    moreRewards: result.moreRewards.map(toVerifiedReward),
    failed: result.failed,
  }
}

export function toWebPurchaseRedemptionResult(
  redemption: NitroWebPurchaseRedemptionResult,
): WebPurchaseRedemptionResult {
  switch (redemption.outcome) {
    case 'SUCCESS':
      if (redemption.customerInfo === undefined) {
        throw new Error('A successful web purchase redemption has no customer info.')
      }
      return {
        result: WebPurchaseRedemptionResultType.SUCCESS,
        customerInfo: toCustomerInfo(redemption.customerInfo),
      }
    case 'ERROR':
      if (redemption.error === undefined) {
        throw new Error('A failed web purchase redemption has no error.')
      }
      return {
        result: WebPurchaseRedemptionResultType.ERROR,
        error: toPurchasesError(redemption.error),
      }
    case 'PURCHASE_BELONGS_TO_OTHER_USER':
      return { result: WebPurchaseRedemptionResultType.PURCHASE_BELONGS_TO_OTHER_USER }
    case 'INVALID_TOKEN':
      return { result: WebPurchaseRedemptionResultType.INVALID_TOKEN }
    case 'EXPIRED':
      return {
        result: WebPurchaseRedemptionResultType.EXPIRED,
        obfuscatedEmail: redemption.obfuscatedEmail ?? '',
      }
    default:
      return unknownVariant(redemption.outcome)
  }
}
