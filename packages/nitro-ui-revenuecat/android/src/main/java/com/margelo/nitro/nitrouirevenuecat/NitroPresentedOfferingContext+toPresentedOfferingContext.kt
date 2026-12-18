package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.PresentedOfferingContext

/** The RevenueCat context for this [NitroPresentedOfferingContext]. */
internal fun NitroPresentedOfferingContext.toPresentedOfferingContext(): PresentedOfferingContext =
  PresentedOfferingContext(
    offeringIdentifier,
    placementIdentifier,
    targetingContext?.let { PresentedOfferingContext.TargetingContext(it.revision.toInt(), it.ruleId) },
  )
