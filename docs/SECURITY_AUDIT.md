# Security Audit Report

**Scope:** Website (`D:\development\CreatorLENS-Website\creatorlens-website`) & Flutter Mobile App (`D:\development\CreatorLENS`)

---

## 1. Website Security Findings

| Finding | Severity | Impact | Fix / Control | Verification | Remaining Risk |
| --- | --- | --- | --- | --- | --- |
| Dependency vulnerabilities | Low | Potential supply-chain CVEs | `npm audit --omit=dev` | `found 0 vulnerabilities` | Re-run `npm audit` periodically |
| HTTP security headers | Medium | Clickjacking, MIME sniffing, referrer leakage | Configured `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` in `vercel.json` | Verified in `vercel.json` | Verify live headers after Vercel redeploy |
| Exposed secrets / env files | High | Credential leakage | `.env` and `.env.*` ignored in `.gitignore`; no API keys or backend credentials in frontend | Verified `.gitignore` & `src/` | None |
| XSS / unsafe HTML injection | Medium | Script execution | No `dangerouslySetInnerHTML`, no `eval`, no user-submitted backend forms | Verified across `src/` | None |

---

## 2. Flutter Mobile App Security Findings

| Finding | Severity | Impact | Fix / Control | Verification | Remaining Risk |
| --- | --- | --- | --- | --- | --- |
| Android release signing uses `debug` config | **High (Pre-Release)** | Play Store rejects debug-signed APKs/AABs | Documented in `SIGNING_AND_RELEASE.md` & `RELEASE_CHECKLIST.md`; must configure upload keystore via `key.properties` (outside Git) before release | Inspected `android/app/build.gradle.kts` | Blocked until release keystore is created |
| Android permissions (`AndroidManifest.xml`) | Low | Least-privilege compliance | Requests only `CAMERA` and `RECORD_AUDIO`; no `INTERNET`, no broad storage permissions | Inspected `AndroidManifest.xml` | None |
| `FileProvider` exposure | Low | Unauthorized file URI access | `android:exported="false"`, `android:grantUriPermissions="true"` | Inspected `AndroidManifest.xml` | None |
| iOS permissions (`Info.plist`) | Low | Least-privilege compliance | Requests only `NSCameraUsageDescription`, `NSMicrophoneUsageDescription`, `NSPhotoLibraryAddUsageDescription` (add-only) | Inspected `ios/Runner/Info.plist` | Runtime verification pending on physical iPhone |
| Local storage & network | Low | Data privacy | On-device Drift SQLite + app-private `luts/` storage; no cloud upload during capture/grading/export | Verified in `lib/` and `docs/PRIVACY_POLICY.md` | None |
