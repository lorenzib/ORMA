package com.apporma.orma;

import android.app.Activity;
import android.view.WindowManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

// The Android twin of OrmaDevicePlugin.swift, for app-device.js: keeps the
// screen on. Location goes through Capacitor's Geolocation plugin
// (app-geolocation.js).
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
