package com.margelo.nitro.nitrouirevenuecat

import android.content.res.AssetManager
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import com.revenuecat.purchases.ui.revenuecatui.ExperimentalPreviewRevenueCatUIPurchasesAPI
import com.revenuecat.purchases.ui.revenuecatui.fonts.CustomFontProvider
import com.revenuecat.purchases.ui.revenuecatui.fonts.PaywallFont
import com.revenuecat.purchases.ui.revenuecatui.fonts.PaywallFontFamily

/**
 * Loads a paywall font family from the app's `assets/fonts` folder, as react-native-purchases-ui does: `name.ttf`
 * or `name.otf` is the regular face, with `_bold`, `_italic` and `_bold_italic` suffixes for the other faces.
 */
@OptIn(ExperimentalPreviewRevenueCatUIPurchasesAPI::class)
internal object PaywallFonts {
  private const val FONT_PATH = "fonts/"
  private val fileExtensions = arrayOf(".ttf", ".otf")
  private val faces =
    listOf(
      Triple("", FontWeight.Normal, FontStyle.Normal),
      Triple("_bold", FontWeight.Bold, FontStyle.Normal),
      Triple("_italic", FontWeight.Normal, FontStyle.Italic),
      Triple("_bold_italic", FontWeight.Bold, FontStyle.Italic),
    )

  /** The family for presented paywalls, or `null` when no face of `name` exists. */
  fun paywallFontFamily(name: String, assets: AssetManager): PaywallFontFamily? {
    val fonts =
      faceFiles(name, assets).map { (fileName, weight, style) ->
        PaywallFont.AssetFont(path = FONT_PATH + fileName, fontWeight = weight, fontStyle = style.value)
      }
    return if (fonts.isEmpty()) null else PaywallFontFamily(fonts)
  }

  /** The font provider for embedded paywalls, or `null` when no face of `name` exists. */
  fun fontProvider(name: String, assets: AssetManager): CustomFontProvider? {
    val fonts =
      faceFiles(name, assets).map { (fileName, weight, style) ->
        Font(path = FONT_PATH + fileName, assetManager = assets, weight = weight, style = style)
      }
    return if (fonts.isEmpty()) null else CustomFontProvider(FontFamily(fonts))
  }

  private fun faceFiles(name: String, assets: AssetManager): List<Triple<String, FontWeight, FontStyle>> {
    val existing = assets.list(FONT_PATH)?.toSet().orEmpty()
    return faces.flatMap { (suffix, weight, style) ->
      fileExtensions.map { extension -> Triple("$name$suffix$extension", weight, style) }
    }.filter { (fileName) -> fileName in existing }
  }
}
