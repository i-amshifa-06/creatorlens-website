# Android Automated & Hardware Test Report

**Target App:** `D:\development\CreatorLENS`  
**Flutter / Dart:** Flutter `3.47.7` / Dart `3.13.5`

---

## 1. Automated Checks Executed in This Session

| Command | Result | Scope |
| --- | --- | --- |
| `flutter pub get` | Passed | Dependencies resolved cleanly |
| `flutter analyze` | Passed (`No issues found!` in 5.9s) | Full Dart codebase |
| `flutter test` | Passed (`48/48` tests) | Unit tests (`bitrate_and_session_test.dart`, `cube_parser_test.dart`) + Widget tests (`design_system_test.dart`, `lut_import_dialog_test.dart`, `navigation_skeleton_test.dart`) |
| `android/gradlew.bat :app:testDebugUnitTest` | Passed (`BUILD SUCCESSFUL` in 30s) | Native Kotlin JUnit unit tests |
| `flutter build apk --debug` | Passed (`app-debug.apk` built in 34.3s) | Full Android debug APK compilation |

---

## 2. Physical Device Status

- **`adb devices` in this session:** No physical Android device attached (`List of devices attached` empty), so live on-device APK installation could not be run in this session.
- **Previously Documented Physical Verification (`Realme RMX3780` / `XCQWMZIZCMAIXSI7` in `D:\development\CreatorLENS\docs\STATUS.md`):**
  - Cold launch splash, onboarding/permissions routing, rear/front live dual `540×960` + `960×540` preview, Tier B simultaneous dual recording (`1920×1080` + `608×1080`, `ffprobe` verified), Tier C post-recording crop (`HardwareGlTranscoder`), thermal warning, `.cube` SAF import + restart persistence, and Script Reader overlay verified.
  - **Pending physical verification:** Second Android device brand, Tier A 4K dual recording, 60 FPS hardware capture, manual hardware ISO/shutter controls, A/V pause-resume hand-clap sync, Media3 gallery export/share, and 30+ minute thermal soak test.
