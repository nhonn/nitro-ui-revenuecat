package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.PurchasesError
import com.revenuecat.purchases.PurchasesErrorCode
import com.revenuecat.purchases.hybridcommon.mappers.map

/** A [NitroPurchasesError] with this code, such as `UnsupportedError` for an API this platform does not offer. */
internal fun PurchasesErrorCode.toNitroPurchasesError(message: String): NitroPurchasesError =
  PurchasesError(this, message).map().toNitroPurchasesError()
