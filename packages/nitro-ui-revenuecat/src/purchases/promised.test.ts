import { expect, test } from 'bun:test'
import { promised } from './promised'

test('resolves with the result and turns a throw into a rejection, as async does', async () => {
  expect(await promised(() => 42)).toBe(42)
  const failing = promised(() => {
    throw new Error('not configured')
  })
  expect(failing).toBeInstanceOf(Promise)
  expect(await failing.catch((error: unknown) => error)).toEqual(new Error('not configured'))
})
