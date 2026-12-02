package com.apporma.orma;

import android.app.Activity;
import android.view.WindowManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// The Android twin of OrmaDevicePlugin.swift, for app-device.js. Only the
// screen lives here: Android's web view already turns navigator.geolocation
// into Android's own location question (Capacitor's BridgeWebChromeClient,
// using the permissions in AndroidManifest.xml), so location needs no plugin.
//
// keepAwake stops the screen locking while a walk is recorded or hike mode is
// on, as the website's screen wake lock does in a browser.
@CapacitorPlugin(name = "OrmaDevice")
public class OrmaDevicePlugin extends Plugin {

    @PluginMethod
    public void keepAwake(PluginCall call) {
        final boolean on = call.getBoolean("on", true);
        final Activity activity = getActivity();
        if (activity == null) {
            call.reject("No screen");
            return;
        }
        activity.runOnUiThread(() -> {
            if (on) activity.getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            else activity.getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            call.resolve();
        });
    }
}
