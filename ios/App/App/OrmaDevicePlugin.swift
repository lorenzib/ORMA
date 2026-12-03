import Foundation
import Capacitor
import UIKit

// Keeps the screen on for the app's pages (app-device.js): keepAwake stops the
// screen locking while a walk is recorded or hike mode is on, as the website's
// screen wake lock does in a browser. Location goes through Capacitor's
// Geolocation plugin (app-geolocation.js).
@objc(OrmaDevicePlugin)
public class OrmaDevicePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "OrmaDevicePlugin"
    public let jsName = "OrmaDevice"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "keepAwake", returnType: CAPPluginReturnPromise),
    ]

    @objc func keepAwake(_ call: CAPPluginCall) {
        let on = call.getBool("on") ?? true
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = on
            call.resolve()
        }
    }
}
