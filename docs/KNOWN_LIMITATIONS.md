# Known Limitations & Blockers

1. **No Physical Android Device Attached (`adb devices`):** Live device installation and multi-device hardware QA (Tier A 4K, 60 FPS, manual ISO/shutter, pause/resume A/V sync, Media3 export/share, 30+ minute soak test) cannot be executed from this workstation until a physical phone is connected.
2. **No macOS / Xcode Environment Locally:** iOS compilation, Metal shader runtime validation, and physical iPhone camera/recording/export testing are blocked locally and require macOS + Xcode + physical iPhone.
3. **Android Release Signing:** `D:\development\CreatorLENS\android\app\build.gradle.kts` currently sets `buildTypes.release.signingConfig = signingConfigs.getByName("debug")`. A production upload keystore must be configured before Play Store submission.
4. **Live Vercel 404 Verification:** `vercel.json` has been fixed to return true HTTP `404` on unknown routes, but the updated build has not been pushed/deployed yet (awaiting owner approval).
5. **Legal & Store Placeholders:** Privacy Policy and Terms of Use remain marked `PRE-LAUNCH DRAFT — LEGAL REVIEW PENDING`, and Play Store / App Store URLs remain `null` until official store listings are live.
6. **Website Visual Previews:** Product visuals on `/` and `/preview` are illustrative `Concept Previews` until final release screenshots are captured.
