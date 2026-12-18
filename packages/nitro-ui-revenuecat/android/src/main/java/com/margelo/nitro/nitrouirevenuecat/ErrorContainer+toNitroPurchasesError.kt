package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.hybridcommon.ErrorContainer

/** The error purchases-hybrid-common reports through an [ErrorContainer]. */
internal fun ErrorContainer.toNitroPurchasesError(): NitroPurchasesError =
  NitroPurchasesError(
    code = code.toDouble(),
    message = message,
    readableErrorCode = info["readableErrorCode"] as? String ?: "",
    underlyingErrorMessage = info["underlyingErrorMessage"] as? String ?: "",
  )
