# AALDIXYZ BROWSER — Dark MVP

A free-first Android browser wrapper and static web dashboard.

## What's included
- Android WebView app loading the bundled local dashboard.
- Responsive dark web dashboard.
- Local profile-record CRUD (name and notes) using browser localStorage.
- Basic URL opener using an iframe (some websites block embedding).
- Proxy configuration notes UI (does **not** route network traffic).
- GitHub Actions workflow to build a debug APK artifact.
- GitHub Pages workflow for the standalone dashboard.

## Important MVP limitations
- Profile records are not isolated browser sessions. Android WebView cookies/storage are shared by this app.
- No fingerprint spoofing, anti-detection, or platform-control bypass features.
- Proxy settings are saved as notes only; no proxy transport is implemented.
- Dashboard data is stored locally in each browser and is not synchronized with the APK or other devices.
- Websites may refuse iframe embedding; use their normal browser flow where necessary.
- The Android APK is a debug build for testing, not a signed Play Store release.

## Build APK on GitHub (phone-friendly)
1. Upload this project to a GitHub repository, keeping folder structure.
2. Open **Actions**.
3. Select **Build AALDIXYZ Android APK**.
4. Tap **Run workflow** and wait for the green check.
5. Open the successful run, find **Artifacts**, and download `AALDIXYZ-BROWSER-debug-APK`.
6. Extract the ZIP artifact and install the APK. Android may ask permission to install unknown apps.

## Publish web dashboard
1. In repository Settings → Pages, set Build and deployment source to **GitHub Actions**.
2. Commit the `web/` directory and workflow.
3. Run **Deploy AALDIXYZ Web Dashboard** from Actions (or push a change under `web/`).
4. The Pages URL appears in the successful workflow deployment.

## Android project
- Gradle Kotlin DSL
- Android Gradle Plugin 8.7.3
- Kotlin Android 2.0.21
- JDK 17
- compileSdk 35 / minSdk 23
