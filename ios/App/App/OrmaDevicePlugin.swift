import Foundation
import Capacitor
import CoreLocation
import UIKit

// Device features the app's pages need (app-device.js).
//
// keepAwake stops the screen locking while hike mode is on, as the website's
// screen wake lock does in a browser.
//
// startWalkTrack / takeWalkFixes / stopWalkTrack record a walk's positions
// natively, so a walk keeps recording with the screen locked or the phone in
// a pocket. The web view is suspended in the background, so the positions
// wait here and the page collects them when it is back (takeWalkFixes).
// Tracking runs only between Start and Pause or Finish, and iOS shows its
// blue location pill meanwhile. It needs only the "while using the app"
// permission: a walk started on screen may carry on in the background
// (UIBackgroundModes location in Info.plist). ORMA never asks for "Always".
// Other location (the blue dot, "near you") goes through Capacitor's
// Geolocation plugin (app-geolocation.js).
@objc(OrmaDevicePlugin)
public class OrmaDevicePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "OrmaDevicePlugin"
    public let jsName = "OrmaDevice"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "keepAwake", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "startWalkTrack", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "takeWalkFixes", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stopWalkTrack", returnType: CAPPluginReturnPromise),
    ]

    // Made on the main thread, which CLLocationManager needs for its events.
    private var tracker: WalkTracker?

    @objc func keepAwake(_ call: CAPPluginCall) {
        let on = call.getBool("on") ?? true
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = on
            call.resolve()
        }
    }

    @objc func startWalkTrack(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let tracker = self.tracker ?? WalkTracker()
            self.tracker = tracker
            let status = tracker.authorization()
            if status == .denied || status == .restricted {
                call.reject("Location permission was denied.", "DENIED")
                return
            }
            tracker.start()
            call.resolve(["background": true])
        }
    }

    @objc func takeWalkFixes(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let tracker = self.tracker else {
                call.resolve(["fixes": [], "tracking": false])
                return
            }
            let (fixes, error) = tracker.take()
            var result: [String: Any] = ["fixes": fixes, "tracking": tracker.isTracking]
            if let error = error { result["error"] = error }
            call.resolve(result)
        }
    }

    @objc func stopWalkTrack(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard let tracker = self.tracker else {
                call.resolve(["fixes": []])
                return
            }
            tracker.stop()
            let (fixes, _) = tracker.take()
            call.resolve(["fixes": fixes])
        }
    }
}

// One walk's positions, kept until the page collects them. Used on the main
// thread only.
final class WalkTracker: NSObject, CLLocationManagerDelegate {
    // About 5 hours of one fix a second; past that the oldest go first.
    private static let maxBuffered = 20000

    private let manager = CLLocationManager()
    private var buffer: [[String: Any]] = []
    private var lastError: String?
    private var backgroundSession: AnyObject?
    private(set) var isTracking = false

    override init() {
        super.init()
        manager.delegate = self
        manager.desiredAccuracy = kCLLocationAccuracyBest
        manager.distanceFilter = kCLDistanceFilterNone
        manager.activityType = .fitness
        manager.pausesLocationUpdatesAutomatically = false
    }

    func authorization() -> CLAuthorizationStatus {
        return manager.authorizationStatus
    }

    // Called while the page is on screen (the walker tapped Start), which is
    // what lets iOS carry on once the app goes to the background.
    func start() {
        if isTracking { return }
        lastError = nil
        if manager.authorizationStatus == .notDetermined {
            manager.requestWhenInUseAuthorization()
        }
        manager.allowsBackgroundLocationUpdates = true
        manager.showsBackgroundLocationIndicator = true
        if #available(iOS 17.0, *) {
            backgroundSession = CLBackgroundActivitySession()
        }
        manager.startUpdatingLocation()
        isTracking = true
    }

    func stop() {
        if !isTracking { return }
        manager.stopUpdatingLocation()
        manager.allowsBackgroundLocationUpdates = false
        if #available(iOS 17.0, *) {
            (backgroundSession as? CLBackgroundActivitySession)?.invalidate()
        }
        backgroundSession = nil
        isTracking = false
    }

    func take() -> ([[String: Any]], String?) {
        let fixes = buffer
        let error = lastError
        buffer.removeAll()
        lastError = nil
        return (fixes, error)
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        for location in locations where location.horizontalAccuracy >= 0 {
            var fix: [String: Any] = [
                "lat": location.coordinate.latitude,
                "lng": location.coordinate.longitude,
                "accuracy": location.horizontalAccuracy,
                "timestamp": (location.timestamp.timeIntervalSince1970 * 1000).rounded(),
            ]
            if location.verticalAccuracy >= 0 { fix["altitude"] = location.altitude }
            if location.speed >= 0 { fix["speed"] = location.speed }
            buffer.append(fix)
        }
        if buffer.count > WalkTracker.maxBuffered {
            buffer.removeFirst(buffer.count - WalkTracker.maxBuffered)
        }
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        // locationUnknown is passing: iOS keeps trying on its own.
        if let clError = error as? CLError, clError.code == .locationUnknown { return }
        lastError = (error as? CLError)?.code == .denied ? "denied" : "unavailable"
    }
}
