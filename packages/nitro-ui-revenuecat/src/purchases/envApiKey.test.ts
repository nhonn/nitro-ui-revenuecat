import { afterEach, expect, mock, test } from 'bun:test'

const Platform = { OS: 'ios' as 'ios' | 'android' }
void mock.module('nitro-ui-core', () => ({ Platform }))
const { envApiKey } = await import('./envApiKey')

afterEach(() => {
  delete process.env.NITRO_PUBLIC_REVENUECAT_IOS_API_KEY
  delete process.env.NITRO_PUBLIC_REVENUECAT_ANDROID_API_KEY
})

test("reads the current platform's key and treats an empty value as unset", () => {
  process.env.NITRO_PUBLIC_REVENUECAT_IOS_API_KEY = ''
  process.env.NITRO_PUBLIC_REVENUECAT_ANDROID_API_KEY = 'goog_key'
  expect(envApiKey()).toBeUndefined()
  process.env.NITRO_PUBLIC_REVENUECAT_IOS_API_KEY = 'appl_key'
  expect(envApiKey()).toBe('appl_key')
  Platform.OS = 'android'
  expect(envApiKey()).toBe('goog_key')
})
