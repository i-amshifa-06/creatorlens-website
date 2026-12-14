# Release Checklist — Website & Mobile App

## 1. Website (`D:\development\CreatorLENS-Website\creatorlens-website`)

- [x] `npm run lint` (`0` warnings, `0` errors)
- [x] `npx tsc --noEmit` (`0` errors)
- [x] `npm run build` (`dist/` generated with prerendered routes + `404.html`)
- [x] `npm audit --omit=dev` (`0` vulnerabilities)
- [x] Browser QA passed across all 8 routes & 5 viewports (`320px`–`1440px`)
- [ ] Push audit fixes to GitHub (`main`) and verify live HTTP `200` / `404` on `https://creatorlens-website.vercel.app`
- [ ] Verify site in Google Search Console and submit `sitemap.xml`
- [ ] Complete legal review of Privacy Policy and Terms of Use and remove `PRE-LAUNCH DRAFT` banner

---

## 2. Android App (`D:\development\CreatorLENS`)

- [x] `applicationId`: `com.creatorlens.app`
- [x] `minSdk`: `29`, `targetSdk`: `35`, `compileSdk`: `36`
- [x] App label (`CreatorLENS`), launcher icons, adaptive icons, and animated splash integrated
- [x] Minimal permissions (`CAMERA`, `RECORD_AUDIO`) and `FileProvider` configured
- [x] `flutter analyze`, `flutter test` (`48/48`), `:app:testDebugUnitTest`, and `flutter build apk --debug` pass
- [ ] **Create upload keystore** and configure `android/key.properties` + release `signingConfig` in `android/app/build.gradle.kts` (currently uses `debug` signing config; never commit `.jks`/`.keystore` or `key.properties`)
- [ ] Run `flutter build appbundle --release` after signing is configured
- [ ] Complete remaining hardware QA (`DEVICE_TEST_PLAN.md`: multi-device, Tier A 4K, 60 FPS, pause/resume sync, Media3 export/share, 30+ min soak test)
- [ ] Capture verified Play Store screenshots and replace `Concept Preview` mockups on the website
- [ ] Publish on Google Play and add the live Play Store URL to `src/config/site.ts` (`androidPlayStoreUrl`)

---

## 3. iOS App (`D:\development\CreatorLENS\ios`)

- [x] Unsigned Codemagic macOS M2 build & Simulator XCTest passed
- [ ] Run on macOS + Xcode with a physical iPhone (`IOS_TEST_PLAN.md`) and paid Apple Developer signing before any App Store submission
