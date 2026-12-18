import type { NitroIdentitySource } from './NitroIdentitySource'

/** A credential from an identity provider, as `IdentityCredential`. */
export interface NitroIdentityCredential {
  readonly source: NitroIdentitySource
  readonly token: string
  readonly email?: string
}
