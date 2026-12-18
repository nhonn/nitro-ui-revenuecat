package com.margelo.nitro.nitrouirevenuecat

import android.annotation.SuppressLint
import android.content.Context
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout

/**
 * Hosts a RevenueCat Compose view, which fills the frame the layout gives it.
 *
 * A footer paywall instead sizes its height to its content: [contentHeight] measures it at the frame's width, and
 * [onContentSizeChange] runs when the content asks for a new layout.
 */
@SuppressLint("ViewConstructor")
internal class PaywallHostView(context: Context) : FrameLayout(context) {
  /** Set for a footer paywall, whose height comes from its content. */
  var onContentSizeChange: (() -> Unit)? = null
  private var content: View? = null
  private var notifyPosted = false

  fun setContent(view: View) {
    content?.let(::removeView)
    content = view
    addView(view, LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
  }

  /** The content's height in pixels at `widthPixels`, with the height left open. */
  fun contentHeight(widthPixels: Int): Int {
    val view = content ?: return 0
    if (onContentSizeChange == null) return 0
    view.measure(
      MeasureSpec.makeMeasureSpec(widthPixels, MeasureSpec.EXACTLY),
      MeasureSpec.makeMeasureSpec(0, MeasureSpec.UNSPECIFIED),
    )
    return view.measuredHeight
  }

  override fun requestLayout() {
    super.requestLayout()
    val onChange = onContentSizeChange ?: return
    if (notifyPosted) return
    notifyPosted = true
    post {
      notifyPosted = false
      onChange()
    }
  }
}
