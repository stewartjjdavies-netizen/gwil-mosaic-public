package com.gwilscube.app;

import android.Manifest;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.util.Base64;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.activity.ComponentActivity;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.SystemBarStyle;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.util.Arrays;
import java.util.Set;

/** Shows the web game from files inside the app. android.js is the other half of the Bridge below. */
public class MainActivity extends ComponentActivity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/game/index.html";

    private WebView web;
    private FrameLayout frame;
    private WebViewAssetLoader files;
    private TextToSpeech speech;
    private volatile boolean speechReady;
    private ValueCallback<Uri[]> opening;
    private byte[] saving;
    private PermissionRequest scanning;

    private final ActivityResultLauncher<String> openFile = registerForActivityResult(
            new ActivityResultContracts.GetContent(), uri -> {
                if (opening != null) opening.onReceiveValue(uri == null ? null : new Uri[]{uri});
                opening = null;
            });

    private final ActivityResultLauncher<String> askCamera = registerForActivityResult(
            new ActivityResultContracts.RequestPermission(), this::answerCamera);

    private final ActivityResultLauncher<Intent> saveFile = registerForActivityResult(
            new ActivityResultContracts.StartActivityForResult(), result -> {
                byte[] data = saving;
                saving = null;
                Uri uri = result.getData() == null ? null : result.getData().getData();
                if (data == null || uri == null) return;
                try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
                    if (out == null) throw new IOException("No file");
                    out.write(data);
                } catch (IOException | SecurityException e) {
                    Toast.makeText(this, R.string.not_saved, Toast.LENGTH_LONG).show();
                }
            });

    @Override
    protected void onCreate(Bundle state) {
        // The bars are see-through, so they show the frame's colour. The game changes that to match its page.
        SystemBarStyle clear = SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT);
        EdgeToEdge.enable(this, clear, clear);
        super.onCreate(state);
        files = new WebViewAssetLoader.Builder().setDomain(HOST)
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        frame = new FrameLayout(this);
        // Keep the game clear of the status bar, camera cut-out, gesture bar and keyboard.
        ViewCompat.setOnApplyWindowInsetsListener(frame, (view, insets) -> {
            Insets room = insets.getInsets(WindowInsetsCompat.Type.systemBars()
                    | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            view.setPadding(room.left, room.top, room.right, room.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        setContentView(frame);
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0)
            WebView.setWebContentsDebuggingEnabled(true);
        speech = new TextToSpeech(this, status -> speechReady = status == TextToSpeech.SUCCESS);
        openGame();
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                web.evaluateJavascript("window.androidBack?androidBack():false", closed -> {
                    if (!"true".equals(closed)) moveTaskToBack(true);
                });
            }
        });
    }

    private void openGame() {
        scanning = null;
        web = new WebView(this);
        frame.setBackgroundColor(getColor(R.color.page));
        web.setBackgroundColor(getColor(R.color.page));
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setTextZoom(100);
        // The home screen's cubes click as they turn, before anything has been tapped.
        settings.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Bridge(), "CubeAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return files.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (HOST.equals(url.getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, url));
                } catch (ActivityNotFoundException ignored) {
                    // No browser on this device.
                }
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                // Android can close the page to free memory. Progress is already saved, so open it again.
                frame.removeView(view);
                view.destroy();
                openGame();
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest request) {
                // The scanner asks for the camera and nothing else. Anything more, or from anywhere else, is refused.
                if (!HOST.equals(request.getOrigin().getHost())
                        || !Arrays.equals(request.getResources(), new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE})) {
                    request.deny();
                    return;
                }
                if (scanning != null) scanning.deny();
                scanning = request;
                if (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) answerCamera(true);
                else askCamera.launch(Manifest.permission.CAMERA);
            }

            @Override
            public void onPermissionRequestCanceled(PermissionRequest request) {
                if (request.equals(scanning)) scanning = null;
            }

            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> done, FileChooserParams params) {
                if (opening != null) opening.onReceiveValue(null);
                opening = done;
                try {
                    openFile.launch("*/*");
                } catch (ActivityNotFoundException e) {
                    opening = null;
                    return false;
                }
                return true;
            }
        });
        frame.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.loadUrl(HOME);
    }

    private void answerCamera(boolean allowed) {
        PermissionRequest request = scanning;
        scanning = null;
        if (request == null) return;
        if (allowed) request.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
        else request.deny();
    }

    @Override
    protected void onPause() {
        if (speechReady) speech.stop();
        // Android's camera question pauses the app. The scanner would take that as leaving, so the game keeps going behind it.
        if (scanning == null) web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        speech.shutdown();
        web.destroy();
        super.onDestroy();
    }

    /** Called from android.js. Every method arrives on a background thread. */
    private class Bridge {
        @JavascriptInterface
        public void share(String title, String text, String name, String type, String data) {
            Intent send = new Intent(Intent.ACTION_SEND).setType(data.isEmpty() ? "text/plain" : type);
            if (!title.isEmpty()) send.putExtra(Intent.EXTRA_SUBJECT, title);
            if (!text.isEmpty()) send.putExtra(Intent.EXTRA_TEXT, text);
            if (!data.isEmpty()) {
                try {
                    File folder = new File(getCacheDir(), "shared");
                    if (!folder.isDirectory() && !folder.mkdirs()) throw new IOException("No folder");
                    File file = new File(folder, new File(name).getName());
                    try (FileOutputStream out = new FileOutputStream(file)) {
                        out.write(Base64.decode(data, Base64.DEFAULT));
                    }
                    Uri uri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", file);
                    send.putExtra(Intent.EXTRA_STREAM, uri);
                    send.setClipData(ClipData.newRawUri(null, uri));
                    send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                } catch (IOException e) {
                    return;
                }
            }
            runOnUiThread(() -> startActivity(Intent.createChooser(send, null)));
        }

        @JavascriptInterface
        public void save(String name, String type, String data) {
            byte[] bytes = Base64.decode(data, Base64.DEFAULT);
            runOnUiThread(() -> {
                saving = bytes;
                try {
                    saveFile.launch(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                            .setType(type).putExtra(Intent.EXTRA_TITLE, name));
                } catch (ActivityNotFoundException e) {
                    saving = null;
                }
            });
        }

        @JavascriptInterface
        public String voices() {
            JSONArray list = new JSONArray();
            try {
                Set<Voice> all = speechReady ? speech.getVoices() : null;
                if (all != null) for (Voice voice : all) {
                    // Only voices that work without a connection.
                    if (voice.isNetworkConnectionRequired()
                            || voice.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                    list.put(new JSONObject().put("name", voice.getName()).put("lang", voice.getLocale().toLanguageTag()));
                }
            } catch (JSONException | RuntimeException ignored) {
                // Some speech engines fail here. The game then says there is no voice.
            }
            return list.toString();
        }

        @JavascriptInterface
        public void speak(String text, String name, float rate) {
            if (!speechReady) return;
            for (Voice voice : speech.getVoices()) if (voice.getName().equals(name)) speech.setVoice(voice);
            speech.setSpeechRate(rate);
            int most = TextToSpeech.getMaxSpeechInputLength() - 1;
            speech.stop();
            for (int from = 0; from < text.length(); ) {
                int to = Math.min(text.length(), from + most), stop = text.lastIndexOf(". ", to);
                if (to < text.length() && stop > from) to = stop + 1;
                speech.speak(text.substring(from, to), TextToSpeech.QUEUE_ADD, null, "part" + from);
                from = to;
            }
        }

        @JavascriptInterface
        public void page(String colour) {
            int paint;
            try {
                paint = Color.parseColor(colour);
            } catch (RuntimeException e) {
                return;
            }
            runOnUiThread(() -> {
                frame.setBackgroundColor(paint);
                // The clock and Android's own buttons are dark on a light page, and light on a dark one.
                WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), frame);
                boolean light = Color.luminance(paint) > .4f;
                bars.setAppearanceLightStatusBars(light);
                bars.setAppearanceLightNavigationBars(light);
            });
        }

        @JavascriptInterface
        public void hush() {
            if (speechReady) speech.stop();
        }
    }
}
