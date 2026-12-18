import {
  convertCustomVariablesToNativeMap,
  CustomVariableValue,
  Purchases,
} from 'nitro-ui-revenuecat'
import { describe, expect, it } from 'nitro-ui-harness'

// Runs inside the example app against the native module, without configuring the SDK or using the network.
// Name platform-only files `*.ios.harness.ts` or `*.android.harness.ts`.
describe('Purchases', () => {
  it('reports whether it is configured', async () => {
    expect(typeof (await Purchases.isConfigured())).toBe('boolean')
  })

  it('reports whether the device can make payments', async () => {
    expect(typeof (await Purchases.canMakePayments())).toBe('boolean')
  })

  it('rejects calls that need a configured SDK before configure', async () => {
    if (await Purchases.isConfigured()) return
    await expect(Purchases.getCustomerInfo()).rejects.toBeInstanceOf(
      Purchases.UninitializedPurchasesError,
    )
  })
})

describe('RevenueCatUI custom variables', () => {
  it('converts values and skips non-finite numbers', () => {
    expect(
      convertCustomVariablesToNativeMap({
        name: CustomVariableValue.string('Ada'),
        count: CustomVariableValue.number(3),
        premium: CustomVariableValue.boolean(true),
        broken: CustomVariableValue.number(Number.NaN),
      }),
    ).toEqual({ name: 'Ada', count: 3, premium: true })
  })
})
