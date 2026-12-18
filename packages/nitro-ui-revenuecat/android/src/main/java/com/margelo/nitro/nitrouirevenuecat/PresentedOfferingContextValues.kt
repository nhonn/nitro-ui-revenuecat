package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.PresentedOfferingContext

/** Reads a serialized `PresentedOfferingContext` for `offeringIdentifier`, as the JavaScript types carry it. */
internal object PresentedOfferingContextValues {
  fun toContext(offeringIdentifier: String, values: Map<*, *>?): PresentedOfferingContext {
    if (values == null) {
      return PresentedOfferingContext(offeringIdentifier)
    }
    val targeting = values["targetingContext"] as? Map<*, *>
    val revision = (targeting?.get("revision") as? Number)?.toInt()
    val ruleId = targeting?.get("ruleId") as? String
    val targetingContext =
      if (revision != null && ruleId != null) PresentedOfferingContext.TargetingContext(revision, ruleId) else null
    return PresentedOfferingContext(offeringIdentifier, values["placementIdentifier"] as? String, targetingContext)
  }
}
