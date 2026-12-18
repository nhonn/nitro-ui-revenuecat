internal import UIKit

/// A view that embeds a child view controller once it joins a window, so the controller's SwiftUI content reads
/// traits and safe areas from the nearest parent view controller.
///
/// The controller is created on first attach by `makeController`, which runs after the hybrid view received its first
/// props, and stays until the view is released.
final class ViewControllerHostView: UIView {
  /// Creates the embedded controller. Return `nil` to try again on the next attach.
  var makeController: (() -> UIViewController?)?
  private(set) var controller: UIViewController?

  override func didMoveToWindow() {
    super.didMoveToWindow()
    if window == nil {
      detachController()
    } else {
      attachController()
    }
  }

  private func attachController() {
    guard let parent = nearestViewController else { return }
    if controller == nil {
      controller = makeController?()
    }
    guard let controller, controller.parent == nil else { return }
    parent.addChild(controller)
    controller.view.translatesAutoresizingMaskIntoConstraints = false
    addSubview(controller.view)
    NSLayoutConstraint.activate([
      controller.view.topAnchor.constraint(equalTo: topAnchor),
      controller.view.bottomAnchor.constraint(equalTo: bottomAnchor),
      controller.view.leadingAnchor.constraint(equalTo: leadingAnchor),
      controller.view.trailingAnchor.constraint(equalTo: trailingAnchor),
    ])
    controller.didMove(toParent: parent)
  }

  private func detachController() {
    guard let controller, controller.parent != nil else { return }
    controller.willMove(toParent: nil)
    controller.view.removeFromSuperview()
    controller.removeFromParent()
  }

  private var nearestViewController: UIViewController? {
    var responder: UIResponder? = next
    while let current = responder {
      if let viewController = current as? UIViewController {
        return viewController
      }
      responder = current.next
    }
    return nil
  }
}
