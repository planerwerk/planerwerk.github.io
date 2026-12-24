package de.flutlicht.manager;

// Flutlicht Manager als Android-App (24.12.2026, Claude): eine WebView zeigt das Spiel aus den Assets unter https://appassets.androidplatform.net/assets/www/.
// Wie in der Windows-App (desktop/preload.js) stellt window.flutlichtApp das Speichern als Datei bereit (lesen, schreiben, ort), ohne die Größengrenze
// des Browser-Speichers. Dazu datei(): Spielstand als Datei in „Downloads/Flutlicht Manager“ sichern, und art() = "android" für die Texte im Spiel.
// K46 (Handy, 24.12.): Zurück-Taste fragt appZurueck() im Spiel (js/handy.js), sonst geht die App in den Hintergrund. Ränder: Ab Android 11 zeichnet die App
// bis an den Rand (ab Android 15 Pflicht bei targetSdk 35); Status-, Navigationsleiste, Kamera-Aussparung und Tastatur bleiben frei, dahinter die Farbe der Seite
// (farbe()). Im Hintergrund stehen die Zeitgeber still (Live-Spiel hält an), wach() hält den Bildschirm an, solange ein Live-Spiel läuft.

import android.content.ContentValues;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.graphics.Insets;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.activity.ComponentActivity;
import androidx.activity.OnBackPressedCallback;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONTokener;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class MainActivity extends ComponentActivity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String START = "https://" + HOST + "/assets/www/index.html";
    private static final int DATEI_WAHL = 1;
    private WebView web;
    private FrameLayout rahmen;
    private boolean weg; // App im Hintergrund
    private ValueCallback<Uri[]> dateiWahl;

    @Override
    protected void onCreate(Bundle zustand) {
        super.onCreate(zustand);
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true); // nur Testfassung (Gerätetest)
        rahmen = new FrameLayout(this);
        rahmen.setBackgroundColor(Color.rgb(0xe8, 0xef, 0xf6));
        web = new WebView(this);
        rahmen.addView(web, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(rahmen);
        raender();
        final WebViewAssetLoader lader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Bruecke(), "flutlichtApp");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return lader.shouldInterceptRequest(r.getUrl());
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                recreate(); // Seite abgestürzt (zum Beispiel Speicher knapp): neu aufbauen statt die App zu beenden; der Spielstand liegt als Datei
                return true;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { /* kein Browser */ }
                return true; // Links nach draußen im Browser, nicht in der App
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> rueckruf, FileChooserParams p) {
                if (dateiWahl != null) dateiWahl.onReceiveValue(null);
                dateiWahl = rueckruf;
                try { startActivityForResult(p.createIntent(), DATEI_WAHL); } catch (Exception e) { dateiWahl = null; return false; }
                return true; // Spielstand laden und eigene Wappen: Dateiauswahl von Android
            }
        });
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                // Zurück: erst das Spiel fragen (Hinweis, Fenster, eine Ebene zurück, ins Büro), sonst in den Hintergrund. Gespeichert ist ohnehin.
                web.evaluateJavascript("(function(){try{return typeof appZurueck==='function'?appZurueck():0;}catch(e){return 0;}})()", r -> {
                    if (!"1".equals(r)) moveTaskToBack(true);
                });
            }
        });
        if (zustand != null) web.restoreState(zustand); else web.loadUrl(START);
    }

    // Ab Android 11 bis an den Rand zeichnen und die Ränder selbst freihalten (Statusleiste, Navigationsleiste, Kamera-Aussparung, Tastatur).
    // Darunter (Android 7 bis 10) legt das System die App ohnehin unter die Statusleiste, nur deren Farbe kommt von farbe().
    private void raender() {
        if (Build.VERSION.SDK_INT < 30) return;
        getWindow().setDecorFitsSystemWindows(false);
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        rahmen.setOnApplyWindowInsetsListener((v, ins) -> {
            Insets s = ins.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
            Insets t = ins.getInsets(WindowInsets.Type.ime());
            v.setPadding(s.left, s.top, s.right, Math.max(s.bottom, t.bottom));
            return WindowInsets.CONSUMED;
        });
    }

    private void leisten(int farbe) {
        rahmen.setBackgroundColor(farbe);
        boolean hell = (Color.red(farbe) * 299 + Color.green(farbe) * 587 + Color.blue(farbe) * 114) / 1000 > 140;
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                int m = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                c.setSystemBarsAppearance(hell ? m : 0, m);
            }
        } else {
            getWindow().setStatusBarColor(farbe);
            getWindow().setNavigationBarColor(farbe);
            int f = getWindow().getDecorView().getSystemUiVisibility();
            int m = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | (Build.VERSION.SDK_INT >= 26 ? View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0);
            getWindow().getDecorView().setSystemUiVisibility(hell ? (f | m) : (f & ~m));
        }
    }

    @Override
    protected void onActivityResult(int code, int ergebnis, Intent daten) {
        if (code == DATEI_WAHL && dateiWahl != null) {
            dateiWahl.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(ergebnis, daten));
            dateiWahl = null;
            return;
        }
        super.onActivityResult(code, ergebnis, daten);
    }

    @Override
    protected void onSaveInstanceState(Bundle aus) { super.onSaveInstanceState(aus); web.saveState(aus); }

    @Override
    protected void onPause() {
        // Erst dem Spiel sagen, dass es nicht mehr zu sehen ist (Ton aus, speichern; die WebView meldet das nicht selbst), dann die Zeitgeber anhalten (Live-Spiel steht)
        super.onPause();
        weg = true;
        web.evaluateJavascript("(function(){try{if(typeof appSichtbar==='function')appSichtbar(false);}catch(e){}})()", r -> { if (weg) web.pauseTimers(); });
        web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        weg = false;
        web.resumeTimers();
        web.onResume();
        web.evaluateJavascript("(function(){try{if(typeof appSichtbar==='function')appSichtbar(true);}catch(e){}})()", null);
    }


    private final class Bruecke {
        private final Pattern NAME = Pattern.compile("^[a-z0-9-]{1,64}$");

        private File ordner() { File d = new File(getFilesDir(), "spielstaende"); d.mkdirs(); return d; }

        private File datei(String k) {
            if (k == null || !NAME.matcher(k).matches()) throw new IllegalArgumentException("ungültiger Name");
            return new File(ordner(), k + ".json");
        }

        // Lesen: Datei oder null. Ist sie kaputt, gilt die Sicherungskopie vom vorigen Speichern (wie desktop/main.js).
        @JavascriptInterface
        public String lesen(String k) {
            try {
                File f = datei(k);
                for (File x : new File[]{f, new File(f.getPath() + ".vorher")}) {
                    if (!x.exists()) continue;
                    byte[] b = new byte[(int) x.length()];
                    try (FileInputStream in = new FileInputStream(x)) { int n = 0; while (n < b.length) { int r = in.read(b, n, b.length - n); if (r < 0) break; n += r; } }
                    String t = new String(b, StandardCharsets.UTF_8);
                    try { new JSONTokener(t).nextValue(); return t; } catch (Exception e) { /* nächste */ }
                }
            } catch (Exception e) { /* null */ }
            return null;
        }

        // Schreiben: erst die neue Datei vollständig (sync), dann die bisherige zu .vorher, dann die neue an ihren Platz.
        @JavascriptInterface
        public boolean schreiben(String k, String v) {
            try {
                File f = datei(k), neu = new File(f.getPath() + ".neu"), vorher = new File(f.getPath() + ".vorher");
                try (FileOutputStream out = new FileOutputStream(neu)) { out.write(String.valueOf(v).getBytes(StandardCharsets.UTF_8)); out.getFD().sync(); }
                if (f.exists() && f.length() > 0) { vorher.delete(); f.renameTo(vorher); }
                return neu.renameTo(f);
            } catch (Exception e) { return false; }
        }

        @JavascriptInterface
        public String ort() { try { return ordner().getPath(); } catch (Exception e) { return ""; } }

        @JavascriptInterface
        public String art() { return "android"; }

        // Bildschirm an lassen (Live-Spiel läuft) oder wieder freigeben
        @JavascriptInterface
        public void wach(boolean an) {
            runOnUiThread(() -> { if (an) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); });
        }

        // Hintergrund der Seite als „rgb(r, g, b)“: Farbe hinter den Leisten, helle oder dunkle Symbole
        @JavascriptInterface
        public void farbe(String css) {
            Matcher m = Pattern.compile("rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)").matcher(String.valueOf(css));
            if (!m.find()) return;
            int f = Color.rgb(Math.min(255, Integer.parseInt(m.group(1))), Math.min(255, Integer.parseInt(m.group(2))), Math.min(255, Integer.parseInt(m.group(3))));
            runOnUiThread(() -> leisten(f));
        }

        // Spielstand als Datei sichern: Android 10 und neuer in Downloads/Flutlicht Manager, älter im Ordner der App. Rückgabe: wo sie liegt, oder "" bei Fehler.
        @JavascriptInterface
        public String datei(String name, String inhalt) {
            String n = String.valueOf(name).replaceAll("[^A-Za-z0-9._-]", "_");
            byte[] b = String.valueOf(inhalt).getBytes(StandardCharsets.UTF_8);
            try {
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentValues w = new ContentValues();
                    w.put(MediaStore.MediaColumns.DISPLAY_NAME, n);
                    w.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
                    w.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/Flutlicht Manager");
                    Uri u = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, w);
                    if (u == null) return "";
                    try (OutputStream out = getContentResolver().openOutputStream(u)) { if (out == null) return ""; out.write(b); }
                    return "Downloads/Flutlicht Manager/" + n;
                }
                File d = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                if (d == null) return "";
                d.mkdirs();
                File f = new File(d, n);
                try (FileOutputStream out = new FileOutputStream(f)) { out.write(b); }
                return f.getPath();
            } catch (Exception e) { return ""; }
        }
    }
}
