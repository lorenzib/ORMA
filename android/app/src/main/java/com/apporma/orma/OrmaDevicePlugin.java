package com.apporma.orma;

import android.Manifest;
import android.app.Activity;
import android.content.pm.PackageManager;
import android.view.WindowManager;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import java.util.List;
import org.json.JSONObject;
import com.getcapacitor.annotation.CapacitorPlugin;

// The Android twin of OrmaDevicePlugin.swift, for app-device.js.
//
// keepAwake stops the screen locking while hike mode is on, as the website's
// screen wake lock does in a browser.
//
// startWalkTrack / takeWalkFixes / stopWalkTrack record a walk with the screen
// off, through WalkTrackService (a foreground service with a notification).
// Other location goes through Capacitor's Geolocation plugin
// (app-geolocation.js).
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

    @PluginMethod
    public void startWalkTrack(PluginCall call) {
        if (ContextCompat.checkSelfPermission(getContext(), Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
            call.reject("Location permission was denied.", "DENIED");
            return;
        }
        WalkTrackService.start(getContext());
        JSObject result = new JSObject();
        result.put("background", true);
        call.resolve(result);
    }

    @PluginMethod
    public void takeWalkFixes(PluginCall call) {
        String[] error = new String[1];
        JSObject result = new JSObject();
        result.put("fixes", fixesArray(WalkTrackService.take(error)));
        result.put("tracking", WalkTrackService.isTracking());
        if (error[0] != null) result.put("error", error[0]);
        call.resolve(result);
    }

    @PluginMethod
    public void stopWalkTrack(PluginCall call) {
        WalkTrackService.stop(getContext());
        JSObject result = new JSObject();
        result.put("fixes", fixesArray(WalkTrackService.take(null)));
        call.resolve(result);
    }

    private static JSArray fixesArray(List<JSONObject> fixes) {
        JSArray array = new JSArray();
        for (JSONObject fix : fixes) array.put(fix);
        return array;
    }
}
