import type { AnyJSON } from 'nitro-core'

/**
 * The JavaScript value of a Nitro model after {@link nullify}: optional fields become `T | null`, as in RevenueCat's
 * public types, and `readonly` is dropped.
 */
export type Nullified<T> = [T] extends [AnyJSON]
  ? T
  : T extends readonly (infer Element)[]
    ? Nullified<Element>[]
    : T extends (...args: never[]) => unknown
      ? T
      : T extends object
        ? {
            -readonly [Key in keyof T]-?: undefined extends T[Key]
              ? Nullified<Exclude<T[Key], undefined>> | null
              : Nullified<T[Key]>
          }
        : T

/**
 * A RevenueCat public type with its string enums replaced by their values, which is how Nitro models them. Numeric
 * enums stay as they are, because the Nitro models use them directly.
 */
export type Loosened<T> = T extends string
  ? `${T}`
  : T extends readonly (infer Element)[]
    ? Loosened<Element>[]
    : T extends (...args: never[]) => unknown
      ? T
      : T extends object
        ? { -readonly [Key in keyof T]: Loosened<T[Key]> }
        : T

/**
 * A function that converts a Nitro model to the RevenueCat type `Public`, or, when the Nitro model does not match
 * that type, an error type that is not callable.
 */
export type NitroModelConverter<Model, Public> = [Nullified<Model>] extends [Loosened<Public>]
  ? (model: Model) => Public
  : { readonly nitroModelMismatch: Nullified<Model>; readonly expected: Loosened<Public> }

/** Replaces `undefined` values, which Nitro uses for absent optional fields, with `null`, deeply. */
export function nullify(value: unknown): unknown {
  if (value === undefined) {
    return null
  }
  if (Array.isArray(value)) {
    return value.map(nullify)
  }
  if (typeof value === 'object' && value !== null) {
    const result: Record<string, unknown> = {}
    for (const [key, element] of Object.entries(value)) {
      result[key] = nullify(element)
    }
    return result
  }
  return value
}

/**
 * Creates the converter from the Nitro model `Model` to the RevenueCat type `Public`. It only compiles to a callable
 * function when `Model`, with its optional fields as `null`, has every field of `Public` with a matching type, so a
 * RevenueCat update that changes a public type fails to compile until the Nitro model follows.
 */
export function nitroModelConverter<Model, Public>(): NitroModelConverter<Model, Public>
export function nitroModelConverter(): (value: unknown) => unknown {
  return nullify
}
