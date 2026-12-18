internal import UIKit

extension UIApplication {
  /// Whether a foreground scene has a key window with a root view controller, which purchases-hybrid-common's
  /// presentations need. Without one they return without calling their completion.
  var hasForegroundRootViewController: Bool {
    let scene = connectedScenes.first { $0.activationState == .foregroundActive } as? UIWindowScene
    return scene?.keyWindow?.rootViewController != nil
  }
}
