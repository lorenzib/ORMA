package com.apporma.orma;

import android.annotation.SuppressLint;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Build;
import android.os.Bundle;
import android.os.IBinder;
import android.os.Looper;
import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import androidx.core.app.ServiceCompat;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

// Records a walk's positions while the screen is off or another app is in
// front (OrmaDevicePlugin.startWalkTrack). Android lets an app keep using
// location in the background only from a foreground service, which shows a
// "Recording your walk" notification for as long as it runs. It starts when
// the walker taps Start, on screen, so the "while using the app" permission
// is enough: ORMA never asks for background location. The web view sleeps in
// the background, so the positions wait here until the page takes them.
public class WalkTrackService extends Service implements LocationListener {

    private static final String CHANNEL_ID = "walk-track";
    private static final int NOTIFICATION_ID = 4107;
    // About 5 hours of one fix a second; past that the oldest go first.
    private static final int MAX_BUFFERED = 20000;

    private static final Object LOCK = new Object();
    private static final List<JSONObject> buffer = new ArrayList<>();
    private static String lastError = null;
    private static volatile boolean tracking = false;

    public static void start(Context context) {
        synchronized (LOCK) { lastError = null; }
        Intent intent = new Intent(context, WalkTrackService.class);
        androidx.core.content.ContextCompat.startForegroundService(context, intent);
    }

    public static void stop(Context context) {
        context.stopService(new Intent(context, WalkTrackService.class));
        tracking = false;
    }

    public static boolean isTracking() {
        return tracking;
    }

    // The positions since the last call, oldest first, and any error.
    public static List<JSONObject> take(String[] error) {
        synchronized (LOCK) {
            List<JSONObject> fixes = new ArrayList<>(buffer);
            buffer.clear();
            if (error != null && error.length > 0) error[0] = lastError;
            lastError = null;
            return fixes;
        }
    }

    private static void fail(String reason) {
        synchronized (LOCK) { lastError = reason; }
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @SuppressLint("MissingPermission")
    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        try {
            int type = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q ? ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION : 0;
            ServiceCompat.startForeground(this, NOTIFICATION_ID, notification(), type);
        } catch (RuntimeException e) {
            // Android refuses a location service started without permission or
            // from the background; the page then says the stretch is missing.
            fail("unavailable");
            stopSelf();
            return START_NOT_STICKY;
        }
        LocationManager manager = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
        if (manager == null) {
            fail("unavailable");
            stopSelf();
            return START_NOT_STICKY;
        }
        try {
            manager.removeUpdates(this);
            manager.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000L, 0f, this, Looper.getMainLooper());
            tracking = true;
        } catch (SecurityException e) {
            fail("denied");
            stopSelf();
        } catch (IllegalArgumentException e) {
            fail("unavailable");
            stopSelf();
        }
        return START_NOT_STICKY;
    }

    @Override
    public void onDestroy() {
        LocationManager manager = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
        if (manager != null) manager.removeUpdates(this);
        tracking = false;
        super.onDestroy();
    }

    // Swiping ORMA away ends the walk's tracking; the page keeps its draft.
    @Override
    public void onTaskRemoved(Intent rootIntent) {
        stopSelf();
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onLocationChanged(@NonNull Location location) {
        try {
            JSONObject fix = new JSONObject();
            fix.put("lat", location.getLatitude());
            fix.put("lng", location.getLongitude());
            fix.put("accuracy", location.hasAccuracy() ? location.getAccuracy() : 9999);
            fix.put("timestamp", location.getTime());
            if (location.hasAltitude()) fix.put("altitude", location.getAltitude());
            if (location.hasSpeed()) fix.put("speed", location.getSpeed());
            synchronized (LOCK) {
                buffer.add(fix);
                if (buffer.size() > MAX_BUFFERED) buffer.subList(0, buffer.size() - MAX_BUFFERED).clear();
            }
        } catch (org.json.JSONException ignored) {
            // A position that cannot be written down is skipped.
        }
    }

    @Override
    public void onProviderDisabled(@NonNull String provider) {
        fail("unavailable");
    }

    @Override
    public void onProviderEnabled(@NonNull String provider) {}

    @Override
    public void onStatusChanged(String provider, int status, Bundle extras) {}

    private Notification notification() {
        NotificationManager notifications = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && notifications != null) {
            NotificationChannel channel = new NotificationChannel(
                CHANNEL_ID, getString(R.string.walk_track_channel), NotificationManager.IMPORTANCE_LOW);
            channel.setShowBadge(false);
            notifications.createNotificationChannel(channel);
        }
        Intent open = new Intent(this, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
        PendingIntent tap = PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        return new NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_stat_walk)
            .setContentTitle(getString(R.string.walk_track_title))
            .setContentText(getString(R.string.walk_track_text))
            .setStyle(new NotificationCompat.BigTextStyle().bigText(getString(R.string.walk_track_text)))
            .setContentIntent(tap)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setCategory(NotificationCompat.CATEGORY_SERVICE)
            .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE)
            .build();
    }
}
