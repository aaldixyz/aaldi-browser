plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.aaldixyz.browser"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.aaldixyz.browser"
        minSdk = 23
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"
    }
}
