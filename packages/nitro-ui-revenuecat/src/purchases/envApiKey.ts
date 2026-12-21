import { Platform } from 'nitro-ui-core'

/**
 * The current platform's API key from the app's `.env` files. The NitroUI bundler inlines each
 * `process.env.NITRO_PUBLIC_*` read at build time, so each key is written out in full. An empty value counts as unset.
 */
export function envApiKey(): string | undefined {
  const key =
    Platform.OS === 'ios'
      ? process.env.NITRO_PUBLIC_REVENUECAT_IOS_API_KEY
      : process.env.NITRO_PUBLIC_REVENUECAT_ANDROID_API_KEY
  return key || undefined
}
