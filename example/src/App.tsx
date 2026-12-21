import { useCallback, useEffect, useState } from 'react'
import { LOG_LEVEL, Purchases, RevenueCatUI, type CustomerInfo } from 'nitro-ui-revenuecat'
import {
  ScrollView,
  ScrollViewContent,
  Text,
  useColorScheme,
  useSafeAreaInsets,
} from 'nitro-ui-renderer'

import { Button } from './Button'

function describe(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

function summarize(customerInfo: CustomerInfo): string {
  const active = Object.keys(customerInfo.entitlements.active)
  return `${customerInfo.originalAppUserId}: ${active.length > 0 ? active.join(', ') : 'no active entitlements'}`
}

// Reads the key from NITRO_PUBLIC_REVENUECAT_* in .env.local.
const configureError = (() => {
  void Purchases.setLogLevel(LOG_LEVEL.DEBUG)
  try {
    Purchases.configure()
    return undefined
  } catch (error) {
    return describe(error)
  }
})()

export function App() {
  const insets = useSafeAreaInsets()
  const colorScheme = useColorScheme()
  const textColor = colorScheme === 'dark' ? 'white' : 'black'
  const [status, setStatus] = useState(configureError ?? 'Configuring…')

  useEffect(() => {
    if (configureError !== undefined) return undefined
    const listener = (customerInfo: CustomerInfo) => setStatus(summarize(customerInfo))
    Purchases.addCustomerInfoUpdateListener(listener)
    return () => {
      Purchases.removeCustomerInfoUpdateListener(listener)
    }
  }, [])

  const run = useCallback((label: string, action: () => Promise<string>) => {
    setStatus(`${label}…`)
    action().then(setStatus, (error: unknown) => setStatus(`${label} failed: ${describe(error)}`))
  }, [])

  const showOfferings = useCallback(
    () =>
      run('Loading offerings', async () => {
        const offerings = await Purchases.getOfferings()
        const packages = offerings.current?.availablePackages.map(
          (aPackage) => aPackage.product.priceString,
        )
        return `Current offering: ${offerings.current?.identifier ?? 'none'} (${packages?.join(', ') ?? 'no packages'})`
      }),
    [run],
  )
  const showCustomerInfo = useCallback(
    () => run('Loading customer info', async () => summarize(await Purchases.getCustomerInfo())),
    [run],
  )
  const presentPaywall = useCallback(
    () =>
      run(
        'Presenting paywall',
        async () => `Paywall result: ${await RevenueCatUI.presentPaywall()}`,
      ),
    [run],
  )
  const presentCustomerCenter = useCallback(
    () =>
      run('Presenting Customer Center', async () => {
        await RevenueCatUI.presentCustomerCenter()
        return 'Customer Center closed.'
      }),
    [run],
  )
  const restore = useCallback(
    () => run('Restoring purchases', async () => summarize(await Purchases.restorePurchases())),
    [run],
  )

  return (
    <ScrollView layout={{ flex: 1 }}>
      <ScrollViewContent
        layout={{
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
      >
        <Text fontSize={28} fontWeight="bold" color={textColor}>
          nitro-ui-revenuecat
        </Text>
        <Text color={0x666666ff} layout={{ marginTop: 8 }}>
          {status}
        </Text>
        <Button title="Get offerings" onPress={showOfferings} />
        <Button title="Get customer info" onPress={showCustomerInfo} />
        <Button title="Present paywall" onPress={presentPaywall} />
        <Button title="Present Customer Center" onPress={presentCustomerCenter} />
        <Button title="Restore purchases" onPress={restore} />
      </ScrollViewContent>
    </ScrollView>
  )
}
