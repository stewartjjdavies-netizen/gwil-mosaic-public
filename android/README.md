# Android app

A small app that shows the web game from files stored inside it. It needs no connection and doesn't ask for internet access. It asks for the camera only when someone chooses to scan a cube, and works without it.

- `copy_game.py` copies the game in at build time, so the website and the app always share one game. It stops if a line it adapts has changed.
- `android.js` stands in for browser features the app doesn't have: sharing, saving files, reading aloud and the Back button.
- `MainActivity.java` is the Android side of those.
- The app's version is the game's own, taken from `sw.js`.
- `check_release.py` checks the finished file before it is uploaded.

## Build

Needs Python 3, Java 17 or later, Gradle 8.13 or later and the Android SDK (platform 36), with `ANDROID_HOME` set. From this folder:

```
gradle :app:assembleDebug      # a test app: app/build/outputs/apk/debug
gradle :app:bundleRelease      # the file for Google Play, see below
node check.cjs                 # checks the stand-ins in a browser with a pretend Android side, needs Playwright
```

## Sign a release

The app uses Play App Signing. Google holds the key that phones trust, and a separate **upload key** proves a new version came from Stewart. Stewart keeps the upload key and its password. Neither ever goes on GitHub, in a chat or in a pull request.

1. **Make the upload key once,** on Stewart's own computer, in a folder of its own well away from this one. It asks for a password and a name, so neither is part of the command.

   Mac or Linux:

   ```
   mkdir -p "$HOME/cube-quest-key"
   keytool -genkeypair -keystore "$HOME/cube-quest-key/upload.jks" -alias upload -keyalg RSA -keysize 4096 -validity 10000
   ```

   Windows PowerShell:

   ```
   mkdir "$HOME\cube-quest-key"
   keytool -genkeypair -keystore "$HOME\cube-quest-key\upload.jks" -alias upload -keyalg RSA -keysize 4096 -validity 10000
   ```

   Keep a second copy somewhere else, such as a memory stick, and the password in a password manager.
2. **Build,** from this `android` folder. The password is typed when asked, so it isn't kept in the list of past commands. The build stops if the key is anywhere inside this checkout.

   Mac or Linux:

   ```
   export CUBE_KEYSTORE="$HOME/cube-quest-key/upload.jks"
   printf 'Password: '; read -rs CUBE_KEYSTORE_PASSWORD; export CUBE_KEYSTORE_PASSWORD
   gradle :app:bundleRelease
   unset CUBE_KEYSTORE_PASSWORD
   ```

   Windows PowerShell:

   ```
   $env:CUBE_KEYSTORE = "$HOME\cube-quest-key\upload.jks"
   $env:CUBE_KEYSTORE_PASSWORD = [Net.NetworkCredential]::new('', (Read-Host 'Password' -AsSecureString)).Password
   gradle :app:bundleRelease
   Remove-Item Env:CUBE_KEYSTORE_PASSWORD
   ```
3. **Check the file.** `python3 -B check_release.py` makes a fresh copy of the game and compares every file, so nothing can be missing, extra or old. It also reads the app ID, version numbers and permissions out of the file itself, and names the key that signed it. Make sure that's yours.
4. **Upload** `app/build/outputs/bundle/release/app-release.aab` in Play Console. Only Stewart does this.

Google Play refuses a number it has seen before. The app's number is the game's version times 100, so v79 is 7900. To send the same game again with an Android fix, add one to `again` in `app/build.gradle`, up to 99. Put it back to 0 with the next game release. Before the first upload, look in Play Console for the highest number already used, if any.

## Know before release

- `com.gwilscube.app` can never change once it has been uploaded to Google Play.
- A phone with a test app has to remove it before installing from Google Play, because the two are signed differently. Use Backup first.
- Progress made on the website doesn't move across by itself. Use Backup on the website and restore it in the app.
- Android's cloud backup is off, because the privacy page says progress stays on the device.
