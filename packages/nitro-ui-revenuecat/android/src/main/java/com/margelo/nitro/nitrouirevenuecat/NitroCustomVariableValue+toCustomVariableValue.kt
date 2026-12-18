package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.ui.revenuecatui.CustomVariableValue

/** This value as an embedded paywall view's custom variable. */
internal fun NitroCustomVariableValue.toCustomVariableValue(): CustomVariableValue =
  match(
    { CustomVariableValue.Boolean(it) },
    { CustomVariableValue.String(it) },
    { CustomVariableValue.Number(it) },
  )
