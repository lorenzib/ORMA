import Foundation
import Capacitor
import CoreLocation
import UIKit

// The phone's own location and screen for the app's pages (app-device.js).
//
// Location: the web pages ask navigator.geolocation, which inside the app's
// web view shows a second, web-style question ("localhost would like to use
// your current location") on top of Apple's own, and asks it again after every
// launch. app-device.js sends those calls here instead, so the walker sees
// Apple's question once, with the reason in Info.plist. Only while the app is
// open: no background location.
//
// Screen: keepAwake stops the screen locking while a walk is recorded or hike
// mode is on, as the website's screen wake lock does in a browser.
@objc(OrmaDevicePlugin)
public class OrmaDevicePlugin: CAPPlugin, CAPBridgedPlugin, CLLocationManagerDelegate {
    public let identifier = "OrmaDevicePlugin"
    public let jsName = "OrmaDevice"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "getPosition", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "watchPosition", returnType: CAPPluginReturnCallback),
        CAPPluginMethod(name: "clearWatch", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "locationPermission", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "keepAwake", returnType: CAPPluginReturnPromise),
    ]

    // Touched on the main thread only.
    private var manager: CLLocationManager?
    private var waiting: [CAPPluginCall] = []          // one fix each, then done
    private var watches: [String: CAPPluginCall] = [:] // every fix until cleared

    private func locationManager() -> CLLocationManager {
        if let existing = manager { return existing }
        let created = CLLocationManager()
        created.delegate = self
        created.desiredAccuracy = kCLLocationAccuracyBest
        created.distanceFilter = kCLDistanceFilterNone
        created.activityType = .fitness
        manager = created
        return created
    }

    @objc func getPosition(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.waiting.append(call)
            self.startIfAllowed()
        }
    }

    @objc func watchPosition(_ call: CAPPluginCall) {
        call.keepAlive = true
        DispatchQueue.main.async {
            self.watches[call.callbackId] = call
            self.startIfAllowed()
        }
    }

    @objc func clearWatch(_ call: CAPPluginCall) {
        let id = call.getString("id") ?? ""
        DispatchQueue.main.async {
            if let watch = self.watches.removeValue(forKey: id) {
                watch.keepAlive = false
                self.bridge?.releaseCall(watch)
            }
            self.stopIfIdle()
            call.resolve()
        }
    }

    // The answer navigator.permissions.query({ name: 'geolocation' }) gives.
    @objc func locationPermission(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let state: String
            switch self.locationManager().authorizationStatus {
            case .notDetermined: state = "prompt"
            case .denied, .restricted: state = "denied"
            default: state = "granted"
            }
            call.resolve(["state": state])
        }
    }

    @objc func keepAwake(_ call: CAPPluginCall) {
        let on = call.getBool("on") ?? true
        DispatchQueue.main.async {
            UIApplication.shared.isIdleTimerDisabled = on
            call.resolve()
        }
    }

    // ---- Location ----------------------------------------------------------

    private var hasCallers: Bool { !waiting.isEmpty || !watches.isEmpty }

    private func startIfAllowed() {
        let lm = locationManager()
        switch lm.authorizationStatus {
        case .notDetermined:
            // Apple's question; the answer arrives in locationManagerDidChangeAuthorization.
            lm.requestWhenInUseAuthorization()
        case .denied, .restricted:
            failAll(code: "denied", message: "Location permission denied")
        default:
            lm.startUpdatingLocation()
        }
    }

    private func stopIfIdle() {
        if !hasCallers { manager?.stopUpdatingLocation() }
    }

    public func locationManagerDidChangeAuthorization(_ lm: CLLocationManager) {
        guard hasCallers else { return }
        switch lm.authorizationStatus {
        case .notDetermined:
            return
        case .denied, .restricted:
            failAll(code: "denied", message: "Location permission denied")
        default:
            lm.startUpdatingLocation()
        }
    }

    public func locationManager(_ lm: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let location = locations.last, location.horizontalAccuracy >= 0 else { return }
        let fix = position(location)
        let once = waiting
        waiting.removeAll()
        once.forEach { $0.resolve(fix) }
        watches.values.forEach { $0.resolve(fix) }
        stopIfIdle()
    }

    public func locationManager(_ lm: CLLocationManager, didFailWithError error: Error) {
        let code = (error as? CLError)?.code
        // "No fix yet" is not an answer: Core Location keeps trying.
        if code == .locationUnknown { return }
        if code == .denied {
            failAll(code: "denied", message: "Location permission denied")
        } else {
            failAll(code: "unavailable", message: error.localizedDescription)
        }
    }

    // One-off askers get their answer and are done; watches hear it and keep
    // listening, as a browser's watchPosition does.
    private func failAll(code: String, message: String) {
        let once = waiting
        waiting.removeAll()
        once.forEach { $0.reject(message, code) }
        watches.values.forEach { $0.reject(message, code) }
        if code == "denied" {
            watches.values.forEach { watch in
                watch.keepAlive = false
                bridge?.releaseCall(watch)
            }
            watches.removeAll()
            manager?.stopUpdatingLocation()
        }
    }

    // The same shape as a browser's GeolocationPosition.
    private func position(_ location: CLLocation) -> JSObject {
        var coords: JSObject = [
            "latitude": location.coordinate.latitude,
            "longitude": location.coordinate.longitude,
            "accuracy": location.horizontalAccuracy,
        ]
        if location.verticalAccuracy >= 0 {
            coords["altitude"] = location.altitude
            coords["altitudeAccuracy"] = location.verticalAccuracy
        }
        if location.speed >= 0 { coords["speed"] = location.speed }
        if location.course >= 0 { coords["heading"] = location.course }
        return [
            "timestamp": location.timestamp.timeIntervalSince1970 * 1000,
            "coords": coords,
        ]
    }
}
