---
title: Identity
description: Anonymous users, logging in and logging out.
---

# Identity

RevenueCat starts every install with an **anonymous** app user ID (`$RCAnonymousID:…`). Purchases belong to that ID until you identify the user.

## Log in

When your own sign-in succeeds:

```ts
const { customerInfo, created } = await Purchases.logIn(user.id)
```

`logIn` aliases the anonymous user's purchases to `user.id`. `created` is `true` when RevenueCat had never seen that ID.

If you know the user at startup, pass `appUserID` to `configure` instead of calling `logIn`.

:::warning
Never use an email address, a device ID or another guessable value as the app user ID. Use your backend's stable, opaque user ID.
:::

## Log out

```ts
const customerInfo = await Purchases.logOut()
```

The SDK continues with a new anonymous user. Calling `logOut` while the user is already anonymous rejects with `LOG_OUT_ANONYMOUS_USER_ERROR`; check `isAnonymous()` first.

## Read the current user

```ts
const appUserID = await Purchases.getAppUserID()
const anonymous = await Purchases.isAnonymous()
```

## Identity providers (experimental)

With `iamEnabled: true` in `configure`, RevenueCat can identify users with a credential from Sign in with Apple, Google, Firebase, Facebook or an OIDC provider:

```ts
import { IDENTITY_SOURCE, Purchases } from 'nitro-ui-revenuecat'

const customerInfo = await Purchases.logInWithIdentity({
  source: IDENTITY_SOURCE.SIGN_IN_WITH_APPLE,
  token: identityToken,
})
const accessToken = await Purchases.getCurrentAccessToken()
```

`addAccessTokenUpdatedListener` and `addAuthenticationErrorListener` report token changes and authentication errors no call returned. These APIs may change in a future release.
