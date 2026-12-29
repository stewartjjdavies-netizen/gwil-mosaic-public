# Android app

A small app that shows the web game from files stored inside it. It needs no connection and doesn't ask for internet access. It asks for the camera only when someone chooses to scan a cube, and works without it.

- `copy_game.py` copies the game in at build time, so the website and the app always share one game. It stops if a line it adapts has changed.
- `android.js` stands in for browser features the app doesn't have: sharing, saving files, reading aloud and the Back button.
- `MainActivity.java` is the Android side of those.
- The app's version number is the game's own, taken from `sw.js`.

## Build

Needs Python 3, Java 17 or later, Gradle 8.13 or later and the Android SDK (platform 36), with `ANDROID_HOME` set. From this folder:

```
gradle :app:assembleDebug      # a test app: app/build/outputs/apk/debug
gradle :app:bundleRelease      # the file for Google Play, once the signing key is set up
node check.cjs                 # checks the stand-ins in a browser with a pretend Android side, needs Playwright
```

For a release, set `CUBE_KEYSTORE`, `CUBE_KEYSTORE_PASSWORD` and, if it isn't `upload`, `CUBE_KEY_ALIAS`. Keep the key and password out of GitHub.

## Know before release

- `com.gwilscube.app` can never change once it has been uploaded to Google Play.
- Progress made on the website doesn't move across by itself. Use Backup on the website and restore it in the app.
- Android's cloud backup is off, because the privacy page says progress stays on the device.
